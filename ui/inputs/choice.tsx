import type { AskFieldView } from '../types.js';

/** One of a few options (radio rows), or several (`multiple`: tick boxes). The value: an option's value, or a list. */
export function ChoiceInput({ id, f, value, onChange }: { id: string; f: Pick<AskFieldView, 'options' | 'multiple'>; value: unknown; onChange: (v: unknown) => void }) {
  const opts = f.options ?? [];
  if (f.multiple) {
    const list = Array.isArray(value) ? (value as string[]) : [];
    return <div class="stack" style="gap:2px">{opts.map((o) => (
      <label class="check"><input type="checkbox" checked={list.includes(o.value)} onChange={() => onChange(list.includes(o.value) ? list.filter((x) => x !== o.value) : [...list, o.value])} />{o.label ?? o.value}</label>
    ))}</div>;
  }
  return <div class="stack" style="gap:6px">{opts.map((o) => (
    <label class={`choice${value === o.value ? ' on' : ''}`}>
      <input type="radio" name={id} checked={value === o.value} onChange={() => onChange(o.value)} />
      <span class="row-main"><span class="row-title">{o.label ?? o.value}</span></span>
    </label>
  ))}</div>;
}
