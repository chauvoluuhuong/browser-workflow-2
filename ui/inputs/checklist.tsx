import type { AskFieldView } from '../types.js';
import { Clamp } from '../components.js';
import { useNav } from '../components.js';
import { useI18n } from '../i18n.js';
import { cell, LONG, safeLink, titleKeyOf } from './shared.js';

/** A checklist: one row per item (its columns, its link), a tick box each, All / None. The value: ticked indexes. */
export function ChecklistInput({ f, value, onChange }: { f: AskFieldView; value: number[]; onChange: (v: number[]) => void }) {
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
