import { useT } from '../i18n/i18n';
import { AmountText } from './AmountText';

// The two big numbers of Home in ONE white card, side by side with a thin line between them:
// what people owe me (red) and what I owe (dark). A short coloured bar under each, like a dashboard.
export function TotalsCard({ lene, dene }: { lene: number; dene: number }) {
  const { t } = useT();
  const room = '((min(100vw, 480px) - 32px) / 2 - 36px)';
  return (
    <section className="grid grid-cols-2 rounded-card border border-line bg-surface p-3.5 shadow-card" aria-label={`${t('leneHain')} / ${t('deneHain')}`}>
      <div className="min-w-0 pe-3">
        <p className="text-label font-bold text-inkSoft">{t('leneHain')}</p>
        <AmountText amount={lene} size="m" tone="out" room={room} />
        <span aria-hidden="true" className="mt-2 block h-1.5 w-full rounded-pill bg-moneyOutSoft"><span className="block h-full w-2/3 rounded-pill bg-moneyOut" /></span>
      </div>
      <div className="min-w-0 border-s border-line ps-3">
        <p className="text-label font-bold text-inkSoft">{t('deneHain')}</p>
        <AmountText amount={dene} size="m" room={room} />
        <span aria-hidden="true" className="mt-2 block h-1.5 w-full rounded-pill bg-primarySoft"><span className="block h-full w-1/3 rounded-pill bg-primary" /></span>
      </div>
    </section>
  );
}
