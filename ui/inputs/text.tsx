/** A line of text, or several (`multiline`). */
export function TextInput({ id, value, onChange, placeholder, multiline, maxLength, invalid }: {
  id: string; value: unknown; onChange: (v: string) => void; placeholder?: string; multiline?: boolean; maxLength?: number; invalid?: boolean;
}) {
  const cls = `input${multiline ? ' area' : ''}${invalid ? ' invalid' : ''}`;
  return multiline
    ? <textarea id={id} class={cls} rows={4} maxLength={maxLength} value={String(value ?? '')} placeholder={placeholder} onInput={(e) => onChange((e.target as HTMLTextAreaElement).value)} />
    : <input id={id} class={cls} maxLength={maxLength} value={String(value ?? '')} placeholder={placeholder} onInput={(e) => onChange((e.target as HTMLInputElement).value)} />;
}
