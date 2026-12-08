import { useState } from 'preact/hooks';
import type { FileRef } from '../types.js';
import { Icon, useNav } from '../components.js';
import { useI18n } from '../i18n.js';

/** The largest file a field takes (the extension keeps at most this). */
const FILE_MAX = 20 * 1024 * 1024;
const newId = () => `f${(crypto.randomUUID?.() ?? `${Date.now()}${Math.random()}`).replace(/[^A-Za-z0-9]/g, '').slice(0, 30)}`;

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
