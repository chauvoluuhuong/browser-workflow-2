import { Screenshot } from '../components.js';
import { useI18n } from '../i18n.js';

/** Yes or no: a tick box with its question, and the run's page as it is now when `shot` names it. */
export function ConfirmInput({ id, label, value, onChange, shot }: {
  id: string; label: string; value: unknown; onChange: (v: boolean) => void; shot?: { runId: string; stepId: string };
}) {
  const { t } = useI18n();
  return (
    <>
      {shot && <Screenshot runId={shot.runId} stepId={shot.stepId} alt={t('form.pageNow')} />}
      <label class="check"><input id={id} type="checkbox" checked={value === true} onChange={(e) => onChange((e.target as HTMLInputElement).checked)} />{label}</label>
    </>
  );
}
