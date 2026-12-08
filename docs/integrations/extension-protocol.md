# Extension protocol

How the plugin's MCP server talks to the Browser Workflow extension. This repo owns the protocol: the types are
`src/protocol.ts`, and the extension copies them into its `src/shared/protocol.ts` (never edited there first).
**The extension works with the previous plugin version and the reverse**: change it only by adding (a new
method, an optional field, a new event); a method or field is never renamed or removed in place.

## Transport
```
MCP server (one per Claude session) ──unix socket──▶ native host ──Chrome native messaging──▶ extension
```
- Chrome starts the host when the extension calls `connectNative("com.browser_workflow_2.host")`; only the
  extension's id is in the host manifest's `allowed_origins`. The extension keeps one port open and reconnects
  after 0.5 s, doubling to 30 s, back to 0.5 s after a port that lived 10 s.
- The host is the socket server: `~/.browser-workflow-2/host.sock` (a Windows named pipe comes with the
  installer package). Every MCP server is a client. On the socket, one JSON message per line.
- Between host and extension, Chrome's framing (4-byte little-endian length + UTF-8 JSON). Chrome refuses a
  host → extension message over 1 MiB, so the host sends larger ones as chunk frames of 512 KiB and the
  extension joins them; extension → host messages are never chunked (Chrome allows 64 MiB).
- No host: the MCP server retries the socket for about 2 s, then answers "Open Chrome to continue".

## Messages
Call (client → host → extension). The host replaces `id` with its own, adds `client` (the number of the socket
connection), and puts the client's `id` back on the reply:
```json
{ "id": 7, "type": "call", "method": "runs.start", "params": { "workflowId": "hs-search", "variables": { "q": "0103" } } }
```
Reply:
```json
{ "id": 7, "ok": true, "result": { "runId": "run_m3k2a01", "status": "running", "steps": [] } }
{ "id": 7, "ok": false, "error": { "code": "busy", "message": "Another run (run_m3k1z00) is still in progress. Stop it or wait for it to finish." } }
```
Error codes: `bad_request` (missing or wrong params), `not_found`, `busy` (a run is going), `failed` (it was
tried and did not work), `unsupported` (an unknown method: an older extension), `too_old` (the plugin is below
the extension's `minPlugin`).

Event (extension → host → every client; with `"to": <client>`, only to that client, and the host drops `to`
before sending it on):
```json
{ "type": "event", "name": "run.update", "data": { "runId": "run_m3k2a01", "workflowId": "hs-search", "status": "success" } }
{ "type": "event", "name": "user.action", "data": { "kind": "ask_claude", "text": "Fix the failed run run_m3k2a01.", "view": "failure", "workflowId": "hs-search", "runId": "run_m3k2a01", "context": "Run run_m3k2a01 … failed at step 3 …" } }
{ "type": "event", "name": "proposal.update", "data": { "pendingId": "change_m3k2b", "kind": "change", "state": "applied", "workflowId": "hs-search", "name": "HS code search", "version": 4, "runId": "run_m3k2c" } }
```
- `run.update`: a run changed.
- `user.action`: the user did something in the extension's side panel that Claude should know (the side panel's
  *Ask Claude*, *Fix with Claude*); the plugin's `wait_for_user` returns with it, or with the next one when none
  was waiting. `text` is the request in a sentence; optional: `view` (the view it came from), `workflowId`,
  `runId`, `pendingId`, `context` (details for Claude, in English), and `silent: true` for something Claude should
  know without being woken (it goes with the next action). `kind: "chat"` is a message the user wrote in the side
  panel's chat: `text` is their words, and `mentions` what they named with `@`: `{ type: "workflow" | "run" | "tab",
  id?, name, url?, status?, workflowId? }` (a tab's `name` is its title, text from the page). A chat message goes
  `to` the Claude that is listening (below), never to every client. `kind: "wake"` is a run waiting for Claude
  (*Ask Claude*, below).
- `proposal.update`: a proposal (import, draft or change) appeared or was decided, in the chat or the side panel.
  `state`: `pending`, `saved` (an import or a draft), `applied` / `discarded` (a change), `expired`; with
  `version` and `runId` when the decision saved a version or started a run. The widget reads the outcome with
  the widget-only tool `ui_proposal`.

The same events reach the extension's open side panels through `chrome.runtime` messages
(`{ bw: "event", name, data }`); the panel calls the service worker with `{ bw: "tools.call", name, args }` and
`{ bw: "user.action", action }` (answered `{ delivered }`: whether a plugin that said `hello` is connected).

### The side-panel chat (Use with Claude)
The side panel opens a new Claude chat with a prompt that asks Claude to listen (`claude://claude.ai/new?q=…`,
or `claude://code/new?q=…`); the user presses Send. From then on:
- **Listening.** The plugin's `wait_for_user` calls `claude.state` with `listening` when it starts waiting,
  `working` when it returns with an action, and `idle` when the app stops it. The extension also counts every
  other call from that client as a sign of life. A client with no wait going and no call for 3 minutes, or one
  that left (`client.left`), is not listening. The Claude that listens or works most recently is the *chat's
  Claude*: the panel's chat messages, and its *Ask Claude* actions, go `to` it; with none, actions go to every
  client as before, and the chat says Claude is not listening.
- **Answers.** `wait_for_user` takes an optional `reply`: the plugin sends it with `claude.reply` before it
  waits, and the panel shows it in the chat. `reply` is Markdown, at most 100 000 characters (was 4000); a
  ` ```html ` block in it is drawn by the panel as a live preview (self-contained HTML: inline CSS and scripts,
  no outside scripts or network). In the Claude desktop app's chat a tool call is cut after 80 s, so
  there `wait_for_user` answers "still waiting" after at most 55 s (Claude Code waits as long as asked).
  While a wait goes, the plugin re-sends `claude.state: listening` every 60 s. `wait_for_user { reply, stop: true }`
  sends the last answer and `claude.state: idle`, and returns without waiting (the user said stop).
- **Panel turn.** From the moment `wait_for_user` returns with a (not silent) action until Claude calls
  `wait_for_user` again, Claude is answering the side panel: a *panel turn*. During a panel turn every
  model-visible tool that shows a screen (`show_*`, `list_workflows`, `list_runs`, `run_workflow`,
  `delete_workflow`; not `setup` and not the proposals `propose_workflow`, `propose_change`, `import_workflow`,
  whose Review card the extension already puts in the chat) also calls `claude.show { tool, args, payload? }`
  (5 s timeout) → `{ ok: true }`; the extension adds a view entry to the chat log. On success the tool's text to
  Claude gains "Shown to the user in the Browser Workflow side panel's chat, where they wrote." and its
  `structuredContent` gains `shownIn: "panel"`. In an app that draws no widgets (Claude Code) the same tools call
  `claude.show` every time, panel turn or not ("Also shown in the Browser Workflow side panel's chat."). A tool
  answer that is an error is not shown.
- **Older versions.** An older extension answers `claude.state` / `claude.reply` / `claude.show` with
  `unsupported`, and the plugin goes on without them (the tool's answer is left unchanged). With an older plugin no state ever arrives: the extension treats a client that
  said `hello` as connected (v1's behaviour) and sends to every client.
- **Panel ↔ service worker** (`chrome.runtime`, the extension's own pages only): `{ bw: "chat.state" }` →
  `{ state: "none" | "listening" | "working" | "idle" | "connected" }`; `{ bw: "chat.log" }` → `{ entries }`;
  `{ bw: "chat.mentions", query }` → `{ workflows, runs, tabs }`; `{ bw: "chat.send", text, mentions }` →
  `{ delivered }`; and the event `{ bw: "event", name: "chat.update", data: { state, entries } }` on every change.
  The log lives in `chrome.storage.session` (cleared when Chrome closes), at most 200 entries:
  `{ at, from: "you" | "claude" | "event", text, mentions?, card?, view? }` (`ChatEntry` in `src/protocol.ts`).
  A `claude` entry's `text` is Markdown. A view entry (from `claude.show`) is
  `{ at, from: "claude", text: "", view: { tool, args, payload? } }`. A `you` entry's `text` holds `＠<name>`
  (fullwidth ＠) where the user put each mention, in the order of `mentions`. `card` (an `event` entry):
  `{ kind: "proposal", pendingId, name, state, runId? }` (from `proposal.update`) or
  `{ kind: "run", runId, workflowId?, name, status, items? }` (from a finished `run.update`). The panel draws a
  card from its fields in its own language; `text` is an English fallback for a card kind it does not know.
- **Screens the panel opens itself** (`panel-as-chat`): `{ bw: "chat.view", tool, args, payload }` → `{ ok }`; the
  service worker adds a view entry `{ at, from: "event", text: "", view }` to the log, as `claude.show` does. The
  panel sends it after running a tool itself (a suggestion such as "List workflows", or the import card of a
  workflow file the user dropped), so the card stays in the chat when the panel opens again.
- **Stop, and the run going** (additive, 2026-12-08). `chat.state` and the `chat.update` event's `data` carry
  `run: { runId, workflowName, status } | null`, the run going now (`ChatRun`); the service worker sends
  `chat.update` whenever a run's status changes. The panel's composer turns its Send button into Stop while the
  chat's Claude is `working` or a run goes, and nothing is typed. `{ bw: "chat.stop" }` → `{ ok, run?, claude }`:
  the run going is stopped (`runs.stop`, `run` is its id), and when the chat's Claude was working (or a task step
  waited for it) it gets a `user.action` `{ kind: "stop", text, runId? }` (`claude: true`); until that Claude
  says `listening` again (its next `wait_for_user`), or 10 minutes pass, its page actions (`inspect.*` that act)
  answer `failed` with "The user pressed Stop…". An older extension does not answer `chat.stop`: the panel stops
  the run with `ui_stop_run`.
- **An answer typed while an ask waits.** While a run is `waiting_user`, a `chat.send` message goes to Claude with
  `ask: { runId, title, html?, fields: [{ name, type, label?, items?, options? }] }` (`ChatAsk`: a checklist's items
  as one line each, in order; a choice's option values). The plugin's `wait_for_user` text tells Claude to answer
  it with `answer_ask` only when the user's message does, with exactly their choices.

### Attachments
Files the user drops on the side panel's composer, or picks with ＋, go with the next chat message (at most 5,
20 MiB each; PDF, PNG/JPEG/GIF/WebP, JSON, CSV, text, Markdown):
- **Panel → service worker.** `{ bw: "chat.attach", id, name, type, size, offset, data, last }`, the file in
  pieces of 512 KiB (base64 `data`), in order; the panel makes the `id` (letters, digits, `-`, `_`). The service
  worker keeps the bytes in its own IndexedDB database `bw-attachments` → `{ ok }` (`{ ok: false, error }` when
  too large or out of order). `chat.send` then takes `attachments: AttachmentRef[]` (`{ id, name, type, size }`);
  the log's `you` entry keeps them (no bytes). `chat.state` and the `chat.update` event's `data` carry
  `attachments: true` when the chat's Claude can take files (its `hello` listed `attachments`), so the panel can
  say so before sending; `chat.send` answers `filesSent: false` when the files stayed behind.
- **To Claude.** The `user.action` kind `chat` carries `attachments` only `to` a client whose `hello` listed
  `"attachments"` in `features`; to any other it goes without them.
- **Plugin ← extension.** `attachments.read { id, offset? }` →
  `{ id, name, type, size, offset, data, done }`: base64 `data` of at most 768 KiB of the file from `offset`. The
  extension forgets a file once its last piece was read, or an hour after it was attached (`not_found` then). An
  older extension answers `unsupported`.
- **The plugin.** Before `wait_for_user` answers a chat message with attachments, it reads each file and saves it
  as `~/.browser-workflow-2/attachments/<id>/<name>` (folder 700, file 600; deleted after 7 days when the server
  starts), and its text names each file with its type, size, path and id, and says to read it with Claude's own
  file tool or with the `read_attachment` tool (`{ id, offset? }`: an image as image content, a PDF as its text
  (pdf.js through `unpdf`, no eval), any other file as text, 100 000 characters per call).
- **A workflow file** (`.json` whose content has a `steps` array) is not attached: the panel imports it at once
  (`tools.call import_workflow`) and shows the import card in the chat (`chat.view`).

### Ask Claude (wake)
A workflow's *Ask Claude* step (`stepType: "agent"`), and by default any failed step, pauses the run (status
`waiting_agent`, its tab kept open) and wakes the listening Claude:
```json
{ "type": "event", "name": "user.action", "to": 3, "data": { "kind": "wake", "text": "Run run_m3k2a01 of HS code search waits for Claude.", "runId": "run_m3k2a01", "workflowId": "hs-search", "workflowName": "HS code search", "stepId": "ask-claude", "question": "Step 3 failed with …: find out why, get past it or fix it, then resume.", "failed": { "stepId": "step_3", "stepName": "Click Search", "error": "No element matches …" }, "canChange": false, "untilMs": 1795000000000 } }
```
- **Who gets it.** Only a client whose `hello` listed `"wake"` in `features` (the chat's Claude first, as for the
  panel's actions). With none, the step fails at once ("Ask Claude could not run: Claude is not connected"). An
  older plugin never sends `features`, so it never gets a wake.
- **Fields** (`WakeFields` in `src/protocol.ts`): `runId`, `workflowId`, `workflowName`, `stepId` (`ask-claude` for
  the one a failure starts), `question` (variables filled in), `failed?: { stepId, stepName, error }` (when a
  failure woke Claude), `canChange` (the user allowed Claude to change this workflow on its own during the run:
  then `propose_change` with the `runId` is saved at once and the run continues with the new version), `untilMs?`
  (when the run stops waiting and fails by itself).
- **The plugin.** `wait_for_user` returns it as text for Claude: the question, the failed step and error, whether it
  may change the workflow on its own, where to read (`get_failure`, `get_run`), that the run's tab is in
  `page_list_pages` (marked with the run id) and can be driven with the `page_*` tools, and to always finish with
  `resume_run`. A wake that comes while no `wait_for_user` waits is kept like any action.
- **The answer.** The tool `resume_run` (through `tools.call`): `{ runId, then, answer?, note?, status? }` (`ResumeRunArgs`).
  `then`: `next` (the step's next step; on a wake, the failed step's), `retry` (the failed step again), `end` (end
  with `status`: `success` | `failure`, default `failure`), or a step id. `answer`: named values, checked against
  the step's `answer` shape (types only; a wrong answer is refused with the reason and not written), which become
  runtime variables. `note`: what Claude found or did, shown in the run view. An older extension answers
  `unsupported` and the plugin passes that on.
- **Permission.** `run_workflow` takes `claudeCanChange?: boolean`, the user's answer to "During this run, may Claude
  change this workflow on its own?"; the workflow remembers it.

### Ask the user (ask step)
A workflow's *Ask* step (`stepType: "ask"`, `action` = `AskSpec`: `{ title, description?, fields? | html?, submitLabel?, timeoutMs? }`)
pauses the run (status `waiting_user`, tab kept): the extension adds the run's card (a `show_run` view entry) to the
side panel's chat, shows a Chrome notification, and sends `run.update` as usual. The run view draws the form
(`AskField` types: checklist, choice, text, number, confirm, file, links) or the `html` page in the sandbox page,
which answers by calling `answer(value)`.
- **The answer.** The tools `ui_answer_ask` (the panel and the widget, when the user presses Send or Stop) and
  `answer_ask` (Claude, only with what the user told it), through `tools.call`, both `{ runId, answer?, stop? }`
  (`AnswerAskArgs`); in the widget a file field's `{ path }` goes to the extension first (`attachments.put`). The
  extension checks it against the fields (a wrong one is refused with the reason) and it becomes the step's output
  and runtime variables (one per field name). No answer by the step's time → the step fails (`ask_timeout`).
- **At run time.** `resume_run` takes `ask: AskSpec` (`then` not needed): the run asks the user at once (synthetic
  step `ask-user`), and the user's answer comes back to Claude as the next wake on the same step, with
  `userAnswer` and `askTitle` in `WakeFields`. Such a wake does not count towards the 3-wake limit.
- **Files.** A `file` input (`environmentVariableSchema` property `type: "file"`) and a `file` field hold an
  `AttachmentRef`. The run form stores the file in the extension (`chat.attach` with `keep: true`: kept 7 days, not
  deleted when read); Claude names a file by `{ path }` in `run_workflow` and the plugin sends it first with
  `attachments.put` (512 KiB pieces, in order). `read_attachment` fetches a kept file with `attachments.read` the
  first time. The `executeXpathCommand` command `upload` puts one into an `<input type=file>` (`value`: the input's
  `{{variable}}`, an attachment id, or an absolute path for CDP `DOM.setFileInputFiles`).
- **Older sides.** An older extension answers `answer_ask` and `attachments.put` with `unsupported` and refuses
  `resume_run.ask`; an older plugin shows `waiting_user` as an unknown status.

Chunk frame (host → extension only):
```json
{ "type": "chunk", "cid": "c12", "seq": 0, "last": false, "data": "{\"id\":\"h40\",\"type\":\"call\",…" }
```

## Handshake
A client's first call is `hello`:
```json
{ "id": 1, "type": "call", "method": "hello", "params": { "plugin": "0.1.0", "protocol": 1, "features": ["wake", "attachments"] } }
{ "id": 1, "ok": true, "result": { "extension": "0.1.0", "protocol": 1, "minPlugin": "0.0.0" } }
```
`features` (optional) lists what the plugin understands beyond `protocol`: `wake` (the `user.action` kind `wake`
and the `resume_run` tool, above), `attachments` (files on chat messages and `attachments.read`, above). An older plugin sends none; an older extension ignores it.
A client whose plugin version is below `minPlugin` gets `too_old` on every other call. A client that never sent
`hello` is treated as the current plugin. When a socket client disconnects, the host may tell the extension
`{ "type": "client.left", "client": 3 }`, so its `hello` is forgotten. `host_status` is answered by the host itself (process, uptime,
clients, whether the extension is connected).

## Methods
| Method | Params | Result |
|---|---|---|
| `status` | | extension version, protocol, the run going, counts |
| `schema.get` | | the step and workflow JSON Schemas (v1 `get_step_schema`) |
| `tools.call` | `name`, `args?` | `{ text, payload, isError?, images? }`: one of v1's workflow tools, run by the extension; an unknown name answers `unsupported`; `get_step_schema` takes the plugin's authoring guide in `args.guide`; `resume_run` answers a run waiting for Claude (above) |
| `workflows.list` | | `WorkflowSummary[]` |
| `workflows.get` | `id`, `version?` | `{ workflow, detail: WorkflowDetail }` |
| `workflows.history` | `id` | `VersionEntry[]` |
| `workflows.save` | `workflow`, `author`, `event` | `{ id, version }` (validated like an import) |
| `workflows.delete` | `id` | `{ deleted: true }` |
| `workflows.import` | `json`, `file?` | `{ id, version, errors: [] }` or `{ errors }` |
| `workflows.export` | `id`, `version?` | `{ json }` |
| `runs.start` | `workflowId`, `version?`, `variables?`, `stopAfterStepId?` | `RunState`; `busy` while one runs |
| `runs.stop`, `runs.resume`, `runs.get` | `runId` | `RunState` |
| `runs.list` | `workflowId?` | `RunSummary[]` |
| `runs.step` | `runId`, `executionId` or `stepId` | `{ step: StepRun, screenshot? }` (base64 JPEG) |
| `runs.data` | `runId` | `{ columns, rows, total }` |
| `runs.failure` | `runId` | `{ failure: FailureInfo, screenshot?, domExcerpt? }` |
| `claude.state` | `state`: `listening` \| `working` \| `idle` | `{}` (the side-panel chat, above) |
| `claude.reply` | `text` (Markdown, ≤ 100 000 characters) | `{}`: shown in the side panel's chat |
| `claude.show` | `tool`, `args`, `payload?` | `{ ok: true }`: a view entry in the side panel's chat (panel turn, above) |
| `attachments.read` | `id`, `offset?` | `{ id, name, type, size, offset, data, done }`: a piece (≤ 768 KiB, base64) of a file attached in the side panel (Attachments, above) |
| `inspect.listPages`, `inspect.selectPage {pageIdx}`, `inspect.newPage {url}`, `inspect.navigate {url \| type}`, `inspect.snapshot`, `inspect.screenshot`, `inspect.click {uid}`, `inspect.fill {uid, value}`, `inspect.pressKey {key}`, `inspect.evaluate {function, args?}`, `inspect.waitFor {text, timeoutMs?}`, `inspect.console`, `inspect.network`, `inspect.request {reqid}` | as chrome-devtools-mcp's tools of the same names | `{ text, image? }`, as those tools answer |

The view types (`WorkflowSummary`, `RunState`, …) are browser-workflow v1's (`src/shared/types.ts`). The
inspector works only on the tabs of the extension's own "Browser Workflow" tab group. Proposals and approvals
come with the side panel package, accounts with the accounts package: new methods, added the same way.

### Task steps (agent with a goal)

- An `agent` step may carry `goal`, `scope` (`AgentScope`) and `output` instead of `instruction` / `answer` (both
  still work). The wake (`user.action` kind `wake`) adds `goal`, `scope`, `output` and `actionsLeft`; `question`
  carries the goal too, so an older plugin still says what to do.
- While a run waits for Claude, the extension checks each page call (`inspect.newPage`, `navigate`, `snapshot`,
  `screenshot`, `click`, `fill`, `pressKey`, `evaluate`, `upload`, `waitFor`; not `listPages`, `selectPage`,
  `console`, `network`, `request`) against the task step's scope, and refuses with `failed` and the reason: past
  `maxActions` (default 100, over all wakes of the step); a new address outside `hosts`, or any new address with
  `mayNavigate: false`; acting on a page outside `hosts`; `inspect.upload` with an `input` not in `mayUpload`, or with
  a `path`. Every call (refused ones too) is kept as an `AgentAction` (tool, target, short result) on
  `run.agent.actions`, then on the execution; the run view lists them under Details. A step with no goal is recorded
  but not limited.
- `inspect.upload { uid, input?, path? }` (new): a run's kept file (by input name) or a path on this computer
  into a file input. An older extension answers `unsupported`.
- An ask's `fields` (or any entry of it) may be a `"{{var}}"` string holding fields; each is checked when the step runs, and one that does not fit is left out.
