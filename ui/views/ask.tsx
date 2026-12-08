// "Ask you" (an Ask step, or a question Claude asks while a run woke it): the form the run waits on, and the answers
// given before. The run view draws it while the run's status is `waiting_user`; Send gives the answer with
// ui_answer_ask (the run goes on with it), Stop ends the run. A page Claude made (an html ask) is drawn in the
// extension's isolated page and answers with answer(value); in the chat it can only be answered in the side panel.
// A file field takes a file in the side panel (kept by the extension) and a path on this computer in the chat.
import { useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { AskedEntry, AskFieldView, AskState, FileRef, RunState, ViewPayload } from '../types.js';
import { AsyncButton, Clamp, Icon, Note, Screenshot, useNav } from '../components.js';
import { useI18n, type T } from '../i18n.js';
import { PAGE_MAX_H } from '../markdown.js';

/** The largest file a field takes (the extension keeps at most this). */
const FILE_MAX = 20 * 1024 * 1024;
const newId = () => `f${(crypto.randomUUID?.() ?? `${Date.now()}${Math.random()}`).replace(/[^A-Za-z0-9]/g, '').slice(0, 30)}`;

type Values = Record<string, unknown>;
/** A checklist value longer than this gets a line of its own. */
const LONG = 40;

/** A checklist / links item's cell: `key` of an object, or the item itself. */
const cell = (item: unknown, key?: string): string => {
  const v = key && item && typeof item === 'object' ? (item as Record<string, unknown>)[key] : item;
  return v === undefined || v === null ? '' : typeof v === 'string' ? v : typeof v === 'number' || typeof v === 'boolean' ? String(v) : JSON.stringify(v);
};
const safeLink = (u: string) => (/^https?:\/\//i.test(u) ? u : undefined);
/** The key an item is named by: titleKey, the first column, or `title` / `name`. */
const titleKeyOf = (f: AskFieldView, item: unknown) =>
  f.titleKey ?? f.columns?.[0]?.key ?? (item && typeof item === 'object' ? ['title', 'name', 'label'].find((k) => k in (item as object)) : undefined);

function initial(f: AskFieldView): unknown {
  if (f.type === 'checklist') return (f.items ?? []).map((_, i) => i).filter(() => f.checked);
  if (f.type === 'confirm') return f.default === true;
  if (f.type === 'choice') return f.multiple ? (Array.isArray(f.default) ? f.default : []) : (f.default ?? '');
  if (f.type === 'number') return f.default ?? '';
  if (f.type === 'text') return f.default ?? '';
  return undefined;
}

/** What is wrong with a value (shown under its field), or nothing. The extension checks the answer again. */
function problem(f: AskFieldView, v: unknown, t: T): string | undefined {
  if (f.type === 'checklist') {
    const n = Array.isArray(v) ? v.length : 0;
    const min = f.min ?? (f.required ? 1 : 0);
    if (n < min) return t('form.min', { n: min });
    if (f.max !== undefined && n > f.max) return t('form.max', { n: f.max });
    return undefined;
  }
  if (f.type === 'confirm') return f.required && v !== true ? t('form.mustConfirm') : undefined;
  if (f.type === 'links') return undefined;
  const empty = v === undefined || v === '' || (Array.isArray(v) && !v.length);
  if (empty) return f.required ? t('setupRun.required') : undefined;
  if (f.type === 'number') {
    const n = Number(v);
    if (!Number.isFinite(n)) return t('form.number');
    if (f.min !== undefined && n < f.min) return t('form.atLeast', { n: f.min });
    if (f.max !== undefined && n > f.max) return t('form.atMost', { n: f.max });
  }
  return undefined;
}

/** The answer as the extension takes it: checklist indexes, numbers as numbers, links left out. */
function answerOf(fields: AskFieldView[], values: Values): Values {
  const out: Values = {};
  for (const f of fields) {
    const v = values[f.name];
    if (f.type === 'links') continue;
    if (f.type === 'number') { if (v !== '' && v !== undefined) out[f.name] = Number(v); continue; }
    if (v === undefined || v === '') continue;
    out[f.name] = v;
  }
  return out;
}

/** A file for a file field: chosen and sent to the extension (side panel), or a path on this computer (chat). */
export function FileInput({ id, value, onChange, accept, invalid }: {
  id: string; value: unknown; onChange: (v: unknown) => void; accept?: string; invalid?: boolean;
}) {
  const nav = useNav();
  const { t } = useI18n();
  const [state, setState] = useState<{ sending?: string; error?: string }>({});
  if (!nav.bridge.attach) {
    // The chat: the file stays on this computer; the plugin sends it to the extension when the run starts.
    const path = value && typeof value === 'object' ? String((value as { path?: unknown }).path ?? '') : '';
    return (
      <input id={id} class={`input${invalid ? ' invalid' : ''}`} value={path} placeholder={t('form.filePath')}
        onInput={(e) => { const p = (e.target as HTMLInputElement).value.trim(); onChange(p ? { path: p } : undefined); }} />
    );
  }
  const ref = value && typeof value === 'object' && 'id' in (value as object) ? (value as FileRef) : undefined;
  const pick = async (f: File | undefined) => {
    if (!f) return;
    if (f.size > FILE_MAX) { setState({ error: t('chat.fileBig', { name: f.name }) }); return; }
    const r: FileRef = { id: newId(), name: f.name, type: f.type || 'application/octet-stream', size: f.size };
    setState({ sending: f.name });
    onChange(undefined);
    let error: string | undefined;
    try { error = await nav.bridge.attach!(r, new Uint8Array(await f.arrayBuffer()), true); } catch (e) { error = String((e as Error)?.message ?? e); }
    setState(error ? { error } : {});
    if (!error) onChange(r);
  };
  return (
    <div class="file-in">
      <label class={`btn${invalid ? ' invalid' : ''}`}>
        {Icon.upload()}{ref ? t('form.fileOther') : t('form.file')}
        <input id={id} type="file" accept={accept} hidden onChange={(e) => void pick((e.target as HTMLInputElement).files?.[0])} />
      </label>
      <span class="row-sub">{state.sending ? t('form.fileSending', { name: state.sending }) : ref ? ref.name : ''}</span>
      {state.error && <span class="err">{state.error}</span>}
    </div>
  );
}

/** A checklist: one row per item (its columns, its link), a tick box each, All / None. */
function Checklist({ f, value, onChange }: { f: AskFieldView; value: number[]; onChange: (v: number[]) => void }) {
  const { t } = useI18n();
  const nav = useNav();
  const items = f.items ?? [];
  const on = new Set(value);
  const toggle = (i: number) => onChange(on.has(i) ? value.filter((x) => x !== i) : [...value, i].sort((a, b) => a - b));
  const tk = items.length ? titleKeyOf(f, items[0]) : undefined;
  const rest = (f.columns ?? []).map((c) => c.key).filter((k) => k !== tk);
  if (!items.length) return <div class="muted">{t('form.noItems')}</div>;
  return (
    <div class="stack" style="gap:6px">
      <div class="ask-bar">
        <span class="muted">{t('form.ticked', { n: value.length, total: items.length })}</span>
        <span>
          <button type="button" class="link" onClick={() => onChange(items.map((_, i) => i).slice(0, f.max ?? items.length))}>{t('form.all')}</button>
          {' · '}
          <button type="button" class="link" onClick={() => onChange([])}>{t('form.none')}</button>
        </span>
      </div>
      <div class="list ask-list">
        {items.map((item, i) => {
          const link = f.linkKey ? safeLink(cell(item, f.linkKey)) : undefined;
          const vals = rest.map((k) => cell(item, k)).filter(Boolean);
          // Short values (company, work type, score) on one line; a long one (a reason) on its own line, clamped.
          const short = vals.filter((v) => v.length <= LONG).join(' · ');
          const long = vals.filter((v) => v.length > LONG);
          return (
            <label class={`row ask-item${on.has(i) ? ' on' : ''}`}>
              <input type="checkbox" checked={on.has(i)} onChange={() => toggle(i)} />
              <span class="row-main">
                <span class="row-title wrap">{cell(item, tk) || t('form.item', { n: i + 1 })}</span>
                {short && <span class="row-sub wrap">{short}</span>}
                {long.map((v) => <Clamp class="row-sub">{v}</Clamp>)}
              </span>
              {link && <button type="button" class="link" onClick={(e) => { e.preventDefault(); void nav.bridge.openLink(link); }}>{t('form.open')}</button>}
            </label>
          );
        })}
      </div>
    </div>
  );
}

/** Links to look at (nothing to answer). */
function Links({ f }: { f: AskFieldView }) {
  const nav = useNav();
  const items = f.items ?? [];
  return (
    <div class="list">
      {items.map((item) => {
        const tk = titleKeyOf(f, item);
        const url = safeLink(cell(item, f.linkKey ?? (typeof item === 'string' ? undefined : 'url')));
        const title = tk ? cell(item, tk) : cell(item);
        return url
          ? <button type="button" class="row" onClick={() => void nav.bridge.openLink(url)}><span class="row-main"><span class="row-title wrap">{title || url}</span></span>{Icon.chevron()}</button>
          : <div class="row"><span class="row-title wrap">{title}</span></div>;
      })}
    </div>
  );
}

function Field({ f, value, onChange, error, runId, ask }: {
  f: AskFieldView; value: unknown; onChange: (v: unknown) => void; error?: string; runId: string; ask: AskState;
}) {
  const { t } = useI18n();
  const id = `ask-${f.name}`;
  const label = f.label ?? f.name;
  const head = (
    <>
      {f.type !== 'confirm' && <label for={id}>{label}{f.required ? '' : f.type === 'links' || f.type === 'checklist' ? '' : ` ${t('setupRun.optional')}`}</label>}
      {f.description && <span class="hint">{f.description}</span>}
    </>
  );
  let input;
  switch (f.type) {
    case 'checklist':
      input = <Checklist f={f} value={Array.isArray(value) ? (value as number[]) : []} onChange={onChange} />;
      break;
    case 'links':
      input = <Links f={f} />;
      break;
    case 'confirm':
      input = (
        <>
          {f.screenshot && ask.hasScreenshot && <Screenshot runId={runId} stepId={ask.stepId} alt={t('form.pageNow')} />}
          <label class="check"><input id={id} type="checkbox" checked={value === true} onChange={(e) => onChange((e.target as HTMLInputElement).checked)} />{label}</label>
        </>
      );
      break;
    case 'choice': {
      const opts = f.options ?? [];
      if (f.multiple) {
        const list = Array.isArray(value) ? (value as string[]) : [];
        input = <div class="stack" style="gap:2px">{opts.map((o) => (
          <label class="check"><input type="checkbox" checked={list.includes(o.value)} onChange={() => onChange(list.includes(o.value) ? list.filter((x) => x !== o.value) : [...list, o.value])} />{o.label ?? o.value}</label>
        ))}</div>;
      } else {
        input = <div class="stack" style="gap:6px">{opts.map((o) => (
          <label class={`choice${value === o.value ? ' on' : ''}`}>
            <input type="radio" name={id} checked={value === o.value} onChange={() => onChange(o.value)} />
            <span class="row-main"><span class="row-title">{o.label ?? o.value}</span></span>
          </label>
        ))}</div>;
      }
      break;
    }
    case 'number':
      input = <input id={id} class={`input${error ? ' invalid' : ''}`} type="number" min={f.min} max={f.max} step={f.step ?? 'any'} value={String(value ?? '')}
        placeholder={f.placeholder} onInput={(e) => onChange((e.target as HTMLInputElement).value)} />;
      break;
    case 'file':
      input = <FileInput id={id} value={value} onChange={onChange} accept={f.accept} invalid={!!error} />;
      break;
    default:
      input = f.multiline
        ? <textarea id={id} class={`input area${error ? ' invalid' : ''}`} rows={4} maxLength={f.maxLength} value={String(value ?? '')} placeholder={f.placeholder} onInput={(e) => onChange((e.target as HTMLTextAreaElement).value)} />
        : <input id={id} class={`input${error ? ' invalid' : ''}`} maxLength={f.maxLength} value={String(value ?? '')} placeholder={f.placeholder} onInput={(e) => onChange((e.target as HTMLInputElement).value)} />;
  }
  return <div class="field">{head}{input}{error && <span class="err">{error}</span>}</div>;
}

let frameSeq = 0;

/** A page Claude made, drawn in the extension's isolated page; answer(value) in it sends the answer. */
function AskPage({ html, onAnswer }: { html: string; onAnswer: (v: unknown) => void }) {
  const nav = useNav();
  const { t } = useI18n();
  let url: string | undefined;
  try { url = nav.bridge.frameUrl?.(); } catch { url = undefined; }
  const id = useMemo(() => `a${++frameSeq}-${Math.random().toString(36).slice(2, 8)}`, []);
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(160);
  const sent = useRef(false);
  const answer = useRef(onAnswer);
  answer.current = onAnswer;
  const send = () => {
    const w = frame.current?.contentWindow;
    if (!w || sent.current) return;
    sent.current = true;
    w.postMessage({ bw: 'html', id, html }, '*');
  };
  useLayoutEffect(() => {
    if (!url) return;
    sent.current = false;
    const onMessage = (e: MessageEvent) => {
      const f = frame.current;
      const d = e.data;
      if (!f || e.source !== f.contentWindow || !d || d.bw !== 'frame') return;
      if (d.ready && d.id == null) send();
      else if (d.id === id && typeof d.height === 'number') setHeight(Math.max(24, Math.min(d.height, 20_000)));
      else if (d.id === id && 'answer' in d) answer.current(d.answer);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [url, id, html]);
  if (!url) return <Note kind="info">{t('form.htmlInPanel')}</Note>;
  return (
    <div class="md-page-view" style={{ maxHeight: `${PAGE_MAX_H}px` }}>
      <iframe ref={frame} src={url} title={t('form.page')} style={{ height: `${height}px` }} onLoad={send} />
    </div>
  );
}

/** The form a run waits on: its fields (or page), Send and Stop. `onRun`: the run as it is after the answer. */
export function AskForm({ run, onRun }: { run: RunState; onRun: (r: RunState) => void }) {
  const nav = useNav();
  const { t } = useI18n();
  const ask = run.ask!;
  const fields = ask.fields ?? [];
  const [values, setValues] = useState<Values>(() => Object.fromEntries(fields.map((f) => [f.name, initial(f)])));
  const [touched, setTouched] = useState(false);
  const [refused, setRefused] = useState<string>();
  const problems = Object.fromEntries(fields.map((f) => [f.name, problem(f, values[f.name], t)]).filter(([, p]) => p));
  const give = async (args: Record<string, unknown>) => {
    setRefused(undefined);
    const r = await nav.bridge.call<ViewPayload>('ui_answer_ask', { runId: run.runId, ...args });
    if (r.isError) { setRefused(r.text); return; }
    if (r.payload && 'run' in r.payload) onRun(r.payload.run);
  };
  const submit = async () => {
    setTouched(true);
    if (Object.keys(problems).length) return;
    await give({ answer: answerOf(fields, values) });
  };
  const left = Math.max(0, ask.untilMs - Date.now());
  return (
    <div class="ask-card stack">
      <div class="stack" style="gap:2px">
        <div class="section-label">{Icon.ask()}{ask.fromClaude ? t('form.fromClaude') : t('form.asks')}</div>
        <div class="row-title wrap ask-title">{ask.title}</div>
        {ask.description && <Clamp class="muted">{ask.description}</Clamp>}
      </div>
      {ask.html
        ? <AskPage html={ask.html} onAnswer={(v) => void give({ answer: v && typeof v === 'object' && !Array.isArray(v) ? v : { value: v } })} />
        : fields.map((f) => (
          <Field key={f.name} f={f} value={values[f.name]} runId={run.runId} ask={ask}
            onChange={(v) => setValues((s) => ({ ...s, [f.name]: v }))}
            error={touched ? problems[f.name] : undefined} />
        ))}
      {refused && <Note kind="bad">{refused}</Note>}
      <div class="ask-bar">
        <span class="muted">{left > 0 ? t('form.timeLeft', { m: Math.max(1, Math.round(left / 60_000)) }) : ''}</span>
        <div class="actions" style="margin:0">
          <AsyncButton ghost onClick={() => give({ stop: true })}>{t('run.stopRun')}</AsyncButton>
          {!ask.html && <AsyncButton primary onClick={submit}>{ask.submitLabel || t('form.send')}</AsyncButton>}
        </div>
      </div>
    </div>
  );
}

/** One answer, short: checklist items by their title, yes / no, a file's name. */
export function answerText(entry: Pick<AskedEntry, 'answer' | 'fields'>, t: T): string {
  const a = entry.answer;
  if (!a) return '';
  const fields = entry.fields ?? [];
  const show = (f: AskFieldView | undefined, v: unknown): string => {
    if (Array.isArray(v)) {
      if (!v.length) return t('form.noneChosen');
      return v.map((x) => (f ? cell(x, titleKeyOf(f, x)) : cell(x))).filter(Boolean).join(', ');
    }
    if (typeof v === 'boolean') return t(v ? 'form.yes' : 'form.no');
    if (v && typeof v === 'object' && 'name' in (v as object)) return String((v as { name: unknown }).name);
    return cell(v);
  };
  const parts = Object.entries(a).map(([k, v]) => {
    const f = fields.find((x) => x.name === k);
    return fields.length <= 1 && f ? show(f, v) : `${f?.label ?? k}: ${show(f, v)}`;
  });
  return parts.join(' · ').slice(0, 500);
}

/** "You answered": each time the run asked the user, with their answer, oldest first. */
export function AskedList({ run }: { run: RunState }) {
  const { t } = useI18n();
  const list = (run.asked ?? []).filter((a) => a.state !== 'waiting');
  if (!list.length) return null;
  return (
    <div class="stack" style="gap:6px">
      <div class="section-label">{Icon.ask()}{t('form.asked')}</div>
      <div class="list">{list.map((a) => {
        const icon = a.state === 'ok' ? <span class="st ok">{Icon.check()}</span> : a.state === 'failed' ? <span class="st bad">{Icon.x()}</span> : <span class="st pending">{Icon.skip()}</span>;
        const outcome = a.state === 'ok' ? answerText(a, t) : a.state === 'failed' ? t('form.noAnswer') : t('form.stopped');
        return (
          <div class="row claude-ask">
            {icon}
            <div class="row-main">
              <span class="row-title wrap">{a.title}</span>
              <Clamp class={`row-sub${a.state === 'failed' ? ' bad' : ''}`}>{outcome}</Clamp>
            </div>
          </div>
        );
      })}</div>
    </div>
  );
}
