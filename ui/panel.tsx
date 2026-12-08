// The side panel: the same views as the chat widget, in the Browser Workflow extension's side panel in Chrome.
// Built into dist/panel/ (an ES module and its CSS); the extension copies that folder (`npm run sync-ui`) and its
// side panel page calls mountPanel().
//   PanelBridge  tools run by the extension itself (chrome.runtime messages to its service worker, `tools.call`),
//                so the panel works with Claude closed. "Ask Claude" goes to every connected Claude as a
//                `user.action` event (wait_for_user answers it); with none connected the panel offers the text
//                to copy into Claude.
//   The chat     the panel opens into its chat with Claude (views/chat.tsx): screens are cards in it, the
//                workflow list among them; `chat.*` messages to the service worker. Other views open on top of
//                it (Back / Chat returns), with a "Waiting for your approval" badge while proposals wait
//                (ui_proposal). An extension that does not answer `chat.*` (older) leaves the chat "not
//                connected", and Send goes as today's `user.action` (kind chat).
//   Files        attached in the composer go to the service worker in pieces (`chat.attach`) before the message
//                (`chat.send` with `attachments`).
import { render } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import './styles.css';
import type { Bridge, CallResult, SendResult } from './bridge.js';
import type { Nav } from './components.js';
import { Icon } from './components.js';
import { useI18n } from './i18n.js';
import type { ViewPayload } from './types.js';
import { pendingOf, Widget } from './widget.js';
import { CHAT_VIEW, ComposerDock, isChat, type AttachmentRef, type ChatRun, type Candidates, type ChatBridge, type ChatEntry, type Mention, type RemoteState } from './views/chat.js';

declare const chrome: any;

/** The messages between the side panel and the service worker (chrome.runtime). */
export type PanelMessage =
  | { bw: 'tools.call'; name: string; args: Record<string, unknown> }
  | { bw: 'user.action'; action: UserAction }
  | { bw: 'chat.state' }
  | { bw: 'chat.stop' }
  | { bw: 'chat.log' }
  | { bw: 'chat.mentions'; query: string }
  | { bw: 'chat.send'; text: string; mentions: Mention[]; attachments?: AttachmentRef[] }
  | { bw: 'chat.attach'; id: string; name: string; type: string; size: number; offset: number; data: string; last: boolean; keep?: boolean }
  | { bw: 'chat.view'; tool: string; args: Record<string, unknown>; payload?: unknown };
/** The service worker → open side panels. */
export interface PanelEvent { bw: 'event'; name: string; data: any }

/** The protocol's `user.action` event (docs/integrations/extension-protocol.md). */
export interface UserAction {
  kind: string;
  text: string;
  workflowId?: string;
  runId?: string;
  pendingId?: string;
  view?: string;
  context?: string;
  silent?: boolean;
  /** `kind: "chat"`: what the user named with `@`. */
  mentions?: Mention[];
}

/** The run going, as the service worker sends it. */
function runOf(r: any): ChatRun | null {
  return r && typeof r === 'object' && typeof r.runId === 'string'
    ? { runId: r.runId, workflowName: String(r.workflowName ?? ''), status: String(r.status ?? '') }
    : null;
}

/** A piece of a file the panel sends to the service worker (bytes; base64 makes it a third larger). */
export const ATTACH_PIECE = 512 * 1024;

function toBase64(bytes: Uint8Array) {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

/** The ids a view is about, so Claude knows what "this" is. */
function idsOf(p?: ViewPayload): Pick<UserAction, 'workflowId' | 'runId' | 'pendingId' | 'view'> {
  if (!p) return {};
  const a: any = p;
  const run = a.run ?? a.step;
  return {
    view: p.view,
    workflowId: a.workflowId ?? a.workflow?.id ?? run?.workflowId,
    runId: a.runId ?? run?.runId,
    pendingId: pendingOf(p),
  };
}

export class PanelBridge implements Bridge, ChatBridge {
  readonly surface = 'panel' as const;
  private current?: ViewPayload;
  /** Whether the chat's Claude reads files (`chat.state`'s `attachments`): undefined until it said. */
  private files?: boolean;
  /** The run going now (`null`: none; `undefined`: the extension did not say). */
  private run: ChatRun | null | undefined;
  /** Context given just before a message goes with it (askClaude sends the two one after the other). */
  private context?: string;
  private contextTimer?: ReturnType<typeof setTimeout>;

  constructor(private runtime = chrome.runtime, private tabs = chrome.tabs, private storage = chrome.storage) {}

  async call<T = ViewPayload>(name: string, args: Record<string, unknown> = {}): Promise<CallResult<T>> {
    const r = await this.runtime.sendMessage({ bw: 'tools.call', name, args } satisfies PanelMessage);
    if (!r?.ok) throw new Error(r?.error ?? 'Browser Workflow did not answer.');
    return { payload: (r.result?.payload ?? {}) as T, text: r.result?.text ?? '', isError: !!r.result?.isError };
  }

  async sendMessage(text: string): Promise<SendResult> {
    const context = this.context;
    this.context = undefined;
    clearTimeout(this.contextTimer);
    const action: UserAction = { kind: 'ask_claude', text, ...idsOf(this.current), ...(context ? { context } : {}) };
    const r = await this.runtime.sendMessage({ bw: 'user.action', action } satisfies PanelMessage).catch(() => undefined);
    return { delivered: !!r?.delivered, text };
  }

  async updateContext(text: string) {
    // Kept for the message that usually follows at once; sent on its own (silent) when none comes.
    this.context = text;
    const ids = idsOf(this.current);
    clearTimeout(this.contextTimer);
    this.contextTimer = setTimeout(() => {
      if (this.context === undefined) return;
      const action: UserAction = { kind: 'context', text: this.context, silent: true, ...ids };
      this.context = undefined;
      void this.runtime.sendMessage({ bw: 'user.action', action } satisfies PanelMessage).catch(() => {});
    }, 50);
  }

  async openLink(url: string) {
    await this.tabs.create({ url });
  }

  async download(fileName: string, mimeType: string, text: string) {
    const url = URL.createObjectURL(new Blob([text], { type: mimeType }));
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
  }

  /** The extension's isolated page (sandbox/frame.html) that draws a page Claude made, in an iframe. */
  frameUrl() {
    return this.runtime.getURL('sandbox/frame.html');
  }

  /** A page Claude made, in a tab: kept in storage.session for the extension's preview page, which shows it full size. */
  async openPreview(html: string, title?: string) {
    const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
    await this.storage.session.set({ [`bw.preview.${id}`]: { html, ...(title ? { title } : {}) } });
    await this.tabs.create({ url: this.runtime.getURL(`preview/preview.html#${id}`) });
  }

  /** A message to the service worker; `undefined` when it does not answer (an older extension) or fails. */
  private async ask(m: PanelMessage): Promise<any> {
    try { return await this.runtime.sendMessage(m); } catch { return undefined; }
  }

  async chatState(): Promise<RemoteState | undefined> {
    const r = await this.ask({ bw: 'chat.state' });
    if (r && typeof r.attachments === 'boolean') this.files = r.attachments;
    if (r && 'run' in r) this.run = runOf(r.run);
    return ['none', 'listening', 'working', 'idle', 'connected'].includes(r?.state) ? r.state : undefined;
  }

  claudeReadsFiles() {
    return this.files;
  }

  chatRun() {
    return this.run;
  }

  /** Stop: the run going ends and the chat's Claude is told to stop; `undefined` from an older extension. */
  async chatStop(): Promise<{ run?: string; claude: boolean } | undefined> {
    const r = await this.ask({ bw: 'chat.stop' });
    return r && typeof r === 'object' && 'claude' in r ? { ...(r.run ? { run: String(r.run) } : {}), claude: !!r.claude } : undefined;
  }

  /** Sends a file in pieces; answers an error text, or nothing when it arrived. `keep`: kept for the week (a run's input). */
  async attach(ref: AttachmentRef, bytes: Uint8Array, keep = false): Promise<string | undefined> {
    for (let offset = 0; ; offset += ATTACH_PIECE) {
      const piece = bytes.subarray(offset, offset + ATTACH_PIECE);
      const last = offset + ATTACH_PIECE >= bytes.length;
      const r = await this.ask({ bw: 'chat.attach', ...ref, offset, data: toBase64(piece), last, ...(keep ? { keep } : {}) });
      if (!r) return 'Browser Workflow did not take the file: reload the side panel and try again.';
      if (!r.ok) return String(r.error ?? 'The file could not be added.');
      if (last) return undefined;
    }
  }

  /** A screen the panel opened itself, kept in the chat's log; false when the extension keeps none. */
  async chatShow(tool: string, args: Record<string, unknown>, payload: unknown) {
    const r = await this.ask({ bw: 'chat.view', tool, args, payload });
    return !!r?.ok;
  }

  async chatLog(): Promise<ChatEntry[] | undefined> {
    const r = await this.ask({ bw: 'chat.log' });
    return Array.isArray(r?.entries) ? r.entries : undefined;
  }

  async mentions(query: string): Promise<Candidates | undefined> {
    const r = await this.ask({ bw: 'chat.mentions', query });
    if (!r || !(Array.isArray(r.workflows) || Array.isArray(r.runs) || Array.isArray(r.tabs))) return undefined;
    return { workflows: r.workflows ?? [], runs: r.runs ?? [], tabs: r.tabs ?? [] };
  }

  async chatSend(text: string, mentions: Mention[], attachments: AttachmentRef[] = []) {
    const r = await this.ask({ bw: 'chat.send', text, mentions, ...(attachments.length ? { attachments } : {}) });
    if (r && typeof r === 'object' && 'delivered' in r) return { delivered: !!r.delivered, fallback: false, ...(typeof r.filesSent === 'boolean' ? { filesSent: r.filesSent } : {}) };
    // An extension without the chat: the message goes as before, to every connected Claude.
    const action: UserAction = { kind: 'chat', text, ...(mentions.length ? { mentions } : {}) };
    const f = await this.ask({ bw: 'user.action', action });
    return { delivered: !!f?.delivered, fallback: true };
  }

  onPayload() { /* nothing is pushed to the panel: it opens views itself */ }

  hostLocale() {
    return navigator.language;
  }

  hostName() {
    return 'Claude';
  }

  onEvent(name: string, cb: (data: any) => void) {
    const fn = (m: PanelEvent) => {
      if (m?.bw !== 'event' || m.name !== name) return;
      // The chat's Claude changed: whether it reads files comes with the state.
      if (name === 'chat.update' && typeof m.data?.attachments === 'boolean') this.files = m.data.attachments;
      // The run going (the composer's Stop) comes with it too.
      if (name === 'chat.update' && m.data && 'run' in m.data) this.run = runOf(m.data.run);
      cb(m.data);
    };
    this.runtime.onMessage.addListener(fn);
    return () => this.runtime.onMessage.removeListener(fn);
  }

  currentView() {
    return this.current;
  }

  setCurrent(p?: ViewPayload) {
    this.current = p;
  }
}

interface Proposal { pendingId: string; kind: string; name: string; workflowId: string }

/** Above every view but the chat: back to the chat; and the proposals waiting for the user. */
function PanelTop({ nav, current }: { nav: Nav; current?: ViewPayload }) {
  const { t } = useI18n();
  const [proposals, setProposals] = useState<Proposal[]>([]);
  useEffect(() => {
    let over = false;
    const look = async () => {
      try {
        const r = await nav.bridge.call<{ proposals?: Proposal[] }>('ui_proposal', {});
        if (!over) setProposals(r.payload.proposals ?? []);
      } catch { /* an older extension */ }
    };
    void look();
    const off = nav.bridge.onEvent?.('proposal.update', () => void look());
    // Proposals expire after an hour without a word: look now and then too.
    const timer = setInterval(look, 30_000);
    return () => { over = true; off?.(); clearInterval(timer); };
  }, [nav.bridge]);

  const inChat = isChat(current);
  const shown = pendingOf(current);
  const waiting = proposals.filter((p) => p.pendingId !== shown);
  if (inChat && !waiting.length) return null;
  return (
    <div class="w panel-top" style="padding-bottom:0">
      {!inChat && (
        <div style="display:flex;justify-content:space-between;align-items:center">
          <button class="back" onClick={() => nav.home?.()}>{t('panel.chat')}</button>
          {current?.view !== 'account' && <button class="link" onClick={() => nav.open('show_account', {}, 'push')}>{t('panel.account')}</button>}
        </div>
      )}
      {waiting.length > 0 && (
        <div class="note warn" role="status" style="align-items:center">
          {Icon.alert()}
          <div class="row-main">
            <div class="row-title">{t('panel.waiting')}</div>
            <div class="row-sub">{waiting.length === 1 ? waiting[0]!.name : t('panel.waitingSub', { n: waiting.length })}</div>
          </div>
          <button class="btn primary" onClick={() => nav.open('ui_proposal', { pendingId: waiting[0]!.pendingId }, 'push')}>{t('panel.review')}</button>
        </div>
      )}
    </div>
  );
}

/** Draws the side panel into `root`. */
export function mountPanel(root: HTMLElement, bridge: Bridge = new PanelBridge()) {
  render(
    <Widget
      bridge={bridge}
      root={CHAT_VIEW}
      start={{ tool: 'list_workflows' }}
      top={(nav, current) => <PanelTop nav={nav} current={current} />}
      // The composer never goes away: every screen over the chat keeps it at the bottom.
      bottom={(_nav, current) => (isChat(current) ? null : <ComposerDock />)}
    />,
    root,
  );
}
