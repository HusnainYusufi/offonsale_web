import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Cta } from '@/components/home/cta';
import { Arrow } from '@/components/home/hero';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';
import { TOOLS } from '@/lib/site';

export async function generateMetadata(props: PageProps<'/[locale]/tools'>): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: 'tools' });
  return pageMetadata({ locale: locale as Locale, path: '/tools', title: t('title'), description: t('lead') });
}

export default async function Tools(props: PageProps<'/[locale]/tools'>) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations('tools');
  return (
    <>
      <section className="wrap grid gap-5 pb-12 pt-40">
        <h1 className="text-display" data-reveal>{t('title')}</h1>
        <p className="text-lead max-w-[40rem] text-ink-2" data-reveal>{t('lead')}</p>
      </section>
      <ul className="wrap grid gap-3.5 pb-24 sm:grid-cols-2">
        {TOOLS.map((slug) => (
          <li key={slug} data-reveal>
            <Link href={`/tools/${slug}`} className="grid h-full content-start gap-2 rounded-[1.5rem] border border-line bg-surface p-6 transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1">
              <h2 className="text-card flex items-center justify-between gap-4">{t(`items.${slug}.title`)}<Arrow /></h2>
              <p className="text-ink-2">{t(`items.${slug}.body`)}</p>
            </Link>
          </li>
        ))}
      </ul>
      <Cta />
    </>
  );
}
