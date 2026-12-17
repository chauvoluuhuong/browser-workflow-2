// The views end to end (Package F), through the real host and socket: the chat widget (dist/widget.html, in a page
// that plays the chat app's part of the MCP Apps protocol, its tool calls going to the real MCP server) and the
// extension's side panel (its page, in a tab of the same Chromium) work on the same proposals and runs:
//   a proposal approved in the side panel → the widget's next read shows the saved workflow;
//   "Fix with Claude" in the side panel → a waiting wait_for_user returns the request;
//   a run with a download step shows the saved file in the widget;
//   Ask you: a run form's file input, a checklist answered in the side panel, a page answering with answer(), and a
//   question Claude asks the user while a run woke it.
// With BW2_SCREENSHOTS=<folder> it also saves screenshots of the widget and the panel (light and dark, en and vi).
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { chromium } from 'playwright-core';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const EXT = process.env.BW2_EXTENSION_DIR || join(ROOT, '..', 'browser-workflow-2-extension');
const DEV_ID = 'iickjddceohcklpodfeekggppkcilbgj';
const CFT = join(homedir(), 'Library/Caches/ms-playwright/chromium-1254/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing');
const CHROME = process.env.BW_CHROME || (existsSync(CFT) ? CFT : undefined);
const REAL_MANIFEST = join(homedir(), 'Library', 'Application Support', 'Google', 'Chrome', 'NativeMessagingHosts', 'com.browser_workflow_2.host.json');
const SHOTS = process.env.BW2_SCREENSHOTS;
const t0 = Date.now();
const log = (s) => console.log(`[views e2e] +${((Date.now() - t0) / 1000).toFixed(1)}s ${s}`);

let site, home, profile, extDist, client, context, chat, panel, chatServer, realManifestBefore;

async function tool(name, args = {}) {
  const r = await client.callTool({ name, arguments: args }, undefined, { timeout: 10 * 60_000 });
  return { text: r.content?.find((c) => c.type === 'text')?.text ?? '', data: r.structuredContent ?? {}, isError: !!r.isError, raw: r };
}

async function until(fn, ms = 30_000, what = 'condition') {
  const end = Date.now() + ms;
  for (;;) {
    const v = await fn();
    if (v) return v;
    if (Date.now() > end) throw new Error(`timed out after ${ms} ms waiting for ${what}`);
    await new Promise((r) => setTimeout(r, 150));
  }
}

/** The page standing in for the chat app: the widget in an iframe, answering its MCP Apps requests. */
const CHAT_PAGE = `<!doctype html><html><head><meta charset="utf-8"><style>
  body { margin: 0; padding: 16px; font: 14px system-ui; background: #fff; }
  body.dark { background: #262624; }
  #w { width: 640px; border: 0; display: block; }
</style></head><body><iframe id="w" src="/widget.html"></iframe><script>
  const f = document.getElementById('w');
  window.__messages = [];
  window.addEventListener('message', async (e) => {
    if (e.source !== f.contentWindow) return;
    const m = e.data;
    if (!m || m.jsonrpc !== '2.0') return;
    const reply = (result) => f.contentWindow.postMessage({ jsonrpc: '2.0', id: m.id, result }, '*');
    switch (m.method) {
      case 'ui/initialize': return reply({ protocolVersion: '2026-01-26', hostInfo: { name: 'Claude', version: 'e2e' }, hostCapabilities: {}, hostContext: window.__ctx || {} });
      case 'ui/notifications/initialized': window.__ready = true; return;
      case 'ui/notifications/size-changed': f.style.height = m.params.height + 'px'; return;
      case 'tools/call': return reply(await window.hostCallTool(m.params.name, m.params.arguments || {}));
      case 'ui/message': window.__messages.push(m.params); return reply({});
      default: if (m.id !== undefined) reply({});
    }
  });
  window.showResult = (r) => f.contentWindow.postMessage({ jsonrpc: '2.0', method: 'ui/notifications/tool-result', params: r }, '*');
</script></body></html>`;

/** Opens the chat page with a fresh widget, in a theme and locale, showing one tool result. */
async function showInChat(result, { theme = 'light', locale = 'en-US' } = {}) {
  await chat.goto(`${chatServer.url}/`);
  await chat.evaluate(([th, lo]) => { window.__ctx = { theme: th, locale: lo }; document.body.className = th; }, [theme, locale]);
  // The iframe started before __ctx was set: reload it now that the context is there.
  await chat.evaluate(() => { document.getElementById('w').src = '/widget.html'; window.__ready = false; });
  await until(() => chat.evaluate(() => window.__ready), 10_000, 'the widget handshake');
  await chat.evaluate((r) => window.showResult(r), { content: result.raw.content, structuredContent: result.raw.structuredContent, isError: result.raw.isError });
}
const widgetText = () => chat.frameLocator('#w').locator('body').innerText();
/** Opens the run view's Details (closed at first: steps, answers, what Claude did, inputs). */
const openDetails = async () => {
  const b = chat.frameLocator('#w').getByRole('button', { name: /^(Details|Chi tiết)$/ }).first();
  await until(async () => (await b.count()) > 0, 10_000, 'the Details button');
  if ((await b.getAttribute('aria-expanded')) !== 'true') await b.click();
};
const panelText = () => panel.locator('body').innerText();
/** The side panel's workflows: Home (an older panel), or the chat's greeting → List workflows (a card, or a screen). */
const panelHome = async () => {
  const home = panel.getByRole('button', { name: /^(Home|Trang chính)$/ });
  if (await home.count()) return home.click();
  const back = panel.locator('.panel-top').getByRole('button', { name: /^(Chat|Khung chat)$/ });
  if (await back.count()) await back.click();
  const list = panel.locator('.greet').getByRole('button', { name: /^(List workflows|Liệt kê workflow)$/ });
  await until(async () => (await list.count()) > 0, 10_000, 'List workflows in the greeting');
  await list.click();
};

async function shot(page, name) {
  if (!SHOTS) return;
  mkdirSync(SHOTS, { recursive: true });
  await new Promise((r) => setTimeout(r, 300));
  if (page === chat) await chat.locator('#w').screenshot({ path: join(SHOTS, `${name}.png`) });
  else await page.screenshot({ path: join(SHOTS, `${name}.png`), fullPage: true });
  log(`screenshot ${name}.png`);
}

const okWorkflow = (id, name) => ({
  id, name, pageUrl: `${site.url}/media`, description: 'Read the page and save its video',
  steps: [
    { id: 'read', stepType: 'extractData', stepName: 'Read the links', action: { jsCode: "() => [...document.querySelectorAll('a')].map(a => ({ text: a.textContent.trim(), href: a.href }))" }, nextStepId: 'save' },
    { id: 'save', stepType: 'download', stepName: 'Save the video', action: { source: { xpath: '//video' }, folder: 'clips' }, nextStepId: null },
  ],
});
const failingWorkflow = () => ({
  id: 'e2e-views-fail', name: 'Click the missing button', pageUrl: `${site.url}/`, description: 'Fails on purpose',
  // A plain failure, as before Ask Claude: it does not wake Claude.
  onError: { wake: false },
  steps: [{ id: 'click', stepType: 'executeXpathCommand', stepName: 'Click the missing button', action: { xpathSelector: '//button[@id="missing"]', command: 'click', timeoutMs: 1000 }, nextStepId: null }],
});

/** A workflow that asks Claude on its first step (Ask Claude), then reads the page. */
const askWorkflow = () => ({
  id: 'e2e-views-ask', name: 'Pick the clip', pageUrl: `${site.url}/media`, description: 'Asks Claude which link is the clip',
  steps: [
    { id: 'pick', stepType: 'agent', stepName: 'Ask Claude: which clip?', action: { instruction: 'Which link on this page is the clip?', answer: { clip: { type: 'string', description: 'The clip\'s file name' } } }, nextStepId: 'read' },
    { id: 'read', stepType: 'extractData', stepName: 'Read the links', action: { jsCode: "() => [...document.querySelectorAll('a')].map(a => ({ text: a.textContent.trim(), href: a.href }))" }, nextStepId: null },
  ],
});
/** A finished run (sample payload): Claude answered its Ask Claude step; a later failure could not reach Claude. */
const askedRun = (lang) => ({
  view: 'run', lang,
  run: {
    runId: 'run_sample', workflowId: 'e2e-views-ask', workflowName: lang === 'vi' ? 'Chọn video' : 'Pick the clip', version: 2, status: 'failure', browser: 'attach', variables: {},
    steps: [
      { stepId: 'pick', stepName: 'Ask Claude: which clip?', stepType: 'agent', state: 'ok', durationMs: 42_000 },
      { stepId: 'read', stepName: 'Read the links', stepType: 'extractData', state: 'ok', durationMs: 300 },
      { stepId: 'click', stepName: 'Click the missing button', stepType: 'executeXpathCommand', state: 'failed', durationMs: 1000 },
    ],
    asks: [
      { stepId: 'pick', stepName: 'Ask Claude: which clip?', question: 'Which link on this page is the clip?', state: 'ok', then: 'next', answer: { clip: 'clip.mp4' }, note: 'The clip is the second link, “clip.mp4”.' },
      { stepId: 'ask-claude', stepName: '', failedStepName: 'Click the missing button', question: 'Step “Click the missing button” failed: find out why, get past it or fix it, then resume.', state: 'failed', errorType: 'claude_unavailable' },
    ],
    failure: { stepId: 'click', stepName: 'Click the missing button', stepIndex: 2, reason: 'Ask Claude could not run: Claude is not connected', errorType: 'claude_unavailable', stack: '', url: 'http://127.0.0.1/', hasScreenshot: false, variables: {}, consoleErrors: [] },
  },
});

describe('the widget and the side panel through the real host', { timeout: 10 * 60_000 }, () => {
  before(async () => {
    realManifestBefore = existsSync(REAL_MANIFEST);
    const { startSite } = await import(join(EXT, 'e2e', 'site.ts'));
    site = await startSite();
    home = mkdtempSync(join(tmpdir(), 'bw2-views-e2e-'));
    profile = mkdtempSync(join(tmpdir(), 'bw2-views-profile-'));
    // Downloads go into the profile's own folder, never the user's real Downloads.
    const downloads = join(profile, 'Downloads');
    mkdirSync(join(profile, 'Default'), { recursive: true });
    mkdirSync(downloads, { recursive: true });
    writeFileSync(join(profile, 'Default', 'Preferences'), JSON.stringify({ download: { default_directory: downloads, prompt_for_download: false, directory_upgrade: true }, savefile: { default_directory: downloads } }));
    extDist = join(home, 'extension');
    execFileSync(process.execPath, [join(EXT, 'scripts', 'build.mjs'), '--dev', '--no-plan-limits', '--out', extDist], { stdio: 'inherit' });
    const env = { ...process.env, HOME: home, BW2_HOME: join(home, '.browser-workflow-2'), BW2_HOST_DIRS: join(profile, 'NativeMessagingHosts') };
    client = new Client({ name: 'views-e2e', version: '0' });
    await client.connect(new StdioClientTransport({ command: process.execPath, args: [join(ROOT, 'dist', 'server.mjs')], env, stderr: 'inherit' }));
    // The chat page and the widget, served from here.
    const widget = readFileSync(join(ROOT, 'dist', 'widget.html'), 'utf8');
    const http = createServer((req, res) => {
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      res.end(req.url === '/widget.html' ? widget : CHAT_PAGE);
    });
    await new Promise((r) => http.listen(0, '127.0.0.1', r));
    chatServer = { url: `http://127.0.0.1:${http.address().port}`, close: () => new Promise((r) => http.close(r)) };
    context = await chromium.launchPersistentContext(profile, {
      headless: false,
      ...(CHROME ? { executablePath: CHROME } : {}),
      args: [`--disable-extensions-except=${extDist}`, `--load-extension=${extDist}`, '--no-first-run', '--no-default-browser-check'],
      viewport: null,
    });
    // Playwright would redirect downloads into its own folder: give them back to Chrome.
    await (await context.browser().newBrowserCDPSession()).send('Browser.setDownloadBehavior', { behavior: 'default' });
    await context.exposeBinding('hostCallTool', async (_src, name, args) => {
      const r = await client.callTool({ name, arguments: args }, undefined, { timeout: 120_000 });
      return { content: r.content, structuredContent: r.structuredContent, isError: r.isError };
    });
    chat = context.pages()[0] ?? (await context.newPage());
    await chat.setViewportSize({ width: 700, height: 900 });
    panel = await context.newPage();
    await panel.setViewportSize({ width: 360, height: 760 });
    await panel.goto(`chrome-extension://${DEV_ID}/sidepanel/index.html`);
    await chat.bringToFront();
    // Wait for the extension to reach the plugin.
    await until(async () => !(await tool('extension_status')).isError, 40_000, 'the extension to connect');
    await tool('set_language', { lang: 'en' });
    log('ready: MCP server, host, extension, chat page and side panel');
  });

  after(async () => {
    await context?.close().catch(() => {});
    await client?.close().catch(() => {});
    await chatServer?.close();
    await site?.close();
    for (const d of [home, profile]) if (d) rmSync(d, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
    assert.equal(existsSync(REAL_MANIFEST), realManifestBefore, 'the real Chrome folder was not touched');
  });

  it('a proposal approved in the side panel: the widget\'s next read shows it saved', async () => {
    const proposed = await tool('propose_workflow', { workflow: okWorkflow('e2e-views-ok', 'Save the clip') });
    assert.equal(proposed.data.view, 'draft');
    await showInChat(proposed);
    await until(async () => (await widgetText()).includes('Test run'), 10_000, 'the draft in the widget');
    await shot(chat, 'widget-draft-en-light');
    // The panel shows the proposal waiting, and the user saves it there.
    await panel.bringToFront();
    await panelHome();
    await until(async () => (await panelText()).includes('Waiting for your approval'), 10_000, 'the badge');
    await shot(panel, 'panel-home-badge-en-light');
    await panel.getByRole('button', { name: 'Review' }).click();
    await until(async () => (await panel.locator('input[id^="name-"]').count()) > 0, 10_000, 'the draft in the panel');
    await panel.getByRole('button', { name: 'Save', exact: true }).click();
    const savedAt = Date.now();
    await until(async () => (await panelText()).includes('Saved · v1'), 10_000, 'saved in the panel');
    // The widget re-reads its proposal every 3 s and when it comes back into sight.
    await chat.bringToFront();
    await until(async () => (await widgetText()).includes('Saved · v1'), 10_000, 'the widget to show the saved workflow');
    log(`the widget showed the saved workflow ${Date.now() - savedAt} ms after Save in the panel`);
    assert.match((await tool('read_workflows')).text, /e2e-views-ok: Save the clip/);
  });

  it('a run with a download step shows the saved file in the widget', async () => {
    // The first run of a workflow carries the answer to "may Claude change it on its own?" (the run form asks it).
    const started = await tool('run_workflow', { id: 'e2e-views-ok', claudeCanChange: false });
    await showInChat(started);
    await until(async () => /Done, 4 results/.test(await widgetText()), 60_000, 'the run to finish');
    const t = await widgetText();
    assert.match(t, /Saved clips\/clip\.mp4/);
    assert.match(t, /Show in folder/);
    assert.ok(existsSync(join(profile, 'Downloads', 'clips', 'clip.mp4')), 'saved into the profile\'s Downloads');
    await shot(chat, 'widget-run-en-light');
  });

  it('"Fix with Claude" in the side panel: a waiting wait_for_user returns the request', async () => {
    const proposed = await tool('propose_workflow', { workflow: failingWorkflow() });
    await tool('ui_save_draft', { pendingId: proposed.data.pendingId });
    // A first run answers the run form's question, so the side panel's Run starts at once.
    const first = await tool('run_workflow', { id: 'e2e-views-fail', claudeCanChange: false });
    assert.equal(first.data.view, 'run', first.text);
    await until(async () => (await tool('show_run', { runId: first.data.run.runId })).data.run?.status === 'failure', 60_000, 'the first run to fail');
    // Claude waits for the user (as it does after asking them to look at the side panel).
    const waiting = tool('wait_for_user', { minutes: 2 });
    await panel.bringToFront();
    await panelHome();
    const row = panel.locator('.row-wrap', { hasText: 'Click the missing button' }).last();
    await until(async () => (await row.count()) > 0, 10_000, 'the workflow on Home');
    await row.getByRole('button', { name: /^Run / }).click();
    await until(async () => /Failed at step 1 of 1/.test(await panelText()), 60_000, 'the failure in the panel');
    await shot(panel, 'panel-failure-en-light');
    const asked = Date.now();
    await panel.getByRole('button', { name: 'Fix with Claude' }).click();
    const r = await waiting;
    log(`wait_for_user returned ${Date.now() - asked} ms after the click: ${r.text.slice(0, 160)}`);
    assert.match(r.text, /^The user acted in the Browser Workflow side panel: Fix the failed run \S+\./);
    assert.match(r.text, /\(Details: .*failed at step 1 \[click\].*get_failure/);
    assert.match(r.text, /\(ask_claude; workflowId e2e-views-fail, runId \S+\)/);
    await until(async () => (await panelText()).includes('Sent to Claude. Switch to Claude to see it.'), 5_000, 'the sent note');
  });

  it('the widget draws every view kind still in use, from the real tools\' answers', async () => {
    // "Fix with Claude" above left a panel turn open: a screen goes to the side panel's chat, and the widget folds
    // it to one line. The next wait_for_user ends the turn, and screens are drawn here again.
    const inPanel = await tool('list_workflows');
    assert.equal(inPanel.data.shownIn, 'panel');
    assert.match(inPanel.text, /Shown to the user in the Browser Workflow side panel's chat/);
    await showInChat(inPanel);
    await until(async () => (await widgetText()).includes('Shown in the side panel'), 10_000, 'the one line');
    await tool('wait_for_user', { minutes: 0.001 });
    const lastRun = async (workflowId) => /- (\S+) /.exec((await tool('read_runs', { workflowId })).text)?.[1];
    const okRun = await lastRun('e2e-views-ok');
    const failRun = await lastRun('e2e-views-fail');
    assert.ok(okRun && failRun, 'runs from the cases before');
    // A proposal with an input: its test run asks for it first (the run form). Not saved: the free plan keeps 3 workflows.
    const form = await tool('propose_workflow', { workflow: { ...okWorkflow('e2e-views-form', 'With an input'), environmentVariableSchema: { type: 'object', properties: { month: { type: 'string', title: 'Month', default: '2026-11' } } } } });
    /** [view, tool, args, text the view shows] */
    const cases = [
      ['setup', 'setup', {}, 'Set up Browser Workflow'],
      ['library', 'list_workflows', {}, 'Click the missing button'],
      ['workflow', 'show_workflow', { id: 'e2e-views-ok' }, 'Save the clip'],
      ['import', 'import_workflow', { json: JSON.stringify(okWorkflow('e2e-views-import', 'Imported clip')), fileName: 'clip.json' }, 'Save workflow'],
      ['draft', 'propose_workflow', { workflow: okWorkflow('e2e-views-draft', 'Draft clip') }, 'Test run'],
      ['runSetup', 'ui_test_draft', { pendingId: form.data.pendingId }, 'Run With an input'],
      ['run', 'show_run', { runId: okRun }, 'Done, 4 results'],
      ['failure', 'show_failure', { runId: failRun }, 'Failed at step 1 of 1'],
      ['change', 'propose_change', { workflowId: 'e2e-views-fail', reason: 'The button has another id.', runId: failRun, changes: [{ stepId: 'click', step: { action: { xpathSelector: '//button' } } }] }, 'Proposed fix'],
      ['runs', 'list_runs', { workflowId: 'e2e-views-ok' }, 'Runs'],
      ['stepRun', 'show_step', { runId: okRun, stepId: 'save' }, 'Saved clips/clip.mp4'],
      ['data', 'show_run_data', { runId: okRun }, 'items'],
      ['history', 'show_history', { id: 'e2e-views-ok' }, 'Version history'],
      ['account', 'show_account', {}, 'Account'],
      ['error', 'show_workflow', { id: 'e2e-views-none' }, 'Not found. It may have been deleted.'],
    ];
    for (const [view, name, args, expect] of cases) {
      const r = await tool(name, args);
      assert.equal(r.data.view, view, `${name} answers the ${view} view`);
      await showInChat(r);
      await until(async () => (await widgetText()).includes(expect), 10_000, `the ${view} view to show "${expect}"`);
      await shot(chat, `widget-view-${view}`);
    }
  });

  it('Ask Claude: the run form asks first, a run waits for Claude, and Claude\'s answer shows', async () => {
    const proposed = await tool('propose_workflow', { workflow: askWorkflow() });
    await tool('ui_save_draft', { pendingId: proposed.data.pendingId });
    const combos = SHOTS ? [['en', 'light'], ['en', 'dark'], ['vi', 'light'], ['vi', 'dark']] : [['en', 'light']];
    // Never run: run_workflow answers the run form with the question, and Start waits for an answer.
    for (const [lang, theme] of combos) {
      await tool('ui_set_language', { lang });
      const form = await tool('run_workflow', { id: 'e2e-views-ask' });
      assert.equal(form.data.view, 'runSetup', form.text);
      assert.equal(form.data.askClaudeCanChange, true);
      await showInChat(form, { theme, locale: lang === 'vi' ? 'vi-VN' : 'en-US' });
      const question = lang === 'vi' ? 'Trong lần chạy này, Claude có được tự sửa workflow không?' : 'During this run, may Claude change this workflow on its own?';
      await until(async () => (await widgetText()).includes(question), 10_000, 'the question');
      assert.equal(await chat.frameLocator('#w').getByRole('button', { name: lang === 'vi' ? 'Bắt đầu chạy' : 'Start run' }).isDisabled(), true, 'Start waits for an answer');
      await shot(chat, `widget-runSetup-ask-${lang}-${theme}`);
    }
    await tool('ui_set_language', { lang: 'en' });
    const form = await tool('run_workflow', { id: 'e2e-views-ask' });
    await showInChat(form);
    await until(async () => (await widgetText()).includes('During this run'), 10_000, 'the question');
    const w = chat.frameLocator('#w');
    await w.getByRole('radio', { name: /^No/ }).check();
    assert.equal(await w.getByRole('button', { name: 'Start run' }).isDisabled(), false);
    await w.getByRole('button', { name: 'Start run' }).click();
    // The run reaches the Ask Claude step: it waits, and the widget says for what.
    await until(async () => (await widgetText()).includes('Claude is working on: Which link on this page is the clip?'), 60_000, 'the run to wait for Claude');
    // What the run needs is one line; the steps and what Claude did are under Details.
    assert.doesNotMatch(await widgetText(), /What Claude did/);
    await openDetails();
    assert.match(await widgetText(), /What Claude did/);
    await shot(chat, 'widget-run-waiting-claude-en-light');
    const waiting = (await tool('read_runs', { workflowId: 'e2e-views-ask' })).text;
    const runId = /- (\S+) /.exec(waiting)?.[1];
    assert.ok(runId, waiting);
    if (SHOTS) {
      for (const [lang, theme] of combos.slice(1)) {
        await tool('ui_set_language', { lang });
        await showInChat(await tool('show_run', { runId }), { theme, locale: lang === 'vi' ? 'vi-VN' : 'en-US' });
        await until(async () => /(Claude is working on|Claude đang làm):/.test(await widgetText()), 10_000, 'the waiting run');
        await shot(chat, `widget-run-waiting-claude-${lang}-${theme}`);
      }
      await tool('ui_set_language', { lang: 'en' });
      await showInChat(await tool('show_run', { runId }));
    }
    // The wake reached this plugin; Claude answers, and the run goes on with the answer.
    const wake = await tool('wait_for_user', { minutes: 0.1 });
    assert.match(wake.text, new RegExp(`^A run woke you: run ${runId} of workflow e2e-views-ask`));
    await tool('wait_for_user', { minutes: 0.001 });
    const answered = await tool('resume_run', { runId, then: 'next', answer: { clip: 'clip.mp4' }, note: 'The clip is the second link.' });
    assert.equal(answered.isError, false, answered.text);
    await until(async () => /Done · 2 steps|Done, \d+ results?/.test(await widgetText()), 60_000, 'the run to finish');
    await openDetails();
    const t = await widgetText();
    assert.match(t, /What Claude did/);
    assert.match(t, /The clip is the second link\./);
    assert.match(t, /clip: clip\.mp4/);
    await shot(chat, 'widget-run-asked-en-light');
  });

  it('Ask Claude: a run with an answered ask, then one Claude could not take (not connected)', async () => {
    for (const [lang, theme] of [['en', 'light'], ['en', 'dark'], ['vi', 'light'], ['vi', 'dark']]) {
      await showInChat({ raw: { content: [{ type: 'text', text: 'sample' }], structuredContent: askedRun(lang), isError: false } }, { theme, locale: lang === 'vi' ? 'vi-VN' : 'en-US' });
      const expect = lang === 'vi'
        ? ['Không hỏi được Claude: Claude chưa kết nối.', 'Claude đã làm gì', 'Sau khi bước “Click the missing button” bị lỗi']
        : ['Ask Claude could not run: Claude is not connected.', 'What Claude did', 'After “Click the missing button” failed'];
      await until(async () => (await widgetText()).includes(expect[0]), 10_000, 'the failure text');
      await openDetails();
      const t = await widgetText();
      for (const e of expect) assert.ok(t.includes(e), `${lang}: ${e}`);
      assert.ok(t.includes('The clip is the second link, “clip.mp4”.'));
      await shot(chat, `widget-run-asks-${lang}-${theme}`);
    }
  });

  it('screenshots in dark and in Vietnamese', { skip: !SHOTS }, async () => {
    // The run view is the earlier run's (the free plan, with no account server here, allows 7 runs a day).
    const okRun = /- (\S+) /.exec((await tool('read_runs', { workflowId: 'e2e-views-ok' })).text)?.[1];
    for (const [lang, theme] of [['en', 'dark'], ['vi', 'light'], ['vi', 'dark']]) {
      await tool('ui_set_language', { lang });
      const locale = lang === 'vi' ? 'vi-VN' : 'en-US';
      const draft = await tool('propose_workflow', { workflow: okWorkflow(`e2e-views-shot-${lang}-${theme}`, lang === 'vi' ? 'Lưu video' : 'Save the clip') });
      await showInChat(draft, { theme, locale });
      await until(async () => (await widgetText()).length > 50, 10_000, 'the widget');
      await shot(chat, `widget-draft-${lang}-${theme}`);
      const run = await tool('show_run', { runId: okRun });
      await showInChat(run, { theme, locale });
      await until(async () => /(Done|Xong)/.test(await widgetText()), 60_000, 'the run');
      await shot(chat, `widget-run-${lang}-${theme}`);
      await panel.emulateMedia({ colorScheme: theme });
      await panel.reload();
      await until(async () => (await panelText()).includes('Browser Workflow'), 10_000, 'the panel');
      await until(async () => (await panelText()).match(lang === 'vi' ? /Đang chờ bạn duyệt/ : /Waiting for your approval/), 10_000, 'the badge');
      await shot(panel, `panel-home-badge-${lang}-${theme}`);
      await panel.getByRole('button', { name: lang === 'vi' ? 'Xem' : 'Review', exact: true }).first().click();
      await until(async () => (await panel.locator('input[id^="name-"]').count()) > 0, 10_000, 'the draft in the panel');
      await shot(panel, `panel-draft-${lang}-${theme}`);
      // Left unsaved: the free plan keeps 3 workflows.
      await panelHome();
      const row = panel.locator('.row-wrap', { hasText: 'Click the missing button' }).last();
      await until(async () => (await row.count()) > 0, 10_000, 'the workflow in the panel');
      await row.getByRole('button', { name: /^(Run|Chạy) / }).click();
      await until(async () => /(Failed at step|Lỗi ở bước)/.test(await panelText()), 60_000, 'the failure');
      await shot(panel, `panel-failure-${lang}-${theme}`);
    }
    await tool('ui_set_language', { lang: 'en' });
    await panel.emulateMedia({ colorScheme: 'light' });
  });

  /** The side panel's chat (the ask card goes there). */
  const panelChat = async () => {
    const back = panel.locator('.panel-top').getByRole('button', { name: /^(Chat|Khung chat)$/ });
    if (await back.count()) await back.click();
  };
  const runStatus = async (runId) => (await tool('show_run', { runId })).data.run?.status;
  const JOBS = [
    { title: 'Senior Node.js Engineer', company: 'Acme', score: 86, url: 'https://jobs.test/1' },
    { title: 'Full Stack (TypeScript)', company: 'Beta', score: 78, url: 'https://jobs.test/2' },
    { title: 'Backend Lead', company: 'Gamma', score: 71, url: 'https://jobs.test/3' },
  ];

  it('Ask you: a file input, a checklist answered in the side panel, and a page that answers with answer()', async () => {
    const cv = join(home, 'cv.txt');
    writeFileSync(cv, 'Senior Node.js CV');
    // A proposal tested without saving (the free plan keeps 3 workflows).
    const proposed = await tool('propose_workflow', { workflow: {
      id: 'e2e-views-pick', name: 'Pick jobs', pageUrl: `${site.url}/upload`, description: 'Uploads the CV, then asks which jobs to keep',
      environmentVariableSchema: { type: 'object', properties: { cv: { type: 'file', title: 'CV' }, jobs: { type: 'array', default: JOBS } }, required: ['cv'] },
      steps: [
        { id: 'up', stepType: 'executeXpathCommand', stepName: 'Upload the CV', action: { xpathSelector: '//input[@id="cv"]', command: 'upload', value: '{{cv}}' }, nextStepId: 'wait' },
        { id: 'wait', stepType: 'executeXpathCommand', stepName: 'Wait for it', action: { xpathSelector: '//p[@id="got" and normalize-space() != ""]', command: 'waitFor', timeoutMs: 5000 }, nextStepId: 'pick' },
        {
          id: 'pick', stepType: 'ask', stepName: 'Choose jobs', nextStepId: 'sure',
          action: { title: 'Chọn việc để nộp', description: 'Tick the jobs to apply to.', fields: [{ type: 'checklist', name: 'chosen', label: 'Jobs', items: '{{jobs}}', columns: [{ key: 'title' }, { key: 'company' }, { key: 'score' }], linkKey: 'url', min: 1 }] },
        },
        { id: 'sure', stepType: 'ask', stepName: 'How sure', nextStepId: 'out', action: { title: 'How sure are you?', html: '<p>Pick one</p><button id="five" onclick="answer({ sure: 5 })">Very sure</button>' } },
        { id: 'out', stepType: 'extractData', stepName: 'Keep the chosen', action: { jsCode: "() => {{chosen}}.map((j) => ({ title: j.title, sure: {{sure}}, got: document.getElementById('got').textContent }))" }, nextStepId: null },
      ],
    } });
    assert.equal(proposed.isError, false, proposed.text);
    // The run form takes the file: in the chat, a path on this computer.
    const form = await tool('ui_test_draft', { pendingId: proposed.data.pendingId });
    assert.equal(form.data.view, 'runSetup');
    await showInChat(form);
    await until(async () => (await widgetText()).includes('CV'), 10_000, 'the run form');
    assert.equal(await chat.frameLocator('#w').getByPlaceholder('Full path of the file on this computer').count(), 1);
    await shot(chat, 'widget-runSetup-file-en-light');
    const started = await tool('ui_test_draft', { pendingId: proposed.data.pendingId, variables: { cv: { path: cv } } });
    assert.equal(started.data.view, 'run', started.text);
    const runId = started.data.run.runId;
    await until(async () => (await runStatus(runId)) === 'waiting_user', 60_000, 'the run to ask');
    // The widget shows the form too.
    await showInChat(await tool('show_run', { runId }));
    await until(async () => (await widgetText()).includes('Chọn việc để nộp'), 10_000, 'the form in the widget');
    const wt = await widgetText();
    for (const s of ['The run asks you', 'Senior Node.js Engineer', 'Acme · 86', '0 of 3 chosen', 'Send']) assert.ok(wt.includes(s), s);
    await shot(chat, 'widget-ask-checklist-en-light');
    // The user answers in the side panel: Send with nothing ticked is refused there, then two jobs.
    await panel.bringToFront();
    await panelChat();
    const card = panel.locator('.ask-card').last();
    await until(async () => (await card.count()) > 0 && (await card.innerText()).includes('Chọn việc để nộp'), 15_000, 'the ask card in the panel');
    await card.getByRole('button', { name: 'Send' }).click();
    await until(async () => (await card.innerText()).includes('Choose at least 1.'), 5_000, 'the refusal');
    await card.locator('label.ask-item', { hasText: 'Senior Node.js Engineer' }).locator('input').check();
    await card.locator('label.ask-item', { hasText: 'Backend Lead' }).locator('input').check();
    await until(async () => (await card.innerText()).includes('2 of 3 chosen'), 5_000, 'the count');
    await shot(panel, 'panel-ask-checklist-en-light');
    await card.getByRole('button', { name: 'Send' }).click();
    // The next ask is a page: its button calls answer().
    const page = panel.locator('.ask-card iframe').last();
    await until(async () => (await page.count()) > 0 && (await panel.locator('.ask-card').last().innerText()).includes('How sure are you?'), 30_000, 'the html ask');
    const five = panel.frameLocator('.ask-card iframe >> nth=-1').frameLocator('iframe').locator('#five');
    await until(async () => (await five.count()) > 0, 10_000, 'the page drawn');
    await shot(panel, 'panel-ask-html-en-light');
    await five.click();
    await until(async () => (await runStatus(runId)) === 'success', 60_000, 'the run to finish');
    const data = await tool('show_run_data', { runId });
    assert.deepEqual(data.data.rows, [
      { title: 'Senior Node.js Engineer', sure: 5, got: 'cv.txt 17 Senior Node.js CV' },
      { title: 'Backend Lead', sure: 5, got: 'cv.txt 17 Senior Node.js CV' },
    ]);
    // The run view lists what the user answered.
    await showInChat(await tool('show_run', { runId }));
    await openDetails();
    await until(async () => (await widgetText()).includes('You answered'), 10_000, 'the answers');
    assert.match(await widgetText(), /Senior Node\.js Engineer, Backend Lead/);
    await shot(chat, 'widget-run-answered-en-light');
  });

  it('Ask you: 7 jobs with long reasons, each row as tall as its text, the reason on its own line with Show more', async () => {
    const reason = (n) => `Lý do ${n}: rất sát mảng AI agent / MCP / agent platform bạn đang làm; Remote, Easy Apply; stack Node.js/TypeScript cấp senior, cần đọc kỹ mô tả xem có yêu cầu cư trú Singapore hay không trước khi nộp.`;
    const jobs = Array.from({ length: 7 }, (_, i) => ({ title: `Senior Full Stack Engineer ${i + 1}`, company: `Company ${i + 1}`, mode: i % 2 ? 'Hybrid' : 'Remote', score: 88 - i * 4, reason: reason(i + 1), url: `https://jobs.test/${i + 1}` }));
    const proposed = await tool('propose_workflow', { workflow: {
      id: 'e2e-views-long', name: 'Long reasons', pageUrl: `${site.url}/form`, description: 'Seven jobs with long reasons',
      environmentVariableSchema: { type: 'object', properties: { jobs: { type: 'array', default: jobs } } },
      steps: [{ id: 'pick', stepType: 'ask', stepName: 'Chọn job muốn nộp', nextStepId: null, action: {
        title: 'Chọn job muốn nộp', description: 'Mở link để xem kỹ. Chỉ job được tick mới được mở để nộp.',
        fields: [{ type: 'checklist', name: 'chosen', label: 'Job phù hợp', items: '{{jobs}}', columns: [{ key: 'title' }, { key: 'company' }, { key: 'mode' }, { key: 'score' }, { key: 'reason' }], linkKey: 'url', min: 0 }],
      } }],
    } });
    const started = await tool('ui_test_draft', { pendingId: proposed.data.pendingId, variables: {} });
    const runId = started.data.run.runId;
    await until(async () => (await runStatus(runId)) === 'waiting_user', 60_000, 'the run to ask');
    await panel.bringToFront();
    await panelChat();
    const card = panel.locator('.ask-card').last();
    await until(async () => (await card.count()) > 0 && (await card.innerText()).includes('Chọn job muốn nộp'), 15_000, 'the ask card');
    const rows = card.locator('label.ask-item');
    assert.equal(await rows.count(), 7);
    // Each row holds its title, its short line and its reason, and no row runs into the next.
    for (let i = 0; i < 7; i++) {
      const row = rows.nth(i);
      await row.scrollIntoViewIfNeeded();
      const [r, box, open] = await Promise.all([row.boundingBox(), row.locator('input').boundingBox(), row.getByRole('button', { name: 'Open' }).boundingBox()]);
      const title = await row.locator('.row-title').boundingBox();
      const parts = await row.evaluate((el) => [...el.querySelectorAll('.row-main > *')].map((x) => { const b = x.getBoundingClientRect(); return { top: b.top, bottom: b.bottom }; }));
      assert.ok(parts.at(-1).bottom <= r.y + r.height + 1, `row ${i + 1}: its text stays inside it`);
      for (let k = 1; k < parts.length; k++) assert.ok(parts[k].top >= parts[k - 1].bottom - 1, `row ${i + 1}: its lines do not overlap`);
      assert.ok(box.y >= r.y && box.y < title.y + title.height, `row ${i + 1}: the tick box is at the row's top`);
      assert.ok(open.y >= r.y && open.y < title.y + title.height, `row ${i + 1}: Open is at the row's top`);
      if (i > 0) {
        const gap = await row.evaluate((el) => el.getBoundingClientRect().top - el.previousElementSibling.getBoundingClientRect().bottom);
        assert.ok(gap >= -1, `row ${i + 1} starts below row ${i} (${gap}px)`);
      }
    }
    const first = rows.nth(0);
    assert.match(await first.locator('.row-sub').first().innerText(), /^Company 1 · Remote · 88$/);
    // The reason: clamped to about 3 lines, Show more opens it in place and Show less closes it.
    await first.scrollIntoViewIfNeeded();
    const clamp = first.locator('.clamp');
    const closed = await clamp.evaluate((el) => el.clientHeight);
    const lineH = await clamp.evaluate((el) => parseFloat(getComputedStyle(el).lineHeight) || 18);
    assert.ok(closed <= lineH * 3 + 2, `the reason shows at most 3 lines (${closed}px)`);
    await first.getByRole('button', { name: 'Show more' }).click();
    assert.ok((await clamp.evaluate((el) => el.clientHeight)) > closed, 'Show more opens the reason');
    assert.equal(await first.locator('input').isChecked(), false, 'Show more does not tick the row');
    await shot(panel, 'panel-ask-long-reasons-en-light');
    await first.getByRole('button', { name: 'Show less' }).click();
    assert.equal(await clamp.evaluate((el) => el.clientHeight), closed);
    await tool('ui_answer_ask', { runId, stop: true });
  });

  it('Ask you from Claude: a run woken asks the user with resume_run, and their answer comes back as the next wake', async () => {
    const proposed = await tool('propose_workflow', { workflow: {
      id: 'e2e-views-judge', name: 'Judge the clip', pageUrl: `${site.url}/media`, description: 'Asks Claude, who asks the user',
      steps: [
        { id: 'judge', stepType: 'agent', stepName: 'Is it the clip?', action: { instruction: 'Is this the clip to keep?', answer: { keep: { type: 'boolean' } } }, nextStepId: 'read' },
        { id: 'read', stepType: 'extractData', stepName: 'Read the links', action: { jsCode: "() => [{ keep: {{keep}} }]" }, nextStepId: null },
      ],
    } });
    const started = await tool('ui_test_draft', { pendingId: proposed.data.pendingId, variables: {} });
    const runId = started.data.run.runId;
    const wake = await tool('wait_for_user', { minutes: 0.5 });
    assert.match(wake.text, new RegExp(`^A run woke you: run ${runId}`));
    const asked = await tool('resume_run', { runId, ask: { title: 'Keep this clip?', fields: [{ type: 'confirm', name: 'ok', label: 'Yes, keep it', screenshot: true }] } });
    assert.equal(asked.isError, false, asked.text);
    await until(async () => (await runStatus(runId)) === 'waiting_user', 30_000, 'the run to ask the user');
    await panel.bringToFront();
    await panelChat();
    const card = panel.locator('.ask-card').last();
    await until(async () => (await card.count()) > 0 && (await card.innerText()).includes('Keep this clip?'), 15_000, 'Claude\'s question in the panel');
    assert.match(await card.innerText(), /Claude asks you/);
    await until(async () => (await card.locator('.shot img').count()) > 0, 10_000, 'the page as it is now');
    await shot(panel, 'panel-ask-from-claude-en-light');
    await card.getByRole('checkbox', { name: 'Yes, keep it' }).check();
    await card.getByRole('button', { name: 'Send' }).click();
    const back = await tool('wait_for_user', { minutes: 0.5 });
    assert.match(back.text, /You asked the user "Keep this clip\?" and they answered/);
    assert.match(back.text, /"ok":true/);
    await tool('wait_for_user', { minutes: 0.001 });
    const done = await tool('resume_run', { runId, then: 'next', answer: { keep: true } });
    assert.equal(done.isError, false, done.text);
    await until(async () => (await runStatus(runId)) === 'success', 60_000, 'the run to finish');
    assert.deepEqual((await tool('show_run_data', { runId })).data.rows, [{ keep: true }]);
  });

  it('the composer stays under every screen; an answer typed while an ask waits reaches Claude; Stop ends the run and stops Claude', async () => {
    const proposed = await tool('propose_workflow', { workflow: {
      id: 'e2e-views-type', name: 'Type the answer', pageUrl: `${site.url}/media`, description: 'Asks which jobs, then keeps them',
      environmentVariableSchema: { type: 'object', properties: { jobs: { type: 'array', default: JOBS } } },
      steps: [
        { id: 'pick', stepType: 'ask', stepName: 'Choose jobs', nextStepId: 'out', action: { title: 'Chọn việc để nộp', fields: [{ type: 'checklist', name: 'chosen', label: 'Jobs', items: '{{jobs}}', columns: [{ key: 'title' }, { key: 'company' }, { key: 'score' }], min: 1 }] } },
        { id: 'out', stepType: 'extractData', stepName: 'Keep the chosen', action: { jsCode: '() => {{chosen}}.map((j) => ({ title: j.title }))' }, nextStepId: null },
      ],
    } });
    assert.equal(proposed.isError, false, proposed.text);
    const dock = panel.locator('.composer-dock');

    // A run asks the user; Claude listens.
    const started = await tool('ui_test_draft', { pendingId: proposed.data.pendingId, variables: {} });
    assert.equal(started.data.view, 'run', started.text);
    const runId = started.data.run.runId;
    await until(async () => (await runStatus(runId)) === 'waiting_user', 60_000, 'the run to ask');
    let waiting = tool('wait_for_user', { minutes: 1 });
    await panel.bringToFront();
    // The panel speaks English again (the screenshots before switched it to Vietnamese).
    await tool('ui_set_language', { lang: 'en' });
    await panel.reload();
    await until(async () => (await panel.locator('.w.chat .composer-wrap').count()) > 0, 15_000, 'the chat after reload');
    // The user writes in the chat; the message carries what the run asks.
    const chatBox = panel.locator('.w.chat .composer-wrap');
    await until(async () => /waits for your answer/.test(await chatBox.innerText()), 10_000, 'the busy line in the chat');
    await chatBox.locator('.ced').click();
    await panel.keyboard.type('show me the run');
    await chatBox.getByRole('button', { name: 'Send', exact: true }).click();
    const first = await waiting;
    assert.match(first.text, /show me the run/);
    assert.match(first.text, new RegExp(`Run ${runId} waits for the user's answer to "Chọn việc để nộp"`));
    // Claude shows the run in the panel; the user opens it full size: a screen over the chat.
    await tool('show_run', { runId });
    waiting = tool('wait_for_user', { minutes: 1, reply: 'Here is the run.' });
    const openView = panel.locator('.view-card').last().getByRole('button', { name: 'Open' });
    await until(async () => (await openView.count()) > 0, 15_000, 'the run card in the chat');
    await openView.click();
    await until(async () => (await dock.count()) === 1 && (await panel.locator('.ask-card').count()) > 0, 10_000, 'the run screen with the composer');
    // The run screen over the chat keeps the composer at the bottom of the panel, in sight.
    await until(async () => /waits for your answer/.test(await dock.innerText()), 10_000, 'the busy line');
    const box = await dock.locator('.ced').boundingBox();
    assert.ok(box && box.y + box.height <= 760, `the composer in sight (${JSON.stringify(box)})`);
    // Nothing typed: the button is Stop; typed: Send.
    assert.equal(await dock.getByRole('button', { name: 'Stop', exact: true }).count(), 1, 'Stop while the run goes');
    assert.equal(await dock.getByRole('button', { name: 'Send', exact: true }).count(), 0);
    await shot(panel, 'panel-dock-ask-en-light');
    await dock.locator('.ced').click();
    await panel.keyboard.type('apply to job 1 and 3');
    await until(async () => (await dock.getByRole('button', { name: 'Send', exact: true }).count()) === 1, 5_000, 'Send once typed');
    await dock.getByRole('button', { name: 'Send', exact: true }).click();
    // Claude gets the message with what the run asks, and answers the ask for the user with exactly their choice.
    const msg = await waiting;
    assert.match(msg.text, /apply to job 1 and 3/);
    assert.match(msg.text, new RegExp(`Run ${runId} waits for the user's answer to "Chọn việc để nộp"`));
    assert.match(msg.text, /items 1\. Senior Node\.js Engineer · Acme · 86; 2\. Full Stack \(TypeScript\) · Beta · 78; 3\. Backend Lead · Gamma · 71/);
    assert.match(msg.text, /answer_ask/);
    // After Send the panel shows the chat, where Claude's answer comes.
    await until(async () => (await dock.count()) === 0 && (await panel.locator('.w.chat').isVisible()), 5_000, 'back to the chat');
    const answered = await tool('answer_ask', { runId, answer: { chosen: [0, 2] } });
    assert.equal(answered.isError, false, answered.text);
    await until(async () => (await runStatus(runId)) === 'success', 60_000, 'the run to finish');
    assert.deepEqual((await tool('show_run_data', { runId })).data.rows, [{ title: 'Senior Node.js Engineer' }, { title: 'Backend Lead' }]);

    // Claude is working on the message (no wait_for_user yet): the chat's button is Stop too.
    await until(async () => /Claude is working/.test(await chatBox.innerText()), 10_000, 'Claude working');
    assert.equal(await chatBox.getByRole('button', { name: 'Stop', exact: true }).count(), 1);
    // A second run asks; Stop under the account screen ends it and tells Claude to stop.
    const again = await tool('ui_test_draft', { pendingId: proposed.data.pendingId, variables: {} });
    assert.equal(again.data.view, 'run', again.text);
    const run2 = again.data.run.runId;
    await until(async () => (await runStatus(run2)) === 'waiting_user', 60_000, 'the second run to ask');
    await panel.locator('.w.chat .hd').getByRole('button', { name: 'Account' }).click();
    await until(async () => (await dock.count()) === 1 && /Stop ends the run/.test(await dock.innerText()), 10_000, 'what Stop does');
    await dock.getByRole('button', { name: 'Stop', exact: true }).click();
    await until(async () => (await runStatus(run2)) === 'stopped', 15_000, 'the run stopped');
    // Claude's page actions are refused until it listens again, and its next wait_for_user says Stop.
    const refused = await tool('page_take_snapshot', {});
    assert.equal(refused.isError, true);
    assert.match(refused.text, /pressed Stop/);
    const stop = await tool('wait_for_user', { minutes: 0.2 });
    assert.match(stop.text, new RegExp(`pressed Stop in the Browser Workflow side panel \\(run ${run2} is stopped\\)`));
    await until(async () => !/Stop ends the run/.test(await panelText()), 10_000, 'nothing going');
    await shot(panel, 'panel-dock-stopped-en-light');
    // Listening again: page actions are Claude's again.
    await tool('wait_for_user', { minutes: 0.001 });
    assert.doesNotMatch((await tool('page_take_snapshot', {})).text, /pressed Stop/);
  });
});

// ---------- the side panel's Claude chat (Use with Claude), from a fake runtime ----------
// dist/panel/ mounted in a plain page whose `chrome.runtime` answers like the service worker will (Package C):
// mockup states 1–8 (strip: none / opening / listening; chat: listening / working / stopped / @ picker / chips),
// in en and vi, light and dark. With BW2_CHAT_SHOTS=<folder> (or BW2_SCREENSHOTS) it saves their screenshots.
// Also: an extension that answers no chat.* message → the strip stays "not connected", and Send goes as a
// `user.action` (kind chat).
const CHAT_SHOTS = process.env.BW2_CHAT_SHOTS || SHOTS;
const PANEL_PAGE = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="/panel.css"><style>
  :root { color-scheme: light dark; } body { background: light-dark(#ffffff, #1e1f22); }
</style></head><body><div id="root"></div><script type="module">
  window.__sent = []; window.__opened = []; window.__tabs = []; window.__storage = {};
  const listeners = new Set();
  // A claude:// link is recorded, not followed (there is no Claude app here).
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a');
    if (a && a.href.startsWith('claude:')) { e.preventDefault(); window.__opened.push(a.href); }
  }, true);
  const answer = (m) => {
    const c = window.__cfg;
    window.__sent.push(m);
    switch (m.bw) {
      case 'tools.call':
        if (m.name === 'list_workflows') return { ok: true, result: { text: '', payload: { view: 'library', workflows: c.workflows, lang: c.lang } } };
        if (m.name === 'ui_proposal') return { ok: true, result: { text: '', payload: { proposals: [] } } };
        return { ok: true, result: { text: '', payload: { view: 'error', message: 'not in this test' } } };
      case 'user.action': return { delivered: !!c.delivered };
      default:
        if (!c.chat) return undefined; // an extension without the chat
        if (m.bw === 'chat.state') return { state: c.state, ...(typeof c.attach === 'boolean' ? { attachments: c.attach } : {}), ...('run' in c ? { run: c.run } : {}) };
        if (m.bw === 'chat.stop') { const run = c.run; c.run = null; c.state = c.state === 'working' ? 'listening' : c.state; return { ok: true, ...(run ? { run: run.runId } : {}), claude: true }; }
        if (m.bw === 'chat.log') return { entries: c.entries };
        if (m.bw === 'chat.mentions') {
          const q = (m.query || '').toLowerCase();
          const f = (l) => l.filter((x) => (x.name + ' ' + (x.url || '')).toLowerCase().includes(q));
          return { workflows: f(c.mentions.workflows), runs: f(c.mentions.runs), tabs: f(c.mentions.tabs) };
        }
        if (m.bw === 'chat.send') return { delivered: true, ...(m.attachments && c.attach === false ? { filesSent: false } : {}) };
        if (m.bw === 'chat.attach') return c.attachError ? { ok: false, error: c.attachError } : { ok: true };
        if (m.bw === 'chat.view') {
          c.entries = [...c.entries, { at: new Date().toISOString(), from: 'event', text: '', view: { tool: m.tool, args: m.args, payload: m.payload } }];
          return { ok: true };
        }
        return undefined;
    }
  };
  window.chrome = {
    runtime: {
      sendMessage: async (m) => answer(JSON.parse(JSON.stringify(m))),
      onMessage: { addListener: (f) => listeners.add(f), removeListener: (f) => listeners.delete(f) },
      // The extension's isolated page for pages Claude made: a stand-in served here (none with noFrame).
      getURL: (p) => (window.__cfg && window.__cfg.noFrame ? undefined : '/' + p),
    },
    tabs: { create: async (o) => { window.__tabs.push(o.url); } },
    storage: { session: { set: async (o) => { Object.assign(window.__storage, o); } } },
  };
  window.__emit = (name, data) => listeners.forEach((f) => f({ bw: 'event', name, data }));
  window.__update = (patch) => { Object.assign(window.__cfg, patch); window.__emit('chat.update', { state: window.__cfg.state, entries: window.__cfg.entries, ...('run' in window.__cfg ? { run: window.__cfg.run } : {}) }); };
  window.start = async (cfg) => {
    window.__cfg = cfg;
    // An older panel kept the user's choice of the Claude chat: it no longer counts (Claude Code always).
    localStorage.setItem('bw.startWith', 'chat');
    const { mountPanel } = await import('/panel.js');
    mountPanel(document.getElementById('root'));
  };
</script></body></html>`;

/**
 * A stand-in for the extension's sandbox/frame.html (Package B): says it is ready, draws the page it is sent in a
 * nested frame, and answers its height.
 */
const FRAME_PAGE = `<!doctype html><html><body style="margin:0"><script>
  addEventListener('message', (e) => {
    const d = e.data;
    if (!d || d.bw !== 'html') return;
    const f = document.createElement('iframe');
    f.style.cssText = 'border:0;width:100%;display:block';
    f.srcdoc = d.html;
    document.body.replaceChildren(f);
    f.onload = () => { const h = f.contentDocument.documentElement.scrollHeight; f.style.height = h + 'px'; parent.postMessage({ bw: 'frame', id: d.id, height: h }, '*'); };
  });
  parent.postMessage({ bw: 'frame', id: null, ready: true }, '*');
</script></body></html>`;

const ago = (min) => new Date(Date.now() - min * 60_000).toISOString();
const CHAT_TEXT = {
  en: {
    wf: [['VnExpress Xe: times', 'vnexpress.net'], ['Chotot: iPhone search', 'chotot.com'], ['TradingView DXY', 'tradingview.com']],
    ask1: 'Make a workflow that gets the times on vnexpress Xe',
    ans1: 'Done. It opens vnexpress.net/oto-xe and collects each article\'s title, link and time.\nCheck it and save it.',
    saved: '“VnExpress Xe: times” finished · 30 items', savedWf: 'You saved “VnExpress Xe: times”',
    ask2: 'Great. Run it every morning at 7',
    ans2: 'Workflows can\'t start on a schedule yet. You can run it from Home with one click.',
    run1: 'Run the vnexpress one again and tell me the newest title', run2: 'and save them as CSV',
    ready: 'Ready. What should I do?',
    fix: 'Step 3 waited for the "Xe" menu, but the site renamed it. I changed the step to open vnexpress.net/oto-xe directly. Check the change.',
    runLabel: 'VnExpress Xe: times · yesterday 7:58', also: 'Also make one for',
    // What each state shows (mockup 1–8).
    s1: 'Claude isn’t listening to this panel.', s2: 'Waiting for Claude…', listening: 'Listening', working: 'Claude is working…',
    queued: 'Waits until Claude is done with the first one', stopped: 'Claude stopped listening.', review: 'Review', use: 'Start with Claude',
    withCode: 'Opens Claude Code', toChat: 'switch to the Claude chat',
    hello: 'Hi. You have 3 workflows. The last run: VnExpress Xe: times (Done).', list: 'List workflows', runLast: 'Run VnExpress Xe: times', lastRun: 'See the last run', newWf: 'New workflow',
    chat: 'Chat', account: 'Account', send: 'Send', stop: 'Stop', mention: 'Mention', runs: 'Runs', tabs: 'Open tabs', nothing: 'Nothing opened?',
  },
  vi: {
    wf: [['VnExpress Xe: giờ đăng', 'vnexpress.net'], ['Chotot: tìm iPhone', 'chotot.com'], ['TradingView DXY', 'tradingview.com']],
    ask1: 'Tạo workflow lấy giờ đăng bài ở mục Xe của vnexpress',
    ans1: 'Xong. Workflow mở vnexpress.net/oto-xe và lấy tiêu đề, liên kết, giờ đăng của từng bài.\nBạn xem rồi lưu nhé.',
    saved: '“VnExpress Xe: giờ đăng” đã chạy xong · 30 mục', savedWf: 'Bạn đã lưu “VnExpress Xe: giờ đăng”',
    ask2: 'Tốt. Chạy mỗi sáng lúc 7 giờ nhé',
    ans2: 'Workflow chưa chạy theo lịch được. Bạn có thể chạy từ Trang chính bằng một cú bấm.',
    run1: 'Chạy lại workflow vnexpress và cho tôi tiêu đề mới nhất', run2: 'và lưu thành CSV',
    ready: 'Sẵn sàng. Tôi nên làm gì?',
    fix: 'Bước 3 chờ menu "Xe", nhưng trang đã đổi tên. Tôi đã sửa bước để mở thẳng vnexpress.net/oto-xe. Bạn xem thay đổi nhé.',
    runLabel: 'VnExpress Xe: giờ đăng · hôm qua 7:58', also: 'Làm thêm một cái cho',
    s1: 'Claude chưa nghe panel này.', s2: 'Đang chờ Claude…', listening: 'Đang nghe', working: 'Claude đang làm…',
    queued: 'Sẽ đến Claude khi nó làm xong tin nhắn trước', stopped: 'Claude đã ngừng nghe.', review: 'Xem', use: 'Bắt đầu với Claude',
    withCode: 'Mở bằng Claude Code', toChat: 'đổi sang chat Claude',
    hello: 'Chào bạn. Bạn có 3 workflow. Lần chạy gần nhất: VnExpress Xe: giờ đăng (Xong).', list: 'Liệt kê workflow', runLast: 'Chạy VnExpress Xe: giờ đăng', lastRun: 'Xem lần chạy cuối', newWf: 'Tạo workflow mới',
    chat: 'Khung chat', account: 'Tài khoản', send: 'Gửi', stop: 'Dừng', mention: 'Nhắc đến', runs: 'Lần chạy', tabs: 'Tab đang mở', nothing: 'Không thấy gì mở ra?',
  },
};
const PROMPTS = {
  en: 'Use Browser Workflow with me from its side panel in Chrome. Call wait_for_user to listen for my messages there. Do what each message asks, put your short answer to me in reply on your next wait_for_user call, and keep listening until I say stop.',
  vi: 'Hãy dùng Browser Workflow cùng tôi từ bảng bên của nó trong Chrome. Gọi wait_for_user để nghe tin nhắn của tôi ở đó. Làm theo từng tin nhắn, đưa câu trả lời ngắn cho tôi vào reply ở lần gọi wait_for_user tiếp theo, và tiếp tục nghe cho đến khi tôi bảo dừng.',
};

function chatCfg(lang, extra = {}) {
  const x = CHAT_TEXT[lang];
  const workflows = x.wf.map(([name, host], i) => ({
    id: `wf-${i}`, name, host, description: '', version: 1, stepCount: 4 - i, example: i > 0,
    ...(i < 2 ? { lastRun: { runId: `run-${i}`, status: 'success', at: ago(30 + i * 600) } } : {}),
  }));
  const wfM = workflows.map((w) => ({ type: 'workflow', id: w.id, name: w.name }));
  return {
    chat: true, lang, state: 'none', entries: [], workflows, delivered: true,
    mentions: {
      workflows: wfM,
      runs: [
        { type: 'run', id: 'run-0', name: `${x.wf[0][0]} · 8:02`, status: 'success', workflowId: 'wf-0' },
        { type: 'run', id: 'run-9', name: x.runLabel, status: 'failure', workflowId: 'wf-0' },
        { type: 'run', id: 'run-1', name: `${x.wf[1][0]} · 7:30`, status: 'success', workflowId: 'wf-1' },
      ],
      tabs: [
        { type: 'tab', name: 'Xe - VnExpress', url: 'https://vnexpress.net/oto-xe' },
        { type: 'tab', name: 'Chotot - Xe máy', url: 'https://xe.chotot.com/mua-ban-xe-may' },
      ],
    },
    ...extra,
  };
}

describe('the side panel\'s Claude chat from a fake runtime (mockup states 1–8)', { timeout: 5 * 60_000 }, () => {
  let browser, server, page;
  const shotChat = async (name) => {
    if (!CHAT_SHOTS) return;
    mkdirSync(CHAT_SHOTS, { recursive: true });
    await new Promise((r) => setTimeout(r, 250));
    await page.screenshot({ path: join(CHAT_SHOTS, `${name}.png`) });
    log(`screenshot ${name}.png`);
  };
  const text = () => page.locator('body').innerText();
  const sees = (s, what = s) => until(async () => (await text()).includes(s), 5_000, `"${what}"`);
  const start = async (cfg, theme = 'light') => {
    await page.emulateMedia({ colorScheme: theme });
    await page.goto(`${server.url}/`);
    await page.evaluate((c) => window.start(c), cfg);
    await until(async () => (await page.locator('.greet .sugg button').count()) > 0, 10_000, 'the chat and its greeting');
  };
  const sent = (bw) => page.evaluate((b) => window.__sent.filter((m) => m.bw === b), bw);

  before(async () => {
    const files = { '/panel.js': ['dist/panel/panel.js', 'text/javascript'], '/panel.css': ['dist/panel/panel.css', 'text/css'], '/widget.html': ['dist/widget.html', 'text/html'] };
    const pages = { '/sandbox/frame.html': FRAME_PAGE, '/chat': CHAT_PAGE };
    const http = createServer((req, res) => {
      const f = files[req.url];
      res.writeHead(200, { 'content-type': f ? `${f[1]}; charset=utf-8` : 'text/html; charset=utf-8' });
      res.end(f ? readFileSync(join(ROOT, f[0])) : pages[req.url] ?? PANEL_PAGE);
    });
    await new Promise((r) => http.listen(0, '127.0.0.1', r));
    server = { url: `http://127.0.0.1:${http.address().port}`, close: () => new Promise((r) => http.close(r)) };
    browser = await chromium.launch({ headless: true, ...(CHROME ? { executablePath: CHROME } : {}) });
    page = await browser.newPage({ viewport: { width: 360, height: 640 } });
    page.on('pageerror', (e) => log(`page error: ${e.message}`));
  });

  after(async () => {
    await browser?.close().catch(() => {});
    await server?.close();
  });

  for (const lang of ['en', 'vi']) {
    for (const theme of ['light', 'dark']) {
      it(`states 1–8 in ${lang}, ${theme}`, async () => {
        const x = CHAT_TEXT[lang];
        const tag = `${lang}-${theme}`;
        const btn = (name) => page.getByRole('button', { name, exact: true });

        // 1 · The panel opens into the chat: the greeting (workflows, the last run, suggestions), and with no Claude
        // listening one button, Start with Claude (Claude Code: the Claude chat cannot reach this computer's tools),
        // instead of the composer.
        await start(chatCfg(lang), theme);
        await sees(x.s1);
        assert.equal(await page.locator('.hd .title').innerText(), 'Browser Workflow');
        assert.ok((await page.locator('.greet > div').first().innerText()).startsWith(x.hello), 'the greeting');
        assert.deepEqual(await page.locator('.greet .sugg button').allInnerTexts(), [x.list, x.runLast, x.lastRun]);
        assert.equal(await page.locator('.ced').count(), 0, 'no composer while no Claude listens');
        await sees(x.withCode);
        assert.equal(await btn(x.toChat).count(), 0, 'no switch to the Claude chat');
        assert.equal(await page.locator('.panel-top').count(), 0, 'no Home, no tabs');
        await shotChat(`chat-1-home-none-${tag}`);

        // 2 · Start opens Claude Code with the prompt in the panel's language, then the steps while Claude opens.
        await btn(x.use).click();
        assert.deepEqual(await page.evaluate(() => window.__opened), [`claude://code/new?q=${encodeURIComponent(PROMPTS[lang])}`]);
        await sees(x.s2);
        if (tag === 'en-light') {
          // After 10 s with no Claude: how to do it by hand.
          await until(async () => (await text()).includes(x.nothing), 15_000, 'the "Nothing opened?" line');
        }
        await shotChat(`chat-2-home-opening-${tag}`);

        // 3 · Claude listens (the service worker's chat.update): the pill says so, the composer is there.
        const log1 = [
          { at: ago(6), from: 'you', text: x.ask1 },
          { at: ago(5), from: 'claude', text: x.ans1 },
          { at: ago(5), from: 'event', text: x.wf[0][0], card: { kind: 'proposal', pendingId: 'p-1', name: x.wf[0][0], state: 'pending' } },
          // Cards are worded by the panel from their fields; `text` is the extension's English fallback.
          { at: ago(4.5), from: 'event', text: 'Saved', card: { kind: 'proposal', pendingId: 'p-0', name: x.wf[0][0], state: 'saved' } },
          { at: ago(4), from: 'event', text: 'Run finished', card: { kind: 'run', runId: 'run-0', name: x.wf[0][0], status: 'success', items: 30 } },
          { at: ago(2), from: 'you', text: x.ask2 },
          { at: ago(1), from: 'claude', text: x.ans2 },
        ];
        await page.evaluate((e) => window.__update({ state: 'listening', entries: e }), log1);
        await sees(x.listening);
        assert.ok(!(await text()).includes(x.s2), 'the waiting steps are gone');
        assert.equal(await page.locator('.ced').getAttribute('contenteditable'), 'true');
        assert.deepEqual(await page.locator('.greet .sugg button').allInnerTexts(), [x.list, x.runLast, x.lastRun, x.newWf]);
        await shotChat(`chat-3-home-listening-${tag}`);

        // 4 · The log: you right, Claude left (newlines kept), a proposal card with Review, an event line.
        assert.equal(await page.locator('.msg.me').count(), 2);
        assert.equal(await page.locator('.msg.claude').first().innerText(), x.ans1);
        assert.equal(await page.locator('.card-mini').getByRole('button', { name: x.review }).count(), 1);
        await sees(x.saved);
        await sees(x.savedWf);
        assert.ok(!(await text()).includes('Run finished'), 'the fallback text is not shown for a known card');
        await shotChat(`chat-4-chat-listening-${tag}`);
        // A run card opens the run on top of the chat; Chat comes back. Account opens on top too.
        await page.getByRole('button', { name: x.saved }).click();
        await until(async () => (await sent('tools.call')).some((m) => m.name === 'show_run' && m.args.runId === 'run-0'), 5_000, 'show_run from the run card');
        await btn(x.chat).click();
        await sees(x.listening);
        await page.locator('.hd').getByRole('button', { name: x.account }).click();
        await until(async () => (await sent('tools.call')).some((m) => m.name === 'show_account'), 5_000, 'show_account from the header');
        await btn(x.chat).click();
        await sees(x.listening);

        // 5 · Working: the indicator under the message Claude works on; a later one waits.
        await page.evaluate((e) => window.__update({ state: 'working', entries: e }), [
          { at: ago(0.25), from: 'you', text: x.run1 },
          { at: ago(0.1), from: 'you', text: x.run2 },
        ]);
        await sees(x.working);
        await sees(x.queued);
        assert.equal(await btn(x.stop).count(), 1, 'Stop while Claude works and nothing is typed');
        await shotChat(`chat-5-chat-working-${tag}`);

        // 6 · Claude stopped: the log stays, Start with Claude takes the composer's place (Claude Code).
        await page.evaluate((e) => window.__update({ state: 'idle', entries: e }), [
          { at: ago(3), from: 'you', text: x.run1 },
          { at: ago(2), from: 'claude', text: 'Done: 30 items, newest "VinFast giảm giá VF 3…".' },
        ]);
        await sees(x.stopped);
        assert.equal(await page.locator('.ced').count(), 0);
        assert.equal(await page.locator('.start').getByRole('button', { name: x.use }).count(), 1);
        await sees(x.withCode);
        await shotChat(`chat-6-chat-stopped-${tag}`);

        // 7 · Typing @ opens the picker (workflows, runs, open tabs), filtered as you type.
        await page.evaluate((e) => window.__update({ state: 'listening', entries: e }), [{ at: ago(0.5), from: 'claude', text: x.ready }]);
        await sees(x.listening);
        const box = page.locator('.ced');
        await box.click();
        await page.keyboard.type(lang === 'vi' ? 'chạy ' : 'run ');
        await page.keyboard.type('@vnex');
        const picker = page.locator('.picker');
        await until(async () => (await picker.count()) && (await picker.locator('.pick').count()) === 4, 5_000, 'the picker with 4 matches');
        const picks = await picker.innerText();
        assert.match(picks, new RegExp(x.runs, 'i'));
        assert.match(picks, new RegExp(x.tabs, 'i'));
        assert.ok(!picks.includes('Chotot'), 'filtered by what was typed');
        assert.ok((await sent('chat.mentions')).some((m) => m.query === 'vnex'));
        await shotChat(`chat-7-chat-picker-${tag}`);

        // 8 · ↓↓ Enter picks the failed run (a chip); Esc closes; the Mention button picks a tab; Send sends both.
        await page.keyboard.press('ArrowDown');
        await page.keyboard.press('ArrowDown');
        await page.keyboard.press('Enter');
        await until(async () => (await box.locator('.mchip').count()) === 1, 5_000, 'the chip');
        assert.equal(await picker.count(), 0);
        await page.keyboard.type(lang === 'vi' ? 'và ' : 'and ');
        await page.getByRole('button', { name: `@ ${x.mention}` }).click();
        await until(async () => (await picker.count()) > 0, 5_000, 'the picker from the Mention button');
        await page.keyboard.type('chotot');
        await until(async () => (await picker.locator('.pick').count()) === 3, 5_000, 'the picker filtered to Chotot');
        await page.keyboard.press('Escape');
        assert.equal(await picker.count(), 0, 'Esc closes the picker');
        // Back to an @: pick the tab with the mouse.
        for (let i = 0; i < '@chotot'.length; i++) await page.keyboard.press('Backspace');
        await page.keyboard.type('@xe');
        await until(async () => (await picker.locator('.pick').count()) > 0, 5_000, 'the picker again');
        await picker.locator('.pick', { hasText: 'Chotot - Xe máy' }).click();
        await until(async () => (await box.locator('.mchip').count()) === 2, 5_000, 'two chips');
        await page.keyboard.down('Shift');
        await page.keyboard.press('Enter');
        await page.keyboard.up('Shift');
        await page.keyboard.type('ok?');
        await page.keyboard.press('Enter');
        await until(async () => (await sent('chat.send')).length === 1, 5_000, 'chat.send');
        const [msg] = await sent('chat.send');
        // Each chip is `＠name` (fullwidth, U+FF20) in the text, and `mentions` follow the text's order.
        assert.equal(msg.text, `${lang === 'vi' ? 'chạy' : 'run'} \uff20${x.runLabel} ${lang === 'vi' ? 'và' : 'and'} \uff20Chotot - Xe máy\nok?`);
        assert.deepEqual(msg.mentions.map((m) => [m.type, m.id ?? m.url]), [['run', 'run-9'], ['tab', 'https://xe.chotot.com/mua-ban-xe-may']]);
        assert.equal(await box.innerText().then((s) => s.trim()), '', 'the composer is empty after Send');
        // The log draws each @name as a chip.
        const run9 = chatCfg(lang).mentions.runs[1];
        const wf0 = chatCfg(lang).mentions.workflows[0];
        const tab = chatCfg(lang).mentions.tabs[1];
        await page.evaluate((e) => window.__update({ state: 'listening', entries: e }), [
          { at: ago(3), from: 'you', text: `Why did \uff20${run9.name} fail? Fix \uff20${wf0.name}`, mentions: [run9, wf0] },
          { at: ago(2), from: 'claude', text: x.fix },
          { at: ago(2), from: 'event', text: x.wf[0][0], card: { kind: 'proposal', pendingId: 'p-2', name: x.wf[0][0], state: 'pending' } },
          { at: ago(1), from: 'you', text: `${x.also} \uff20${tab.name}`, mentions: [tab] },
        ]);
        await until(async () => (await page.locator('.log .mchip').count()) === 3, 5_000, 'three chips in the log');
        assert.equal(await page.locator('.log .msg.me').first().textContent(), `Why did ${run9.name} fail? Fix ${wf0.name}`);
        await shotChat(`chat-8-chat-mentions-${tag}`);
      });
    }
  }

  // ---------- the panel as Claude's surface (Package C): Markdown, pages Claude made, screens Claude showed ----------
  const SURFACE_SHOTS = process.env.BW2_SURFACE_SHOTS || CHAT_SHOTS;
  const shotSurface = async (name, target = page) => {
    if (!SURFACE_SHOTS) return;
    mkdirSync(SURFACE_SHOTS, { recursive: true });
    await new Promise((r) => setTimeout(r, 300));
    await target.screenshot({ path: join(SURFACE_SHOTS, `${name}.png`) });
    log(`screenshot ${name}.png`);
  };
  const SURFACE = {
    en: { h: 'Newest titles', intro: 'Here is what the run found,', items: '30 items', page: 'the page', ask: 'Show me the newest titles as a table and a chart', ask2: 'Show me the workflow', preview: 'Preview', code: 'Code', openTab: 'Open in a tab', copy: 'Copy', copied: 'Copied', open: 'Open', shown: 'Shown in the side panel', showHere: 'Show here', home: 'Home' },
    vi: { h: 'Tiêu đề mới nhất', intro: 'Đây là kết quả lần chạy,', items: '30 mục', page: 'trang này', ask: 'Cho tôi xem tiêu đề mới nhất dạng bảng và biểu đồ', ask2: 'Cho tôi xem workflow', preview: 'Xem trước', code: 'Mã', openTab: 'Mở trong tab mới', copy: 'Sao chép', copied: 'Đã sao chép', open: 'Mở', shown: 'Đã hiện trong bảng bên', showHere: 'Hiện ở đây', home: 'Trang chính' },
  };
  const PAGE_HTML = '<!doctype html><title>Chart</title><div id="made"></div><script>document.getElementById("made").textContent = "Made by a script";</script><div style="height:40px;width:70%;background:#2f5fd0"></div>';
  const answerMd = (lang) => {
    const x = SURFACE[lang];
    return [
      `## ${x.h}`,
      `${x.intro} **${x.items}**:`,
      '- *VinFast* VF 3', '- Xe điện', '',
      '1. one', '2. two', '',
      '> 7:58', '',
      '| # | Title | Time |', '|---|---|---|', '| 1 | VinFast giảm giá VF 3 cho khách mua trong tháng | 7:58 |', '| 2 | Xe điện mới | 7:30 |', '',
      `[${x.page}](https://vnexpress.net/oto-xe) · [bad](javascript:window.__xss=3) · \`get_run_data\``, '',
      '<img src="x" onerror="window.__xss=1"><script>window.__xss=2</script>', '',
      '```ts', 'const items = rows.filter((r) => r.time);', '```', '',
      '```html', PAGE_HTML, '```',
    ].join('\n');
  };
  const surfaceEntries = (lang, workflows) => [
    { at: ago(3), from: 'you', text: SURFACE[lang].ask },
    { at: ago(2), from: 'claude', text: answerMd(lang) },
    { at: ago(1), from: 'you', text: SURFACE[lang].ask2 },
    { at: ago(0.5), from: 'claude', text: '', view: { tool: 'list_workflows', args: {}, payload: { view: 'library', workflows, lang } } },
  ];

  for (const lang of ['en', 'vi']) {
    for (const theme of ['light', 'dark']) {
      it(`Claude's answers in the panel: Markdown, a page Claude made, a screen Claude showed (${lang}, ${theme})`, async () => {
        const x = SURFACE[lang];
        const tag = `${lang}-${theme}`;
        const cfg = chatCfg(lang, { state: 'listening' });
        cfg.entries = surfaceEntries(lang, cfg.workflows);
        await start(cfg, theme);
        const answer = page.locator('.msg.claude').first();
        await until(async () => (await answer.locator('h2').count()) === 1, 5_000, 'the Markdown answer');
        // Markdown: heading, bold, lists, quote, table in its own scroll box, link, inline code; no names over messages.
        assert.equal(await answer.locator('h2').innerText(), x.h);
        assert.equal(await answer.locator('strong').innerText(), x.items);
        assert.equal(await answer.locator('ul > li').count(), 2);
        assert.equal(await answer.locator('ol > li').count(), 2);
        assert.equal(await answer.locator('blockquote').count(), 1);
        assert.equal(await answer.locator('table tr').count(), 3);
        assert.equal(await answer.locator('table').evaluate((t) => getComputedStyle(t).overflowX), 'auto');
        assert.equal(await answer.locator('p code').innerText(), 'get_run_data');
        assert.equal(await page.locator('.who').count(), 0);
        // Nothing of the answer runs: no script, no handler, no javascript: link.
        assert.equal(await page.evaluate(() => window.__xss), undefined);
        assert.equal(await answer.locator('script, [onerror]').count(), 0);
        assert.equal(await answer.locator('a[href^="javascript"]').count(), 0);
        // A link opens in a new tab through the panel.
        await answer.getByRole('link', { name: x.page }).click();
        assert.deepEqual(await page.evaluate(() => window.__tabs), ['https://vnexpress.net/oto-xe']);
        // A code block with Copy.
        const ts = answer.locator('.md-code', { hasText: 'rows.filter' });
        assert.equal(await ts.locator('.md-code-bar').innerText().then((s) => s.trim().split(/\s+/)[0]), 'ts');
        await ts.getByRole('button', { name: x.copy }).click();
        await until(async () => (await ts.getByRole('button', { name: x.copied }).count()) === 1, 3_000, 'Copied');
        // The page Claude made: live in the isolated page (its script ran), Code shows its code, Open in a tab keeps it for the preview page.
        const view = answer.locator('.md-page-view iframe');
        await until(async () => (await view.count()) === 1, 5_000, 'the preview frame');
        const made = page.frameLocator('.md-page-view iframe').frameLocator('iframe').locator('#made');
        await until(async () => (await made.count()) === 1 && (await made.innerText()) === 'Made by a script', 10_000, 'the page\'s script to run');
        await until(async () => (await view.evaluate((f) => f.getBoundingClientRect().height)) > 40, 5_000, 'the frame to take the page\'s height');
        await answer.locator('.md-page').scrollIntoViewIfNeeded();
        await shotSurface(`surface-1-markdown-${tag}`);
        await answer.getByRole('button', { name: x.code, exact: true }).click();
        assert.ok(await answer.locator('.md-page .md-code pre').innerText().then((s) => s.includes('Made by a script')));
        assert.ok(!(await answer.locator('.md-page-view').isVisible()));
        await shotSurface(`surface-2-html-code-${tag}`);
        await answer.getByRole('button', { name: x.preview, exact: true }).click();
        await answer.getByRole('button', { name: x.openTab }).click();
        await until(async () => (await page.evaluate(() => window.__tabs.length)) === 2, 3_000, 'the preview tab');
        const [tabs, storage] = await page.evaluate(() => [window.__tabs, window.__storage]);
        const id = /^\/preview\/preview\.html#(.+)$/.exec(tabs[1])?.[1];
        assert.ok(id, tabs[1]);
        assert.deepEqual(storage[`bw.preview.${id}`], { html: PAGE_HTML, title: 'Chart' });
        // The screen Claude showed: the same view in a card, with no tool call; Open shows it full size, Back returns.
        const card = page.locator('.view-card');
        await until(async () => (await card.locator('.row-wrap').count()) === 3, 5_000, 'the workflows in the card');
        await card.scrollIntoViewIfNeeded();
        await shotSurface(`surface-3-view-card-${tag}`);
        await card.getByRole('button', { name: x.open, exact: true }).click();
        await until(async () => !(await page.locator('.w.chat').isVisible()), 5_000, 'the full view');
        assert.ok((await page.locator('.row-wrap:visible').count()) >= 3);
      });
    }
  }

  it('without the isolated page (the Claude chat widget): a page Claude made is code, with Copy', async () => {
    const cfg = chatCfg('en', { state: 'listening', noFrame: true });
    cfg.entries = surfaceEntries('en', cfg.workflows);
    await start(cfg);
    const answer = page.locator('.msg.claude').first();
    await until(async () => (await answer.locator('.md-code').count()) === 2, 5_000, 'two code blocks');
    assert.equal(await answer.locator('iframe').count(), 0);
    assert.equal(await answer.getByRole('button', { name: 'Preview' }).count(), 0);
    const html = answer.locator('.md-code', { hasText: 'Made by a script' });
    assert.equal(await html.getByRole('button', { name: 'Copy' }).count(), 1);
  });

  for (const [lang, theme] of [['en', 'light'], ['en', 'dark'], ['vi', 'light'], ['vi', 'dark']]) {
    it(`the Claude chat: a screen shown in the side panel is one line, Show here draws it (${lang}, ${theme})`, async () => {
      const x = SURFACE[lang];
      const cfg = chatCfg(lang);
      await page.emulateMedia({ colorScheme: theme });
      // The chat app's page (CHAT_PAGE) with the widget; its tool calls answer nothing here.
      await page.goto(`${server.url}/chat`);
      await page.evaluate(([th, lo]) => {
        window.__ctx = { theme: th, locale: lo };
        document.body.className = th;
        window.hostCallTool = async () => ({ content: [{ type: 'text', text: '' }], structuredContent: {}, isError: false });
        document.getElementById('w').src = '/widget.html';
        window.__ready = false;
      }, [theme, lang === 'vi' ? 'vi-VN' : 'en-US']);
      await until(() => page.evaluate(() => window.__ready), 10_000, 'the widget handshake');
      const text = 'Answer of list_workflows. Shown to the user in the Browser Workflow side panel\'s chat, where they wrote.';
      await page.evaluate((r) => window.showResult(r), { content: [{ type: 'text', text }], structuredContent: { view: 'library', workflows: cfg.workflows, lang, shownIn: 'panel', modelText: text } });
      const w = page.frameLocator('#w');
      await until(async () => (await w.locator('body').innerText()).includes(x.shown), 10_000, 'the one line');
      assert.equal(await w.locator('.row-wrap').count(), 0, 'the view is not drawn yet');
      await shotSurface(`surface-4-shown-line-${lang}-${theme}`, page.locator('#w'));
      await w.getByRole('button', { name: x.showHere }).click();
      // The library view, drawn here from the same payload (its rows come from the widget's own tool, not answered here).
      await until(async () => (await w.locator('.shown-line').count()) === 0 && (await w.locator('.hd .title').count()) > 0, 5_000, 'the view, drawn here');
      // A result with no shownIn is drawn at once, as before.
      await page.evaluate((r) => window.showResult(r), { content: [{ type: 'text', text: 'x' }], structuredContent: { view: 'error', message: 'A plain result', lang } });
      await until(async () => (await w.locator('body').innerText()).includes('A plain result'), 5_000, 'a plain result');
      assert.equal(await w.locator('.shown-line').count(), 0);
    });
  }

  for (const lang of ['en', 'vi']) {
    it(`files in the composer: ＋ and drop, sent in pieces then with the message; a workflow opens Import; limits (${lang})`, async () => {
      const F = {
        en: { attach: 'Attach files', drop: 'Drop files here', big: 'is larger than 20 MB.', type: 'Claude reads PDF, images, JSON, CSV and text files.', off: 'The Claude listening can’t read files yet', notSent: 'Your message went without its files', ask: 'make a workflow from my CV' },
        vi: { attach: 'Đính kèm file', drop: 'Thả file vào đây', big: 'lớn hơn 20 MB.', type: 'Claude đọc được file PDF, ảnh, JSON, CSV và text.', off: 'Claude đang nghe chưa đọc được file', notSent: 'Tin nhắn đã gửi nhưng không kèm file', ask: 'tạo workflow từ CV của tôi' },
      }[lang];
      const x = CHAT_TEXT[lang];
      await start(chatCfg(lang, { state: 'listening', attach: true }));
      const input = page.locator('.composer input[type="file"]');
      // A PDF of 1.2 MB (three pieces) and a small PNG, through ＋.
      const pdf = Buffer.alloc(1_200_000, 7);
      pdf.write('%PDF-1.4\n', 0);
      const png = Buffer.from('89504e470d0a1a0a0000000d49484452', 'hex');
      await input.setInputFiles([{ name: 'CV_Chau.pdf', mimeType: 'application/pdf', buffer: pdf }, { name: 'shot.png', mimeType: 'image/png', buffer: png }]);
      await until(async () => (await page.locator('.composer-wrap .att').count()) === 2, 5_000, 'two files in the composer');
      await until(async () => !(await page.locator('.composer-wrap .att-sub').allInnerTexts()).some((t) => /Adding|Đang thêm/.test(t)), 5_000, 'the files added');
      assert.deepEqual(await page.locator('.composer-wrap .att-ic').allInnerTexts(), ['PDF', 'PNG']);
      assert.deepEqual(await page.locator('.composer-wrap .att-sub').allInnerTexts(), ['1.1 MB', '16 B']);
      const pieces = await sent('chat.attach');
      const pdfPieces = pieces.filter((m) => m.name === 'CV_Chau.pdf');
      assert.equal(pdfPieces.length, 3, 'pieces of 512 KiB');
      assert.deepEqual(pdfPieces.map((m) => [m.offset, m.last]), [[0, false], [524288, false], [1048576, true]]);
      assert.ok(Buffer.concat(pdfPieces.map((m) => Buffer.from(m.data, 'base64'))).equals(pdf), 'the bytes arrive whole');
      // × takes one off; the message goes with the other.
      await page.getByRole('button', { name: lang === 'vi' ? 'Bỏ shot.png' : 'Remove shot.png' }).click();
      await page.locator('.ced').click();
      await page.keyboard.type(F.ask);
      await page.keyboard.press('Enter');
      await until(async () => (await sent('chat.send')).length === 1, 5_000, 'chat.send');
      const [msg] = await sent('chat.send');
      assert.equal(msg.text, F.ask);
      assert.deepEqual(msg.attachments, [{ id: pdfPieces[0].id, name: 'CV_Chau.pdf', type: 'application/pdf', size: pdf.length }]);
      assert.match(msg.attachments[0].id, /^[A-Za-z0-9]{8,64}$/);
      assert.equal(await page.locator('.composer-wrap .att').count(), 0, 'the composer is empty after Send');
      // The log shows the files of your message.
      await page.evaluate((e) => window.__update({ state: 'listening', entries: e }), [{ at: ago(0.2), from: 'you', text: F.ask, attachments: msg.attachments }]);
      await until(async () => (await page.locator('.msg.me .att').count()) === 1, 5_000, 'the file in the log');
      assert.match(await page.locator('.msg.me .att').innerText(), /CV_Chau\.pdf\s+1\.1 MB/);
      await shotChat(`chat-9-files-${lang}`);

      // Dropped on the panel: the overlay while dragging, the file in the composer after the drop.
      const dt = await page.evaluateHandle(() => {
        const d = new DataTransfer();
        d.items.add(new File(['name,score\na,1\n'], 'jobs.csv', { type: 'text/csv' }));
        return d;
      });
      await page.locator('.w.chat').dispatchEvent('dragenter', { dataTransfer: dt });
      await until(async () => (await page.locator('.drop').count()) === 1, 3_000, 'the drop overlay');
      assert.equal(await page.locator('.drop').innerText(), F.drop);
      await shotChat(`chat-10-drop-${lang}`);
      await page.locator('.w.chat').dispatchEvent('drop', { dataTransfer: dt });
      await until(async () => (await page.locator('.drop').count()) === 0 && (await page.locator('.composer-wrap .att').count()) === 1, 3_000, 'the dropped file');
      assert.match(await page.locator('.composer-wrap .att').innerText(), /jobs\.csv/);
      await page.getByRole('button', { name: lang === 'vi' ? 'Bỏ jobs.csv' : 'Remove jobs.csv' }).click();

      // A workflow file opens Import as a card in the chat, and goes nowhere else.
      const wfJson = JSON.stringify({ name: 'LinkedIn jobs', steps: [{ id: 'a', type: 'navigate', url: 'https://example.com' }] });
      await input.setInputFiles({ name: 'linkedin-jobs.json', mimeType: 'application/json', buffer: Buffer.from(wfJson) });
      await until(async () => (await sent('chat.view')).length === 1, 5_000, 'the Import card');
      const imp = (await sent('tools.call')).find((m) => m.name === 'import_workflow');
      assert.deepEqual(imp.args, { json: wfJson, fileName: 'linkedin-jobs.json' });
      assert.equal((await sent('chat.view'))[0].tool, 'import_workflow');
      assert.ok(!(await sent('chat.attach')).some((m) => m.name === 'linkedin-jobs.json'));
      await until(async () => (await page.locator('.view-card').count()) === 1, 5_000, 'the card in the log');

      // Too large, a kind Claude cannot read: said, and not added.
      await input.setInputFiles({ name: 'big.pdf', mimeType: 'application/pdf', buffer: Buffer.alloc(20 * 1024 * 1024 + 1) });
      await sees(`big.pdf ${F.big}`);
      await input.setInputFiles({ name: 'app.exe', mimeType: 'application/octet-stream', buffer: Buffer.from('MZ') });
      await sees(`app.exe: ${F.type}`);
      assert.equal(await page.locator('.composer-wrap .att').count(), 0);

      // The greeting's List workflows: a card here, kept in the chat's log.
      await page.locator('.greet').getByRole('button', { name: x.list }).click();
      await until(async () => (await sent('chat.view')).some((m) => m.tool === 'list_workflows' && m.payload?.view === 'library'), 5_000, 'the list card');
      await until(async () => (await page.locator('.view-card').count()) === 2, 5_000, 'the list in the log');

      // A Claude that cannot read files: a warning before Send, and a note after it.
      await page.evaluate(() => { window.__cfg.attach = false; });
      await page.evaluate((e) => window.__update({ state: 'listening', entries: e }), []);
      await input.setInputFiles({ name: 'notes.txt', mimeType: 'text/plain', buffer: Buffer.from('hello') });
      await until(async () => (await page.locator('.composer-wrap .att').count()) === 1, 5_000, 'the file');
      // The service worker's chat.update says it too.
      await page.evaluate(() => window.__emit('chat.update', { state: 'listening', attachments: false }));
      await page.locator('.ced').click();
      await page.keyboard.type('x');
      await sees(F.off);
      await page.keyboard.press('Enter');
      await sees(F.notSent);
    });
  }

  it('Gửi / Dừng: Stop while Claude works or a run goes, Send once something is typed; the account screen keeps the composer (vi)', async () => {
    await start(chatCfg('vi', { state: 'working', run: { runId: 'r-1', workflowName: 'Nộp đơn LinkedIn', status: 'waiting_user' } }));
    const box = page.locator('.w.chat .composer-wrap');
    await until(async () => (await box.getByRole('button', { name: 'Dừng', exact: true }).count()) === 1, 5_000, 'Dừng');
    assert.match(await box.innerText(), /“Nộp đơn LinkedIn” đang chờ bạn trả lời: trả lời trên thẻ, hoặc gõ vào đây cho Claude/);
    await shotChat('chat-stop-vi-light');
    await box.locator('.ced').click();
    await page.keyboard.type('nộp job 1 và 3');
    await until(async () => (await box.getByRole('button', { name: 'Gửi', exact: true }).count()) === 1, 5_000, 'Gửi once typed');
    await page.keyboard.press('ControlOrMeta+A');
    await page.keyboard.press('Backspace');
    await until(async () => (await box.getByRole('button', { name: 'Dừng', exact: true }).count()) === 1, 5_000, 'Dừng again');
    // A screen over the chat (the account) keeps the composer, with the same Stop.
    await page.getByRole('button', { name: 'Tài khoản' }).first().click();
    const dock = page.locator('.composer-dock');
    await until(async () => (await dock.count()) === 1 && (await dock.isVisible()), 5_000, 'the composer under the account screen');
    assert.equal(await dock.getByRole('button', { name: 'Dừng', exact: true }).count(), 1);
    await dock.getByRole('button', { name: 'Dừng', exact: true }).click();
    await until(async () => (await sent('chat.stop')).length === 1, 5_000, 'chat.stop');
    await until(async () => (await dock.innerText()).includes('Đã dừng.'), 5_000, 'Đã dừng.');
    assert.equal(await dock.getByRole('button', { name: 'Gửi', exact: true }).count(), 1, 'Gửi once nothing goes');
  });

  it('an extension without the chat: the composer is open with no status, Send goes as a user.action', async () => {
    await start(chatCfg('en', { chat: false, delivered: false }));
    // Nothing says whether a Claude listens: the composer is open, and no status is claimed.
    await until(async () => (await page.locator('.ced').getAttribute('contenteditable')) === 'true', 5_000, 'the composer');
    assert.equal(await page.locator('.hd .pill').count(), 0);
    await page.locator('.ced').click();
    await page.keyboard.type('hello @TradingView');
    await until(async () => (await page.locator('.picker .pick').count()) === 0 && (await page.locator('.picker').count()) === 1, 5_000, 'the picker, empty');
    await page.keyboard.press('Escape');
    await page.keyboard.press('Enter');
    await until(async () => (await sent('user.action')).length === 1, 5_000, 'the user.action');
    const [{ action }] = await sent('user.action');
    assert.deepEqual(action, { kind: 'chat', text: 'hello @TradingView' });
    await sees('hello @TradingView');
    await sees('Claude didn’t get this');
    await shotChat('chat-fallback-en-light');
  });
});
