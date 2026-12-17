import type { AskFieldView } from '../types.js';
import { Icon, useNav } from '../components.js';
import { cell, safeLink, titleKeyOf } from './shared.js';

/** Links to look at (nothing to answer). */
export function LinksInput({ f }: { f: Pick<AskFieldView, 'items' | 'titleKey' | 'columns' | 'linkKey'> }) {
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
