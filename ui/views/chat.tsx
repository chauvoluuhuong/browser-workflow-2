// The side panel's Claude chat (docs/integrations/extension-protocol.md → "The side-panel chat"). The panel opens
// into it: every screen is a card in it.
//   ChatView     the header (Browser Workflow, what Claude is doing, Account), the greeting card (the workflows, the
//                last run, suggestions that open their cards here), the log (you / Claude / event cards / screens
//                Claude or the panel showed), and the composer: the `@` picker (workflows, recent runs, open tabs)
//                whose picks are chips, and files (＋ or dropped on the panel) sent with the message. With no Claude
//                listening, the composer is one button, Start with Claude (the Claude chat, or Claude Code: the
//                choice is kept), and the steps while it opens.
// Panel only: the chat widget never shows it. Your messages are drawn as text, with chips. Claude's answers are
// Markdown, cleaned before they are drawn (../markdown.tsx); a page Claude made is drawn in the extension's
// isolated page. A screen Claude showed (`view`) is the same view as in the Claude chat, drawn in a card.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { ComponentChildren } from 'preact';
import type { Bridge } from '../bridge.js';
import { copyText, Markdown } from '../markdown.js';
import { Widget } from '../widget.js';
import type { ViewPayload, WorkflowSummary } from '../types.js';
import { Clamp, Icon, useNav, type Nav } from '../components.js';

/** Claude's answers in the log show this many lines before Show more. */
const CHAT_LINES = 6;
import { useI18n, type Key, type T } from '../i18n.js';

/** Something the user named with `@` (the protocol's `Mention`, src/protocol.ts). Tab titles are page text. */
export interface Mention {
  type: 'workflow' | 'run' | 'tab';
  id?: string;
  name: string;
  url?: string;
  status?: string;
  workflowId?: string;
}

/** What `chat.state` answers. */
export type RemoteState = 'none' | 'listening' | 'working' | 'idle' | 'connected';
/** What the panel shows: `opening` is the panel's own, from Use with Claude until Claude listens. */
export type ChatState = RemoteState | 'opening';
/** The run going now (the extension's `chat.state` / `chat.update`): the composer's Send becomes Stop. */
export interface ChatRun { runId: string; workflowName: string; status: string }

/**
 * A card in the log (the extension writes it from proposal.update and finished run.update): a proposal (Review
 * while it waits) or a run that finished. The panel words it in its own language; the entry's `text` is only an
 * English fallback for a kind it does not know.
 */
export type ChatCard =
  | { kind: 'proposal'; pendingId: string; name: string; state: 'pending' | 'saved' | 'applied' | 'discarded' | 'expired'; runId?: string }
  | { kind: 'run'; runId: string; workflowId?: string; name: string; status: string; items?: number };

/** A screen a tool showed while Claude answered the side panel (`claude.show`): no payload when it was too large to keep. */
export interface ChatViewEntry {
  tool: string;
  args: Record<string, unknown>;
  payload?: Record<string, unknown>;
}

/** A file sent with a message (the protocol's `AttachmentRef`): its bytes went to the extension before. */
export interface AttachmentRef {
  id: string;
  name: string;
  type: string;
  size: number;
}

export interface ChatEntry {
  at: string | number;
  from: 'you' | 'claude' | 'event';
  text: string;
  mentions?: Mention[];
  attachments?: AttachmentRef[];
  card?: ChatCard;
  view?: ChatViewEntry;
  /** The panel's own note (an older extension keeps no log): shown as a warning. */
  warn?: boolean;
}

export interface Candidates { workflows: Mention[]; runs: Mention[]; tabs: Mention[] }

/** What the side panel's bridge adds for the chat. Every one answers `undefined` when the extension says nothing. */
export interface ChatBridge {
  chatState(): Promise<RemoteState | undefined>;
  chatLog(): Promise<ChatEntry[] | undefined>;
  /**
   * `fallback`: the extension knew no `chat.send`, so the message went as a `user.action` (kind chat).
   * `filesSent: false`: the files stayed behind (the Claude listening cannot read them).
   */
  chatSend(text: string, mentions: Mention[], attachments?: AttachmentRef[]): Promise<{ delivered: boolean; fallback: boolean; filesSent?: boolean }>;
  /** Sends a file's bytes to the extension; answers an error text, or nothing when it arrived. */
  attach?(ref: AttachmentRef, bytes: Uint8Array, keep?: boolean): Promise<string | undefined>;
  /** Keeps a screen the panel opened itself in the log; false when the extension keeps none. */
  chatShow?(tool: string, args: Record<string, unknown>, payload: unknown): Promise<boolean>;
  /** Whether the Claude listening reads files: undefined until the extension said. */
  claudeReadsFiles?(): boolean | undefined;
  /** The run going now: `null` none; `undefined` the extension does not say (an older one). */
  chatRun?(): ChatRun | null | undefined;
  /** Stop: ends the run going and tells the chat's Claude to stop; `undefined` from an older extension. */
  chatStop?(): Promise<{ run?: string; claude: boolean } | undefined>;
  mentions(query: string): Promise<Candidates | undefined>;
  onEvent(name: string, cb: (data: any) => void): () => void;
}

export const chatOf = (b: Bridge): ChatBridge | undefined =>
  b.surface === 'panel' && typeof (b as any).chatState === 'function' ? (b as unknown as ChatBridge) : undefined;

/** The panel's chat screen: not a tool's view; the panel's first screen, under every other one. */
export const CHAT_VIEW = { view: 'chat' } as unknown as ViewPayload;
export const isChat = (p?: ViewPayload) => (p as { view?: string } | undefined)?.view === 'chat';

/** How long "Waiting for Claude…" waits before it says how to do it by hand. */
export const NOTHING_OPENED_MS = 10_000;

// ---------- shared between the strip and the chat screen ----------

/** When Use with Claude was pressed (0: not waiting), and the log an older extension does not keep. */
const store = { openedAt: 0, local: [] as ChatEntry[], subs: new Set<() => void>() };
const bump = () => store.subs.forEach((f) => f());

/**
 * Where Start with Claude opens Claude: Claude Code, always. The desktop app's ordinary chat no longer reaches
 * the tools installed on this computer (tested 2026-12-08, app 18.35363.2), so it could not listen to this panel.
 */
export const START_WHERE = 'code' as const;

/** The app's links (the desktop app's own: the prompt filled in, not sent). */
export function claudeLink(where: 'chat' | 'code', prompt: string) {
  return `claude://${where === 'chat' ? 'claude.ai' : 'code'}/new?q=${encodeURIComponent(prompt)}`;
}

/** Opens a link with a page anchor (chrome.tabs.create would leave a blank tab): Chrome asks "Open Claude?". */
function openApp(url: string) {
  const a = document.createElement('a');
  a.href = url;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export interface Chat {
  bridge?: ChatBridge;
  state: ChatState;
  /** Whether the extension answers `chat.state` (an older one does not: then the chat is open to sending). */
  known: boolean;
  entries: ChatEntry[];
  nothingOpened: boolean;
  canSend: boolean;
  open(where: 'chat' | 'code'): void;
  copy(): Promise<void>;
  /** Answers whether files the message had stayed behind (the Claude listening cannot read them). */
  send(text: string, mentions: Mention[], attachments?: AttachmentRef[]): Promise<{ filesLeft: boolean }>;
  /** Opens a screen as a card in the log (a full screen when the extension keeps no log). */
  show(tool: string, args: Record<string, unknown>): Promise<void>;
  /** The run going now (not ended), if the extension says. */
  run?: ChatRun;
  /** Claude works on a message, or a run goes: the composer's button is Stop while nothing is typed. */
  busy: boolean;
  /** Stop: the run going ends and Claude is told to stop. */
  stop(): Promise<void>;
}

const ENDED = new Set(['success', 'failure', 'stopped']);

export function useChat(nav: Nav): Chat {
  const { t } = useI18n();
  const bridge = chatOf(nav.bridge);
  const [remote, setRemote] = useState<{ state?: RemoteState; entries?: ChatEntry[] }>({});
  const [, redraw] = useState(0);
  useEffect(() => {
    const f = () => redraw((n) => n + 1);
    store.subs.add(f);
    return () => { store.subs.delete(f); };
  }, []);

  const look = async () => {
    if (!bridge) return;
    const [state, entries] = await Promise.all([bridge.chatState().catch(() => undefined), bridge.chatLog().catch(() => undefined)]);
    setRemote({ state, entries });
  };
  useEffect(() => {
    if (!bridge) return;
    let over = false;
    void (async () => {
      const [state, entries] = await Promise.all([bridge.chatState().catch(() => undefined), bridge.chatLog().catch(() => undefined)]);
      if (!over) setRemote({ state, entries });
    })();
    const off = bridge.onEvent('chat.update', (d) => {
      if (d && typeof d === 'object') setRemote((r) => ({ state: d.state ?? r.state, entries: Array.isArray(d.entries) ? d.entries : r.entries }));
    });
    return () => { over = true; off(); };
  }, [bridge]);

  const live = remote.state === 'listening' || remote.state === 'working' || remote.state === 'connected';
  if (live && store.openedAt) store.openedAt = 0;
  const opening = !!store.openedAt;

  // While waiting for Claude: look again now and then (the event may be missed), and say after 10 s what to do by hand.
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (!opening) return;
    const timer = setInterval(() => { setNow(Date.now()); void look(); }, 2_000);
    return () => clearInterval(timer);
  }, [opening, bridge]);

  const known = remote.state !== undefined;
  const state: ChatState = opening ? 'opening' : remote.state ?? 'none';
  const r = bridge?.chatRun?.();
  const run = r && !ENDED.has(r.status) ? r : undefined;
  return {
    run,
    busy: state === 'working' || !!run,
    async stop() {
      const done = await bridge?.chatStop?.().catch(() => undefined);
      // An older extension knows no Stop: the run still ends.
      if (done === undefined && run) await nav.bridge.call('ui_stop_run', { runId: run.runId }).catch(() => undefined);
      await look();
    },
    bridge,
    state,
    known,
    entries: remote.entries ?? store.local,
    nothingOpened: opening && now - store.openedAt >= NOTHING_OPENED_MS,
    canSend: live || !known,
    open(where) {
      store.openedAt = Date.now();
      setNow(store.openedAt);
      openApp(claudeLink(where, t('chat.prompt')));
      bump();
    },
    copy: () => copyText(t('chat.prompt')),
    async send(text, mentions, attachments = []) {
      if (!bridge) return { filesLeft: false };
      const r = await bridge.chatSend(text, mentions, attachments);
      if (r.fallback) {
        // An older extension keeps no log: the panel keeps what was sent until it closes.
        store.local = [...store.local, { at: Date.now(), from: 'you', text, mentions }];
        if (!r.delivered) store.local.push({ at: Date.now(), from: 'event', text: t('chat.notDelivered'), warn: true });
        bump();
      } else {
        await look();
      }
      return { filesLeft: attachments.length > 0 && (r.fallback || r.filesSent === false) };
    },
    async show(tool, args) {
      const r = await nav.bridge.call<ViewPayload>(tool, args);
      const p = r.payload as ViewPayload | undefined;
      if (!p || typeof p !== 'object' || !('view' in p)) return;
      if (bridge?.chatShow && (await bridge.chatShow(tool, args, p).catch(() => false))) await look();
      else await nav.push(p);
    },
  };
}

// ---------- pieces ----------

function Dot({ kind, pulse }: { kind?: 'ok' | 'run' | 'bad' | 'warn'; pulse?: boolean }) {
  return <span class={`dot${kind ? ` ${kind}` : ''}${pulse ? ' pulse' : ''}`} />;
}

function CopyLink({ chat, button }: { chat: Chat; button?: boolean }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const label = copied ? t('chat.copied') : t('chat.copyPrompt');
  const onClick = async () => {
    await chat.copy();
    setCopied(true);
    setTimeout(() => setCopied(false), 2_000);
  };
  return button ? <button class="btn sm" onClick={onClick}>{label}</button> : <button class="link" onClick={onClick}>{label}</button>;
}

const ext = () => Icon.sparkle();

/** In place of the composer while no Claude listens: Start with Claude, and the steps while Claude opens. */
function StartBox({ chat }: { chat: Chat }) {
  const { t } = useI18n();
  const where = START_WHERE;
  if (chat.state === 'opening') {
    return (
      <div class="start" role="status">
        <div class="strip-top"><Dot kind="run" pulse /><span class="strip-title">{t('chat.waitingTitle')}</span></div>
        <ol class="steps-ol">
          <li>{t('chat.step1')}</li>
          <li>{t('chat.step2a')}<b>{t('chat.step2b')}</b>{t('chat.step2c')}</li>
          <li>{t('chat.step3')}</li>
        </ol>
        <div class="strip-sub">{t('chat.warnNote')}</div>
        {chat.nothingOpened && <div class="strip-sub strong">{t('chat.nothingOpened')}</div>}
        <div class="strip-links">
          <button class="link" onClick={() => chat.open(where)}>{t('chat.openAgain')}</button>
          <CopyLink chat={chat} />
        </div>
      </div>
    );
  }
  return (
    <div class="start">
      <div class="strip-sub">{chat.state === 'idle' ? t('chat.idleSub') : t('chat.startSub')}</div>
      <button class="btn primary block" onClick={() => chat.open(where)}>{ext()}{t('chat.start')}</button>
      <div class="strip-sub">
        {t('chat.withCode')}
        {' · '}
        <CopyLink chat={chat} />
      </div>
    </div>
  );
}

// ---------- files ----------

/** A message's files: what Claude reads, and how many and how large (the protocol's limits). */
export const ATTACH_MAX = 20 * 1024 * 1024;
export const ATTACH_COUNT = 5;
const WORKFLOW_JSON_MAX = 5 * 1024 * 1024;
const TYPES: Record<string, string> = {
  pdf: 'application/pdf', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp',
  json: 'application/json', csv: 'text/csv', txt: 'text/plain', md: 'text/markdown',
};
const extOf = (name: string) => (/\.([a-z0-9]{1,5})$/i.exec(name)?.[1] ?? '').toLowerCase();
/** The file's type as Claude is told it, or undefined when Claude cannot read it. */
export function fileType(name: string, type: string) {
  if (Object.values(TYPES).includes(type)) return type;
  return TYPES[extOf(name)];
}
export const ACCEPT = Object.keys(TYPES).map((e) => `.${e}`).join(',');

export function sizeText(n: number) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${Math.round(n / 1024)} KB`;
  return `${(n / 1024 / 1024).toFixed(1).replace(/\.0$/, '')} MB`;
}
function kindOf(a: { name: string; type: string }) {
  if (a.type === 'application/pdf') return { label: 'PDF', cls: 'pdf' };
  if (a.type.startsWith('image/')) return { label: (extOf(a.name) || 'img').toUpperCase().slice(0, 4), cls: 'img' };
  if (a.type === 'application/json') return { label: '{ }', cls: 'json' };
  return { label: (extOf(a.name) || 'txt').toUpperCase().slice(0, 4), cls: 'text' };
}
const newId = () => (crypto.randomUUID?.() ?? `${Date.now()}${Math.random()}`).replace(/[^A-Za-z0-9]/g, '').slice(0, 32);

/** A file in the composer (with ×, and a line while it goes to the extension) or in a message of the log. */
function Att({ a, sub, bad, onRemove }: { a: AttachmentRef; sub?: string; bad?: boolean; onRemove?: () => void }) {
  const { t } = useI18n();
  const k = kindOf(a);
  return (
    <span class={`att${bad ? ' bad' : ''}`} title={a.name}>
      <span class={`att-ic ${k.cls}`} aria-hidden="true">{k.label}</span>
      <span class="att-main">
        <span class="att-name">{a.name}</span>
        <span class="att-sub">{sub ?? sizeText(a.size)}</span>
      </span>
      {onRemove && <button class="att-x" aria-label={t('chat.fileRemove', { name: a.name })} onClick={onRemove}>×</button>}
    </span>
  );
}

/** Whether a file is a workflow (a JSON object with steps): it opens Import instead of going to Claude. */
async function workflowJson(f: File) {
  if (extOf(f.name) !== 'json' && f.type !== 'application/json') return undefined;
  if (f.size > WORKFLOW_JSON_MAX) return undefined;
  try {
    const json = await f.text();
    const o = JSON.parse(json);
    return o && typeof o === 'object' && Array.isArray(o.steps) ? json : undefined;
  } catch {
    return undefined;
  }
}

// Mention icons: the same paths for JSX (picker, log) and for the composer's chips (made with the DOM).
const CIRCLE = 'M8 2.5a5.5 5.5 0 1 1 0 11a5.5 5.5 0 1 1 0-11z';
function iconPaths(m: Mention): string[] {
  if (m.type === 'workflow') return ['M3 3h4v4H3zM9 9h4v4H9zM7 5h3.5a1.5 1.5 0 0 1 1.5 1.5V9'];
  if (m.type === 'tab') return ['M3.5 3h9A1.5 1.5 0 0 1 14 4.5v7a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5v-7A1.5 1.5 0 0 1 3.5 3zM2 6h12'];
  return m.status === 'failure' ? [CIRCLE, 'M8 5v3.5M8 10.8v.1'] : [CIRCLE, 'M6.8 5.8 10 8l-3.2 2.2z'];
}
function MentionIcon({ m }: { m: Mention }) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class={m.type === 'run' && m.status === 'failure' ? 'is-bad' : undefined}>
      {iconPaths(m).map((d) => <path d={d} />)}
    </svg>
  );
}
function mentionIconNode(m: Mention) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  for (const [k, v] of Object.entries({ width: '12', height: '12', viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' })) svg.setAttribute(k, v);
  for (const d of iconPaths(m)) {
    const p = document.createElementNS(ns, 'path');
    p.setAttribute('d', d);
    svg.appendChild(p);
  }
  return svg;
}

function MentionChip({ m }: { m: Mention }) {
  return <span class="mchip" title={m.url ?? m.name}><MentionIcon m={m} />{m.name}</span>;
}

/** Where a chip was in a message's text: `＠` (fullwidth, U+FF20) and the mention's name. A typed `@` stays text. */
export const MARK = '\uff20';

/**
 * A message's text with each `＠name` drawn as a chip: matched in order to `mentions` (which follow the text's
 * order), else to any mention of that name; mentions not found follow the text.
 */
export function withChips(text: string, mentions: Mention[] = []): ComponentChildren[] {
  const out: ComponentChildren[] = [];
  const used = new Set<number>();
  let next = 0;
  let plain = '';
  for (let i = 0; i < text.length;) {
    let hit = -1;
    if (text[i] === MARK) {
      if (next < mentions.length && text.startsWith(MARK + mentions[next]!.name, i)) hit = next;
      else hit = mentions.findIndex((m, k) => !used.has(k) && text.startsWith(MARK + m.name, i));
    }
    if (hit >= 0) {
      if (plain) out.push(plain);
      plain = '';
      out.push(<MentionChip m={mentions[hit]!} />);
      used.add(hit);
      if (hit === next) next += 1;
      i += 1 + mentions[hit]!.name.length;
    } else {
      plain += text[i];
      i += 1;
    }
  }
  if (plain) out.push(plain);
  mentions.forEach((m, k) => { if (!used.has(k)) out.push(' ', <MentionChip m={m} />); });
  return out;
}

const statusKey = (s?: string) => (s && ['running', 'waiting_manual', 'waiting_agent', 'waiting_user', 'success', 'failure', 'stopped'].includes(s) ? (`status.${s}` as Key) : undefined);

function mentionSub(m: Mention, t: T) {
  if (m.type === 'tab') return m.url?.replace(/^https?:\/\//, '');
  if (m.type === 'run') { const k = statusKey(m.status); return k ? t(k) : m.status; }
  return undefined;
}

// ---------- the composer ----------

const GROUP_MAX = 5;

function filterCands(c: Candidates | undefined, query: string) {
  const q = query.toLowerCase();
  const f = (list: Mention[] = []) => list.filter((m) => !q || `${m.name} ${m.url ?? ''}`.toLowerCase().includes(q)).slice(0, GROUP_MAX);
  return { workflows: f(c?.workflows), runs: f(c?.runs), tabs: f(c?.tabs) };
}

/** The `@query` just before the caret, if the caret is in one. */
function atQuery(root: HTMLElement | null) {
  const sel = getSelection();
  if (!root || !sel || !sel.rangeCount || !sel.isCollapsed) return null;
  const node = sel.anchorNode;
  if (!node || node.nodeType !== Node.TEXT_NODE || !root.contains(node)) return null;
  const before = (node.textContent ?? '').slice(0, sel.anchorOffset);
  const m = /(?:^|[\s ])@([^\s @]{0,40})$/.exec(before);
  if (!m) return null;
  return { node: node as Text, start: sel.anchorOffset - m[1]!.length - 1, end: sel.anchorOffset, query: m[1]! };
}

interface Pending { ref: AttachmentRef; state: 'up' | 'ok' | 'bad'; error?: string }

function Composer({ enabled, chat, adder, onSent }: { enabled: boolean; chat: Chat; adder: { current?: (files: File[]) => void }; onSent?: () => void }) {
  const { t } = useI18n();
  const ed = useRef<HTMLDivElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<Pending[]>([]);
  const [note, setNote] = useState<string>();
  const canAttach = enabled && !!chat.bridge?.attach;
  const chips = useRef(new Map<string, Mention>());
  const chipSeq = useRef(0);
  const [empty, setEmpty] = useState(true);
  const [sending, setSending] = useState(false);
  const [stopping, setStopping] = useState(false);
  /** Stop was pressed: says so until the next message. */
  const [stopped, setStopped] = useState(false);
  const [pick, setPick] = useState<{ query: string; cands?: Candidates; on: number } | null>(null);
  /** The `@` the user closed the picker on (Esc): not opened again for it. */
  const dismissed = useRef<{ node: Node; start: number } | null>(null);
  const asked = useRef(0);

  const shown = useMemo(() => filterCands(pick?.cands, pick?.query ?? ''), [pick]);
  const flat = [...shown.workflows, ...shown.runs, ...shown.tabs];

  const serialize = () => {
    let text = '';
    const mentions: Mention[] = [];
    const walk = (n: Node) => {
      n.childNodes.forEach((c) => {
        if (c.nodeType === Node.TEXT_NODE) { text += c.textContent ?? ''; return; }
        if (!(c instanceof HTMLElement)) return;
        const k = c.dataset.k;
        if (k) {
          const m = chips.current.get(k);
          if (m) {
            // The protocol's mark for a chip; `mentions` follow the text's order, one per chip.
            text += `${MARK}${m.name}`;
            mentions.push(m);
          }
        } else if (c.tagName === 'BR') {
          text += '\n';
        } else {
          if (c.tagName === 'DIV' && text && !text.endsWith('\n')) text += '\n';
          walk(c);
        }
      });
    };
    if (ed.current) walk(ed.current);
    return { text: text.replace(/ /g, ' ').replace(/[ \t]+\n/g, '\n').trim(), mentions };
  };

  const ask = (query: string) => {
    const my = ++asked.current;
    setPick((p) => ({ query, cands: p?.cands, on: 0 }));
    void chat.bridge?.mentions(query).catch(() => undefined).then((cands) => {
      if (my === asked.current) setPick((p) => (p ? { ...p, cands: cands ?? p.cands ?? { workflows: [], runs: [], tabs: [] } } : p));
    });
  };

  const onInput = () => {
    setEmpty(!serialize().text && !ed.current?.querySelector('[data-k]'));
    const q = atQuery(ed.current);
    const d = dismissed.current;
    // The closed `@` is gone (deleted, or the caret left it): a new one opens the picker again.
    if (!q) dismissed.current = null;
    if (q && !(d && d.node === q.node && d.start === q.start)) ask(q.query);
    else setPick(null);
  };

  const insert = (m: Mention) => {
    const root = ed.current;
    if (!root) return;
    const k = String(++chipSeq.current);
    chips.current.set(k, m);
    const span = document.createElement('span');
    span.className = 'mchip';
    span.contentEditable = 'false';
    span.dataset.k = k;
    span.title = m.url ?? m.name;
    span.append(mentionIconNode(m), document.createTextNode(m.name));
    const space = document.createTextNode(' ');
    const q = atQuery(root);
    if (q) {
      const rest = q.node.splitText(q.start);
      rest.textContent = (rest.textContent ?? '').slice(q.end - q.start);
      rest.before(span, space);
    } else {
      root.append(span, space);
    }
    const sel = getSelection();
    const r = document.createRange();
    r.setStart(space, 1);
    r.collapse(true);
    sel?.removeAllRanges();
    sel?.addRange(r);
    setPick(null);
    setEmpty(false);
    root.focus();
  };

  /** The Mention button: an `@` at the caret (a space before it when needed), and the picker. */
  const mention = () => {
    const root = ed.current;
    if (!root || !enabled) return;
    root.focus();
    const sel = getSelection();
    if (!sel || !sel.rangeCount || !root.contains(sel.anchorNode)) {
      const r = document.createRange();
      r.selectNodeContents(root);
      r.collapse(false);
      sel?.removeAllRanges();
      sel?.addRange(r);
    }
    const node = getSelection()?.anchorNode;
    const before = node?.nodeType === Node.TEXT_NODE ? (node.textContent ?? '').slice(0, getSelection()!.anchorOffset) : '';
    dismissed.current = null;
    document.execCommand('insertText', false, before && !/[\s ]$/.test(before) ? ' @' : '@');
  };

  /** Files picked or dropped: a workflow opens Import here; the others go to the extension, then with the message. */
  const add = async (list: File[]) => {
    if (!list.length) return;
    setNote(undefined);
    if (!canAttach) return setNote(enabled ? t('chat.filesOld') : t('chat.phOff'));
    let room = ATTACH_COUNT - files.filter((f) => f.state !== 'bad').length;
    for (const f of list) {
      const json = await workflowJson(f);
      if (json) {
        await chat.show('import_workflow', { json, fileName: f.name });
        continue;
      }
      const type = fileType(f.name, f.type);
      if (!type) { setNote(t('chat.fileType', { name: f.name })); continue; }
      if (f.size > ATTACH_MAX) { setNote(t('chat.fileBig', { name: f.name })); continue; }
      if (room <= 0) { setNote(t('chat.fileMany', { n: ATTACH_COUNT })); break; }
      room -= 1;
      const ref: AttachmentRef = { id: newId(), name: f.name, type, size: f.size };
      setFiles((fs) => [...fs, { ref, state: 'up' }]);
      void (async () => {
        let error: string | undefined;
        try {
          error = await chat.bridge!.attach!(ref, new Uint8Array(await f.arrayBuffer()));
        } catch (e) {
          error = String((e as Error)?.message ?? e);
        }
        setFiles((fs) => fs.map((x) => (x.ref.id === ref.id ? { ref, state: error ? 'bad' : 'ok', error } : x)));
      })();
    }
  };
  adder.current = (list) => void add(list);

  const ready = files.filter((f) => f.state === 'ok');
  const uploading = files.some((f) => f.state === 'up');

  const send = async () => {
    const { text, mentions } = serialize();
    if ((!text && !ready.length) || !enabled || sending || uploading) return;
    setSending(true);
    try {
      const r = await chat.send(text, mentions, ready.map((f) => f.ref));
      setStopped(false);
      onSent?.();
      if (ed.current) ed.current.textContent = '';
      chips.current.clear();
      setEmpty(true);
      setPick(null);
      setFiles([]);
      setNote(r.filesLeft ? t('chat.filesNotSent') : undefined);
    } finally {
      setSending(false);
    }
  };

  const stop = async () => {
    if (stopping) return;
    setStopping(true);
    try {
      await chat.stop();
      setStopped(true);
    } finally {
      setStopping(false);
    }
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.isComposing) return;
    if (pick) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (flat.length) setPick({ ...pick, on: (pick.on + (e.key === 'ArrowDown' ? 1 : flat.length - 1)) % flat.length });
        return;
      }
      if ((e.key === 'Enter' || e.key === 'Tab') && flat.length) {
        e.preventDefault();
        insert(flat[Math.min(pick.on, flat.length - 1)]!);
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        const q = atQuery(ed.current);
        dismissed.current = q ? { node: q.node, start: q.start } : null;
        setPick(null);
        return;
      }
    }
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void send();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      document.execCommand('insertLineBreak');
    }
  };

  const onPaste = (e: ClipboardEvent) => {
    e.preventDefault();
    document.execCommand('insertText', false, e.clipboardData?.getData('text/plain') ?? '');
  };

  const group = (key: Key, list: Mention[], offset: number) => list.length > 0 && (
    <>
      <div class="pick-h">{t(key)}</div>
      {list.map((m, i) => (
        <button
          class={`pick${pick && pick.on === offset + i ? ' on' : ''}`}
          role="option"
          aria-selected={pick?.on === offset + i}
          onMouseDown={(e) => { e.preventDefault(); insert(m); }}
        >
          <MentionIcon m={m} />
          <div class="row-main">
            <div class="row-title">{m.name}</div>
            {mentionSub(m, t) && <div class="row-sub">{mentionSub(m, t)}</div>}
          </div>
        </button>
      ))}
    </>
  );

  const readsFiles = chat.bridge?.claudeReadsFiles?.();
  return (
    <div class="composer-wrap">
      <BusyLine chat={chat} enabled={enabled} stopped={stopped} />
      {files.length > 0 && (
        <div class="atts">
          {files.map((f) => (
            <Att
              a={f.ref}
              bad={f.state === 'bad'}
              sub={f.state === 'up' ? t('chat.fileUp') : f.state === 'bad' ? f.error : undefined}
              onRemove={() => setFiles((fs) => fs.filter((x) => x.ref.id !== f.ref.id))}
            />
          ))}
        </div>
      )}
      {ready.length > 0 && readsFiles === false && <div class="strip-sub warn-text">{t('chat.filesOff')}</div>}
      {note && <div class="strip-sub warn-text" role="alert">{note}</div>}
      {pick && enabled && (
        <div class="picker" role="listbox" aria-label={t('chat.mention')}>
          {group('chat.pickWorkflows', shown.workflows, 0)}
          {group('chat.pickRuns', shown.runs, shown.workflows.length)}
          {group('chat.pickTabs', shown.tabs, shown.workflows.length + shown.runs.length)}
          {!flat.length && pick.cands && <div class="pick-none">{t('chat.pickNone')}</div>}
        </div>
      )}
      <div class="composer">
        <button
          class="icon-btn add-file"
          disabled={!enabled}
          aria-label={t('chat.attach')}
          title={t('chat.filesHint')}
          onClick={() => fileInput.current?.click()}
        >{Icon.plus()}</button>
        <input
          ref={fileInput}
          type="file"
          multiple
          accept={ACCEPT}
          class="sr"
          tabIndex={-1}
          onChange={(e) => {
            const el = e.target as HTMLInputElement;
            const list = Array.from(el.files ?? []);
            el.value = '';
            void add(list);
          }}
        />
        <div
          ref={ed}
          class={`ced${empty ? ' is-empty' : ''}${enabled ? '' : ' is-off'}`}
          contentEditable={enabled}
          role="textbox"
          aria-multiline="true"
          aria-disabled={!enabled}
          aria-label={enabled ? t('chat.ph') : t('chat.phOff')}
          data-ph={enabled ? t('chat.ph') : t('chat.phOff')}
          onInput={onInput}
          onKeyDown={onKeyDown}
          onPaste={onPaste}
          onBlur={() => setTimeout(() => setPick(null), 150)}
        />
        {chat.busy && empty && !ready.length && !sending ? (
          <button class="btn stop" disabled={stopping} onClick={() => void stop()} title={busyText(chat, t, enabled)}>{t('chat.stop')}</button>
        ) : (
          <button class="btn primary" disabled={!enabled || (empty && !ready.length) || sending || uploading} onClick={() => void send()}>{t('chat.send')}</button>
        )}
      </div>
      <div class="tools">
        <button class={`tool${pick ? ' on' : ''}`} disabled={!enabled} onMouseDown={(e) => e.preventDefault()} onClick={mention}>@ {t('chat.mention')}</button>
        <span class="tools-hint">{t('chat.filesHint')}</span>
      </div>
    </div>
  );
}

/** What Stop does now, in a line (the Stop button's title and the line above the composer). */
function busyText(chat: Chat, t: T, enabled: boolean): string {
  const run = chat.run;
  if (run?.status === 'waiting_user') return t(enabled ? 'chat.busyAsk' : 'chat.busyAskCard', { name: run.workflowName });
  if (run) return t(chat.state === 'working' || run.status === 'waiting_agent' ? 'chat.busyRunClaude' : 'chat.busyRun', { name: run.workflowName });
  return t('chat.busyClaude');
}

/** Above the composer while something goes: what, and what Stop does. */
function BusyLine({ chat, enabled, stopped }: { chat: Chat; enabled: boolean; stopped?: boolean }) {
  const { t } = useI18n();
  if (stopped && !chat.busy) return <div class="busy-line" role="status">{t('chat.stopped')}</div>;
  if (!chat.busy) return null;
  return (
    <div class="busy-line" role="status">
      <Dot kind={chat.run?.status === 'waiting_user' ? 'warn' : 'run'} pulse={chat.run?.status !== 'waiting_user'} />
      <span>{busyText(chat, t, enabled)}</span>
    </div>
  );
}

/**
 * The composer under every screen opened over the chat (a run, its form, a workflow, an ask): the user can
 * always write to Claude instead of using the screen. After a message it goes back to the chat for the answer.
 */
export function ComposerDock() {
  const nav = useNav();
  const chat = useChat(nav);
  const adder = useRef<(files: File[]) => void>();
  if (!chat.bridge) return null;
  return (
    <div class="w composer-dock">
      {chat.known && !chat.canSend ? (
        <>
          {chat.busy && <StopLine chat={chat} />}
          <StartBox chat={chat} />
        </>
      ) : <Composer enabled={chat.canSend} chat={chat} adder={adder} onSent={() => nav.home?.()} />}
    </div>
  );
}

/** No Claude to write to, but a run goes: still a way to stop it. */
function StopLine({ chat }: { chat: Chat }) {
  const { t } = useI18n();
  const [busy, setBusy] = useState(false);
  return (
    <div class="busy-line" role="status">
      <Dot kind="run" pulse />
      <span class="row-main">{busyText(chat, t, false)}</span>
      <button class="btn stop" disabled={busy} onClick={async () => { setBusy(true); try { await chat.stop(); } finally { setBusy(false); } }}>{t('chat.stop')}</button>
    </div>
  );
}

// ---------- the chat screen ----------

/** A card's line in the panel's language; `undefined` for a kind this panel does not know (a newer extension). */
function cardLine(c: ChatCard, t: T): { text: string; dot?: 'ok' | 'bad' } | undefined {
  const name = c.name ?? '';
  if (c.kind === 'proposal') {
    if (c.state === 'saved') return { text: t('chat.cardSaved', { name }), dot: 'ok' };
    if (c.state === 'applied') return { text: t('chat.cardApplied', { name }), dot: 'ok' };
    if (c.state === 'discarded') return { text: t('chat.cardDiscarded', { name }) };
    if (c.state === 'expired') return { text: t('chat.cardExpired', { name }) };
    return undefined;
  }
  if (c.kind === 'run') {
    if (c.status === 'success') return { text: typeof c.items === 'number' ? t('chat.cardRunOkItems', { name, n: c.items }) : t('chat.cardRunOk', { name }), dot: 'ok' };
    if (c.status === 'failure') return { text: t('chat.cardRunFailed', { name }), dot: 'bad' };
    if (c.status === 'stopped') return { text: t('chat.cardRunStopped', { name }) };
    const k = statusKey(c.status);
    return { text: t('chat.cardRunOther', { name, status: k ? t(k) : c.status }) };
  }
  return undefined;
}

function Card({ e }: { e: ChatEntry }) {
  const nav = useNav();
  const { t } = useI18n();
  const c = e.card!;
  if (c.kind === 'proposal' && c.pendingId && (!c.state || c.state === 'pending')) {
    return (
      <div class="card-mini">
        <span class="is-warn">{Icon.alert()}</span>
        <div class="row-main">
          <div class="row-title">{t('chat.cardWaiting')}</div>
          <div class="row-sub">{c.name || e.text}</div>
        </div>
        <button class="btn sm primary" onClick={() => nav.open('ui_proposal', { pendingId: c.pendingId }, 'push')}>{t('panel.review')}</button>
      </div>
    );
  }
  const line = cardLine(c, t) ?? { text: e.text };
  const runId = (c as { runId?: string }).runId;
  // A run (or a decision that started one) opens that run.
  if (runId) return <button class="ev ev-link" onClick={() => nav.open('show_run', { runId }, 'push')}><Dot kind={line.dot} />{line.text}</button>;
  return <div class="ev"><Dot kind={line.dot} />{line.text}</div>;
}

/**
 * A screen with no payload kept is asked for again only from a tool that only reads (show_*, list_*): calling
 * run_workflow or delete_workflow again would do it again.
 */
const reopenable = (tool: string) => /^(show|list)_/.test(tool);

/** A screen Claude showed: the same view as in the Claude chat, with its own buttons and navigation; Open shows it full size. */
function ViewCard({ v }: { v: ChatViewEntry }) {
  const nav = useNav();
  const { t } = useI18n();
  const payload = v.payload && 'view' in v.payload ? (v.payload as unknown as ViewPayload) : undefined;
  if (!payload && !reopenable(v.tool)) return null;
  const open = () => (payload ? nav.push(payload) : nav.open(v.tool, v.args ?? {}, 'push'));
  return (
    <div class="view-card">
      <Widget bridge={nav.bridge} initial={payload} start={payload ? undefined : { tool: v.tool, args: v.args ?? {} }} />
      <div class="view-card-foot">
        <button class="link" onClick={open}>{t('chat.openView')}</button>
      </div>
    </div>
  );
}

function Log({ chat }: { chat: Chat }) {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const entries = chat.entries;
  // While Claude works: the first message since its last answer is the one it works on; later ones wait.
  const lastClaude = entries.reduce((n, e, i) => (e.from === 'claude' ? i : n), -1);
  const firstAsk = chat.state === 'working' ? entries.findIndex((e, i) => i > lastClaude && e.from === 'you') : -1;
  const lastAsk = firstAsk < 0 ? -1 : entries.reduce((n, e, i) => (e.from === 'you' ? i : n), -1);
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (firstAsk < 0) return;
    const timer = setInterval(() => setNow(Date.now()), 1_000);
    return () => clearInterval(timer);
  }, [firstAsk]);
  const since = firstAsk >= 0 ? new Date(entries[firstAsk]!.at).getTime() : 0;

  useLayoutEffect(() => {
    const el = ref.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries.length, chat.state]);

  const out: ComponentChildren[] = [];
  entries.forEach((e, i) => {
    if (e.view?.tool) {
      // A screen (Claude's, or one the panel opened: those are kept as events).
      out.push(<ViewCard key={`view-${e.at}-${e.view.tool}-${JSON.stringify(e.view.args ?? {})}`} v={e.view} />);
    } else if (e.from === 'event' || e.card) {
      out.push(e.card ? <Card e={e} /> : <div class={`ev${e.warn ? ' warn' : ''}`}>{e.warn ? Icon.alert() : <Dot />}{e.text}</div>);
    } else if (e.from === 'you') {
      // Yours on the right in a bubble, with the files it had; Claude's full width, as Claude draws them, with no names.
      out.push(
        <div class="msg me">
          {e.attachments?.length ? <div class="atts">{e.attachments.map((a) => <Att a={a} />)}</div> : null}
          {e.text && withChips(e.text, e.mentions)}
        </div>,
      );
    } else {
      // A long answer shows its first lines, with Show more (an answer with a page Claude made is shown whole).
      out.push(<div class="msg claude">{/```html/i.test(e.text ?? '') ? <Markdown text={e.text} /> : <Clamp block lines={CHAT_LINES}><Markdown text={e.text} /></Clamp>}</div>);
    }
    if (i === firstAsk) {
      out.push(
        <div class="working" role="status">
          <span class="typing"><i /><i /><i /></span>
          {t('chat.working', { s: Number.isFinite(since) ? Math.max(0, Math.round((now - since) / 1000)) : 0 })}
        </div>,
      );
    }
    if (i === lastAsk && lastAsk > firstAsk) out.push(<div class="ev"><Dot />{t('chat.queued')}</div>);
  });
  return (
    <div class="log" ref={ref} aria-live="polite">
      <Greeting chat={chat} />
      {out}
    </div>
  );
}

/** The log's first card: the workflows, the last run, and what to ask (a card here, or a message to Claude). */
function Greeting({ chat }: { chat: Chat }) {
  const nav = useNav();
  const { t } = useI18n();
  const [workflows, setWorkflows] = useState<WorkflowSummary[]>();
  useEffect(() => {
    let over = false;
    void nav.bridge.call<{ workflows?: WorkflowSummary[] }>('list_workflows', {}).then(
      (r) => { if (!over && Array.isArray(r.payload?.workflows)) setWorkflows(r.payload.workflows); },
      () => {},
    );
    return () => { over = true; };
  }, []);
  const last = workflows?.filter((w) => w.lastRun).sort((a, b) => String(b.lastRun!.at).localeCompare(String(a.lastRun!.at)))[0];
  const status = (s?: string) => { const k = statusKey(s); return k ? t(k) : s ?? ''; };
  const busy = useRef(false);
  const go = (f: () => Promise<unknown>) => async () => {
    if (busy.current) return;
    busy.current = true;
    try { await f(); } finally { busy.current = false; }
  };
  return (
    <div class="greet">
      <div>
        {workflows === undefined ? t('chat.hello') : workflows.length ? t('chat.helloSome', { n: workflows.length }) : t('chat.helloNone')}
        {last && <> {t('chat.helloLast', { name: last.name, status: status(last.lastRun!.status) })}</>}
        {' '}{chat.canSend ? t('chat.helloPick') : t('chat.helloPickOff')}
      </div>
      <div class="sugg">
        {!!workflows?.length && <button class="s" onClick={go(() => chat.show('list_workflows', {}))}>{t('chat.suggList')}</button>}
        {last && <button class="s" onClick={go(() => chat.show('run_workflow', { id: last.id, form: true }))}>{t('chat.suggRun', { name: last.name })}</button>}
        {last && <button class="s" onClick={go(() => chat.show('show_run', { runId: last.lastRun!.runId }))}>{t('chat.suggLast')}</button>}
        {chat.canSend && <button class="s" onClick={go(() => chat.send(t('chat.suggNewMsg'), []))}>{t('chat.suggNew')}</button>}
      </div>
    </div>
  );
}

export function ChatView() {
  const nav = useNav();
  const { t } = useI18n();
  const chat = useChat(nav);
  const box = useRef<HTMLDivElement>(null);
  const adder = useRef<(files: File[]) => void>();
  // Files dropped anywhere on the chat go to the composer.
  const [over, setOver] = useState(false);
  const depth = useRef(0);
  const hasFiles = (e: DragEvent) => !!e.dataTransfer && Array.from(e.dataTransfer.types).includes('Files');
  const drag = {
    onDragEnter: (e: DragEvent) => { if (!hasFiles(e)) return; e.preventDefault(); depth.current += 1; setOver(true); },
    onDragOver: (e: DragEvent) => { if (!hasFiles(e)) return; e.preventDefault(); if (e.dataTransfer) e.dataTransfer.dropEffect = chat.canSend ? 'copy' : 'none'; },
    onDragLeave: (e: DragEvent) => { if (!hasFiles(e)) return; depth.current = Math.max(0, depth.current - 1); if (!depth.current) setOver(false); },
    onDrop: (e: DragEvent) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      depth.current = 0;
      setOver(false);
      if (chat.canSend) adder.current?.(Array.from(e.dataTransfer?.files ?? []));
    },
  };
  // The screen fills the panel below the top bar: the log scrolls, the composer stays at the bottom.
  useLayoutEffect(() => {
    const fit = () => {
      const el = box.current;
      if (!el || !el.offsetParent) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      el.style.height = `${Math.max(320, window.innerHeight - top)}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    if (box.current?.parentElement) ro.observe(box.current.parentElement);
    window.addEventListener('resize', fit);
    return () => { ro.disconnect(); window.removeEventListener('resize', fit); };
  }, []);
  if (!chat.bridge) return null;
  const s = chat.state;
  const pill = s === 'listening' ? <span class="pill ok"><Dot kind="ok" />{t('chat.pillListening')}</span>
    : s === 'working' ? <span class="pill run"><Dot kind="run" pulse />{t('chat.pillWorking')}</span>
      : s === 'connected' ? <span class="pill ok"><Dot kind="ok" />{t('chat.pillConnected')}</span>
        : chat.known ? <span class="pill muted"><Dot />{t('chat.pillOff')}</span> : null;
  return (
    <div class="w chat" ref={box} {...drag}>
      <div class="hd" style="align-items:center">
        <div class="hd-main"><h1 class="title">{t('chat.title')}</h1></div>
        {pill}
        <button class="icon-btn" aria-label={t('panel.account')} title={t('panel.account')} onClick={() => nav.open('show_account', {}, 'push')}>{Icon.person()}</button>
      </div>
      <Log chat={chat} />
      {chat.known && !chat.canSend ? (
        <>
          {chat.busy && <StopLine chat={chat} />}
          <StartBox chat={chat} />
        </>
      ) : <Composer enabled={chat.canSend} chat={chat} adder={adder} />}
      {over && chat.canSend && <div class="drop" aria-hidden="true"><div>{t('chat.drop')}</div></div>}
    </div>
  );
}
