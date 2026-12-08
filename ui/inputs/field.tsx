// One field of a form the user answers (an Ask step, a question from Claude, a manual step): its label, hint, the
// input of its type (./checklist, ./choice, ./text, ./number, ./confirm, ./file, ./links) and its error. Plus what a
// field starts with, what is wrong with a value, and the answer as the extension takes it.
import type { AskFieldView } from '../types.js';
import { useI18n, type T } from '../i18n.js';
import { ChecklistInput } from './checklist.js';
import { ChoiceInput } from './choice.js';
import { ConfirmInput } from './confirm.js';
import { FileInput } from './file.js';
import { LinksInput } from './links.js';
import { NumberInput } from './number.js';
import { TextInput } from './text.js';

export type Values = Record<string, unknown>;

export function initialValue(f: AskFieldView): unknown {
  if (f.type === 'checklist') return (f.items ?? []).map((_, i) => i).filter(() => f.checked);
  if (f.type === 'confirm') return f.default === true;
  if (f.type === 'choice') return f.multiple ? (Array.isArray(f.default) ? f.default : []) : (f.default ?? '');
  if (f.type === 'number') return f.default ?? '';
  if (f.type === 'text') return f.default ?? '';
  return undefined;
}

/** What is wrong with a value (shown under its field), or nothing. The extension checks the answer again. */
export function fieldProblem(f: AskFieldView, v: unknown, t: T): string | undefined {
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
export function answerOf(fields: AskFieldView[], values: Values): Values {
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

/** A field: label and hint, its input, its error. `shot`: the run's page for a confirm that shows it. */
export function Field({ f, value, onChange, error, shot, idPrefix = 'ask' }: {
  f: AskFieldView; value: unknown; onChange: (v: unknown) => void; error?: string; shot?: { runId: string; stepId: string }; idPrefix?: string;
}) {
  const { t } = useI18n();
  const id = `${idPrefix}-${f.name}`;
  const label = f.label ?? f.name;
  let input;
  switch (f.type) {
    case 'checklist': input = <ChecklistInput f={f} value={Array.isArray(value) ? (value as number[]) : []} onChange={onChange} />; break;
    case 'links': input = <LinksInput f={f} />; break;
    case 'confirm': input = <ConfirmInput id={id} label={label} value={value} onChange={onChange} shot={f.screenshot ? shot : undefined} />; break;
    case 'choice': input = <ChoiceInput id={id} f={f} value={value} onChange={onChange} />; break;
    case 'number': input = <NumberInput id={id} value={value} onChange={onChange} min={f.min} max={f.max} step={f.step} placeholder={f.placeholder} invalid={!!error} />; break;
    case 'file': input = <FileInput id={id} value={value} onChange={onChange} accept={f.accept} invalid={!!error} />; break;
    default: input = <TextInput id={id} value={value} onChange={onChange} placeholder={f.placeholder} multiline={f.multiline} maxLength={f.maxLength} invalid={!!error} />;
  }
  return (
    <div class="field">
      {f.type !== 'confirm' && <label for={id}>{label}{f.required || f.type === 'links' || f.type === 'checklist' ? '' : ` ${t('setupRun.optional')}`}</label>}
      {f.description && <span class="hint">{f.description}</span>}
      {input}
      {error && <span class="err">{error}</span>}
    </div>
  );
}
