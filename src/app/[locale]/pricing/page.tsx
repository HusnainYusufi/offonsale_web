import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { getLocale, getTranslations, setRequestLocale } from 'next-intl/server';
import { Cta } from '@/components/home/cta';
import { Faq } from '@/components/home/faq';
import { PlanCards } from '@/components/home/plan-cards';
import type { Locale } from '@/i18n/routing';
import { jsonLd, pageMetadata } from '@/lib/seo';
import { PLANS, rupees, SITE_URL, type Feature } from '@/lib/site';

/** The comparison table. A paid feature is ticked per plan; every other row is in all plans. */
const GROUPS: { key: string; rows: string[] }[] = [
  { key: 'store', rows: ['themes', 'designer', 'domain', 'languages', 'import', 'ai'] },
  { key: 'selling', rows: ['cod', 'payments', 'discounts', 'returns', 'drafts', 'abandoned'] },
  { key: 'checkout', rows: ['branding', 'blocks', 'fields', 'rules', 'upsells'] },
  { key: 'customers', rows: ['couriers', 'accounts', 'reviews', 'privacy'] },
  { key: 'growth', rows: ['campaigns', 'channels', 'analytics'] },
  { key: 'help', rows: ['support'] },
];

export async function generateMetadata(props: PageProps<'/[locale]/pricing'>): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return pageMetadata({ locale: locale as Locale, path: '/pricing', title: t('pricingTitle'), description: t('pricingDescription') });
}

export default async function Pricing(props: PageProps<'/[locale]/pricing'>) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const [t, lang] = await Promise.all([getTranslations('pricing'), getLocale()]);
  const start = await getTranslations('start');
  const timeline = start.raw('timeline') as { when: string; what: string }[];
  const promises = t.raw('promises') as { title: string; body: string }[];
  const product = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'OffOnSale',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: SITE_URL,
    offers: PLANS.map((p) => ({
      '@type': 'Offer',
      name: t(`plans.${p.key}.name`),
      price: p.price,
      priceCurrency: 'PKR',
      priceSpecification: { '@type': 'UnitPriceSpecification', price: p.price, priceCurrency: 'PKR', unitText: 'MONTH' },
    })),
  };
  const percent = new Intl.NumberFormat(`${lang}-PK`, { style: 'percent' });
  const cell = (on: boolean) => (
    on ? (
      <svg viewBox="0 0 20 20" role="img" aria-label={t('yes')} className="size-5 text-violet" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m4.5 10.5 3.5 3.5 7.5-8" />
      </svg>
    ) : (
      <span role="img" className="text-ink-4" aria-label={t('no')}>—</span>
    )
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(product)} />
      <section className="relative overflow-hidden pb-20 pt-40">
        <div aria-hidden className="absolute -top-40 start-1/2 -z-10 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,oklch(0.84_0.1_293/0.55),transparent)] blur-2xl" />
        <div className="wrap grid gap-5 pb-16 text-center">
          <p className="eyebrow" data-reveal>{t('eyebrow')}</p>
          <h1 className="text-hero mx-auto max-w-[12ch]" data-reveal>{t('title')}</h1>
          <p className="text-lead mx-auto max-w-[40rem] text-ink-2" data-reveal>{t('lead')}</p>
        </div>
        <div className="wrap">
          <PlanCards />
          <p className="mx-auto max-w-[44rem] pt-10 text-center text-ink-3" data-reveal>{t('trialNote')}</p>
        </div>
      </section>

      <section className="wrap pb-24">
        <ul className="grid gap-3.5 sm:grid-cols-3">
          {promises.map((p) => (
            <li key={p.title} className="grid content-start gap-1.5 rounded-[1.5rem] bg-violet-soft p-6" data-reveal>
              <h2 className="text-card">{p.title}</h2>
              <p className="text-[0.95rem] text-ink-2">{p.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="compare" className="wrap scroll-mt-24 pb-24">
        <h2 className="text-display pb-10" data-reveal>{t('compareTitle')}</h2>
        {/* Scrolls sideways on phones; from md up the plan names stay in view. */}
        <div className="overflow-x-auto md:overflow-visible">
          <table className="w-full min-w-[40rem] table-fixed border-collapse text-start">
            <thead className="bg-paper md:sticky md:top-[4.5rem] md:z-10 md:shadow-[0_-4.5rem_0_var(--color-paper)]">
              <tr className="border-b border-line-strong">
                <th scope="col" className="w-[34%] py-4 text-start text-sm font-bold text-ink-3">{t('feature')}</th>
                {PLANS.map((p) => (
                  <th key={p.key} scope="col" className="px-3 py-4 text-start">
                    <span className="block text-lg font-extrabold">{t(`plans.${p.key}.name`)}</span>
                    <span className="text-sm font-semibold text-ink-3">{rupees(p.price, lang)}{t('perMonth')}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <Row label={t('staffRow')} cells={PLANS.map((p) => (p.staff === null ? t('staffUnlimited') : t('staffLimit', { count: p.staff })))} />
              <Row label={t('productsRow')} cells={PLANS.map((p) => (p.products === null ? t('productsUnlimited') : t('productLimit', { count: p.products })))} />
              <Row label={t('commission')} cells={PLANS.map(() => percent.format(0))} />
            </tbody>
            {GROUPS.map((g) => (
              <tbody key={g.key}>
                <tr>
                  <th scope="colgroup" colSpan={4} className="pb-3 pt-10 text-start text-card">{t(`groups.${g.key}`)}</th>
                </tr>
                {g.rows.map((r) => {
                  const paid = t.has(`features.${r}`);
                  return (
                    <Row
                      key={r}
                      label={t(paid ? `features.${r}` : `rows.${r}`)}
                      cells={PLANS.map((p) => cell(!paid || p.features.includes(r as Feature)))}
                    />
                  );
                })}
              </tbody>
            ))}
          </table>
        </div>
      </section>

      <section className="bg-night py-20 text-white lg:py-24">
        <div className="wrap grid gap-10">
          <h2 className="text-display max-w-[16ch]" data-reveal>{start('timelineTitle')}</h2>
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {timeline.map((s) => (
              <li key={s.when} className="grid content-start gap-2 border-t border-white/20 pt-5" data-reveal>
                <p className="text-card">{s.when}</p>
                <p className="text-white/70">{s.what}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Faq from="pricing.faq" />
      <Cta />
    </>
  );
}

function Row({ label, cells }: { label: string; cells: ReactNode[] }) {
  return (
    <tr className="border-b border-line">
      <th scope="row" className="py-3.5 pe-4 text-start font-semibold">{label}</th>
      {cells.map((c, i) => (
        <td key={i} className="px-3 py-3.5">{c}</td>
      ))}
    </tr>
  );
}
