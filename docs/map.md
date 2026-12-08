# Map

Where things are in the Browser Workflow Claude plugin, and how the parts fit together.

```
Claude (Claude Code / desktop app)
  │  MCP over stdio
  ▼
dist/server.mjs  ── src/server.js: the tools, the widget resource, wait_for_user
  │  one JSON message per line, on a local socket (~/.browser-workflow-2/host.sock; a named pipe on Windows)
  ▼
dist/host.mjs    ── src/host.mjs: the native-messaging host, started by Chrome
  │  Chrome native messaging (4-byte length + JSON)
  ▼
Browser Workflow extension (separate repository): engine, driver, storage, side panel, account
```

## Folders

| Path | What it is |
|---|---|
| `src/server.js` | The MCP server. It provides v1's workflow tools (run by the extension through `tools.call`), the `page_*` inspector tools (`inspect.*`), `extension_status`, `wait_for_user` (with the queue of the user's side-panel actions), `read_attachment`, the `start` prompt, and the `ui://` widget resource with `_meta.ui` on the tools that show it. |
| `src/attachments.js` | Files the user attached in the side panel's chat: read from the extension (`attachments.read`), saved under `~/.browser-workflow-2/attachments/<id>/` for Claude (kept 7 days), named in `wait_for_user`'s answer; `read_attachment` gives images as images, a PDF as its text (unpdf, pinned) and other files as text. |
| `src/host.mjs` | The native-messaging host. It relays between Chrome and every running copy of the MCP server, chunks messages over 1 MiB, answers `host_status` and logs to `~/.browser-workflow-2/logs/host.log`. |
| `src/link.js` | The MCP server's connection to the host: hello, calls, events. It answers "Open Chrome to continue." when nothing answers. |
| `src/register.js` | Registers the host for Chrome when the server starts: the host's files in `~/.browser-workflow-2/host/`, plus the manifest (macOS/Linux folder, Windows registry). |
| `src/ids.js` | The host name, the extension ids allowed to connect, the Web Store address, and the socket path. |
| `src/protocol.ts` | The protocol's types (the extension keeps a copy). |
| `src/tools/` | `extension_status` and `wait_for_user` (also the side-panel chat's way back: its `reply`, the `claude.state` it reports, and the 55 s answer for apps that drop longer calls). |
| `ui/` | The views (Preact), shared by the chat widget and the extension's side panel: `widget.tsx` (navigation, proposal re-reads), `views/*`, `i18n.ts` (English and Vietnamese), `bridge.ts` (the chat host), `panel.tsx` (the side panel's bridge: tools, the chat's messages, files sent in pieces; the bar over screens opened on top of the chat, with the approval badge), `views/chat.tsx` (the side panel opens into it: greeting card with suggestions, Start with Claude (the Claude chat or Claude Code, kept), the log with screens as cards, the composer with @-mentions and files by ＋ or drop, a workflow file opening Import; side panel only), `markdown.tsx` (Claude's answers as Markdown, cleaned; ```html blocks drawn live in the extension's sandbox page). |
| `skills/browser-workflow/SKILL.md` | How Claude builds and fixes workflows; `get_step_schema` passes it to the extension. |
| `dist/` | Built and committed: `server.mjs`, `host.mjs`, `widget.html` (one file), and `panel/` (the extension copies it with `npm run sync-ui`). |
| `mcpb/` | The desktop app bundle's manifest and icon (`npm run build:mcpb` → `dist/browser-workflow-2.mcpb`, not committed). |
| `scripts/` | `build.mjs` (esbuild and vite; `--check` compares with `dist/`), `build-mcpb.mjs`. |
| `.claude-plugin/`, `.mcp.json` | The Claude Code plugin and its marketplace (this repository). |
| `test/` | Unit tests (`node --test`). |
| `e2e/` | `flow.test.mjs` (tools through the real host), `views.test.mjs` (widget and side panel on the same proposals and runs). |
| `docs/integrations/extension-protocol.md` | The protocol between the plugin and the extension. |
| `spikes/` | Package S's experiments, kept for reference. |

## Places on the user's computer

| Path | What |
|---|---|
| `~/.browser-workflow-2/host/` | The host and its launcher, copied there by the server (the plugin's own folder changes with every update). |
| `~/.browser-workflow-2/host.sock` | The socket between the host and the MCP servers. |
| `~/.browser-workflow-2/logs/host.log` | The host's log (rolled at 1 MB). |
| Chrome's `NativeMessagingHosts/com.browser_workflow_2.host.json` | Tells Chrome where the host is (Windows: `HKCU\Software\Google\Chrome\NativeMessagingHosts`). |

Workflows, runs, results and the account live in the extension, in Chrome.

## The side-panel chat (Use with Claude)

The side panel opens a new Claude chat with a prompt that asks Claude to listen (`claude://claude.ai/new?q=…` or
`claude://code/new?q=…`; the user presses Send). Claude then calls `wait_for_user` again and again: a message
written in the panel comes back from it, and Claude's answer goes back in its `reply`. The extension knows which
Claude listens (`claude.state`) and sends the panel's messages to that one only (events with `to`, routed by the
host). Details: `docs/integrations/extension-protocol.md` → "The side-panel chat".

Screens go where the user wrote: while Claude answers a side-panel message (a *panel turn*: from `wait_for_user`
returning an action until the next `wait_for_user`), and always in apps without widgets (Claude Code), the tools
that show a screen also call `claude.show`; the extension keeps it in the chat log and the panel draws it as a card.
The Claude chat's own card then folds to "Shown in the side panel" with Show here (`structuredContent.shownIn`).
Claude's `reply` is Markdown (up to 100 000 characters); a ```html block is a page drawn live by the extension's
sandbox page (`sandbox/frame.html`: no extension access, no network, no outside scripts).

## Ask Claude (a run wakes Claude)

A workflow's *Ask Claude* step (`stepType: "agent"`: a stored question, an optional answer shape) and, by default,
any failed step pause the run in the extension (`waiting_agent`, its tab kept open) and wake one listening Claude:
`wait_for_user` returns the wake as text (`describeWake` in `src/tools/waitForUser.js`). Claude reads the run
(`get_failure`, `get_run`), drives the run's tab (`page_list_pages` marks it with the run id), fixes the workflow
(`propose_change` with the `runId`: saved at once when the user allowed Claude to change it during this run, else
waiting for approval), then answers with `resume_run` (`retry`, `next`, a step id or `end`; `answer` values become
runtime variables). Only a plugin whose `hello` lists `features: ["wake"]` gets wakes. With no such Claude
connected, the step fails at once and the extension shows a notification. Before a workflow's first run the user
answers "During this run, may Claude change this workflow on its own?" (the run form, or Claude asks in the chat and
passes `claudeCanChange` to `run_workflow`). Details: `docs/integrations/extension-protocol.md` → "Ask Claude (wake)".
