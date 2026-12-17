// "Ask you" (an Ask step, or a question Claude asks while a run woke it): the form the run waits on, and the answers
// given before. The run view draws it while the run's status is `waiting_user`; Send gives the answer with
// ui_answer_ask (the run goes on with it), Stop ends the run. A page Claude made (an html ask) is drawn in the
// extension's isolated page and answers with answer(value); in the chat it can only be answered in the side panel.
// A file field takes a file in the side panel (kept by the extension) and a path on this computer in the chat.
import { useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { ComponentChildren } from 'preact';
import type { AskedEntry, AskFieldView, RunState, ViewPayload } from '../types.js';
import { AsyncButton, Clamp, Icon, Note, useNav } from '../components.js';
import { useI18n, type T } from '../i18n.js';
import { PAGE_MAX_H } from '../markdown.js';
import { answerOf, cell, ConfirmInput, Field, fieldProblem, initialValue, titleKeyOf, type Values } from '../inputs/index.js';

export { FileInput } from '../inputs/index.js';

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

/**
 * The card for what a run needs from the user (an ask, a manual step): a label, the question, more words, the
 * body (fields or a page), a refusal, the time left, and the buttons.
 */
export function AskCard({ label, title, description, children, refused, untilMs, actions }: {
  label: string; title: string; description?: string; children?: ComponentChildren; refused?: string; untilMs?: number; actions: ComponentChildren;
}) {
  const { t } = useI18n();
  const left = untilMs ? Math.max(0, untilMs - Date.now()) : 0;
  return (
    <div class="ask-card stack">
      <div class="stack" style="gap:2px">
        <div class="section-label">{Icon.ask()}{label}</div>
        <div class="row-title wrap ask-title">{title}</div>
        {description && <Clamp class="muted">{description}</Clamp>}
      </div>
      {children}
      {refused && <Note kind="bad">{refused}</Note>}
      <div class="ask-bar">
        <span class="muted">{left > 0 ? t('form.timeLeft', { m: Math.max(1, Math.round(left / 60_000)) }) : ''}</span>
        <div class="actions" style="margin:0">{actions}</div>
      </div>
    </div>
  );
}

/** The form a run waits on: its fields (or page), Send and Stop. `onRun`: the run as it is after the answer. */
export function AskForm({ run, onRun }: { run: RunState; onRun: (r: RunState) => void }) {
  const nav = useNav();
  const { t } = useI18n();
  const ask = run.ask!;
  const fields = ask.fields ?? [];
  const [values, setValues] = useState<Values>(() => Object.fromEntries(fields.map((f) => [f.name, initialValue(f)])));
  const [touched, setTouched] = useState(false);
  const [refused, setRefused] = useState<string>();
  const problems = Object.fromEntries(fields.map((f) => [f.name, fieldProblem(f, values[f.name], t)]).filter(([, p]) => p));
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
  const shot = ask.hasScreenshot ? { runId: run.runId, stepId: ask.stepId } : undefined;
  return (
    <AskCard label={ask.fromClaude ? t('form.fromClaude') : t('form.asks')} title={ask.title} description={ask.description} refused={refused} untilMs={ask.untilMs}
      actions={<>
        <AsyncButton ghost onClick={() => give({ stop: true })}>{t('run.stopRun')}</AsyncButton>
        {!ask.html && <AsyncButton primary onClick={submit}>{ask.submitLabel || t('form.send')}</AsyncButton>}
      </>}>
      {ask.html
        ? <AskPage html={ask.html} onAnswer={(v) => void give({ answer: v && typeof v === 'object' && !Array.isArray(v) ? v : { value: v } })} />
        : fields.map((f) => (
          <Field key={f.name} f={f} value={values[f.name]} shot={shot}
            onChange={(v) => setValues((s) => ({ ...s, [f.name]: v }))}
            error={touched ? problems[f.name] : undefined} />
        ))}
    </AskCard>
  );
}

/**
 * A manual step, drawn as the same card: what to do in Chrome, "I did it" (a confirm), Resume and Stop.
 * Resume goes on only once it is ticked.
 */
export function ManualCard({ run, onRun }: { run: RunState; onRun: (r: RunState) => void }) {
  const nav = useNav();
  const { t } = useI18n();
  const [did, setDid] = useState(false);
  const [touched, setTouched] = useState(false);
  const act = async (tool: string) => {
    const r = await nav.bridge.call<ViewPayload>(tool, { runId: run.runId });
    if (r.payload && 'run' in r.payload) onRun(r.payload.run);
  };
  return (
    <AskCard label={t('manual.label')} title={run.manual!.stepName} description={t('manual.where', { instruction: run.manual!.instruction })}
      actions={<>
        <AsyncButton ghost onClick={() => act('ui_stop_run')}>{t('run.stop')}</AsyncButton>
        <AsyncButton primary onClick={async () => { setTouched(true); if (did) await act('ui_resume_manual'); }}>{t('run.resume')}</AsyncButton>
      </>}>
      <div class="field">
        <ConfirmInput id="manual-done" label={t('manual.done')} value={did} onChange={setDid} />
        {touched && !did && <span class="err">{t('form.mustConfirm')}</span>}
      </div>
    </AskCard>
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
