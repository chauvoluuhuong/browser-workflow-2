/** A number (kept as typed; the form turns it into a number when it is sent). */
export function NumberInput({ id, value, onChange, min, max, step, placeholder, invalid }: {
  id: string; value: unknown; onChange: (v: string) => void; min?: number; max?: number; step?: number; placeholder?: string; invalid?: boolean;
}) {
  return <input id={id} class={`input${invalid ? ' invalid' : ''}`} type="number" min={min} max={max} step={step ?? 'any'} value={String(value ?? '')}
    placeholder={placeholder} onInput={(e) => onChange((e.target as HTMLInputElement).value)} />;
}
