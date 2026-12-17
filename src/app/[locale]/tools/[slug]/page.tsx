import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Cta } from '@/components/home/cta';
import { Tool } from '@/components/tools/tool';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';
import { TOOLS, type ToolSlug } from '@/lib/site';

const isTool = (slug: string): slug is ToolSlug => (TOOLS as readonly string[]).includes(slug);

export function generateStaticParams() {
  return TOOLS.map((slug) => ({ slug }));
}

export async function generateMetadata(props: PageProps<'/[locale]/tools/[slug]'>): Promise<Metadata> {
  const { locale, slug } = await props.params;
  if (!isTool(slug)) return {};
  const t = await getTranslations({ locale, namespace: 'tools' });
  return pageMetadata({ locale: locale as Locale, path: `/tools/${slug}`, title: t(`items.${slug}.title`), description: t(`items.${slug}.body`) });
}

export default async function ToolPage(props: PageProps<'/[locale]/tools/[slug]'>) {
  const { locale, slug } = await props.params;
  if (!isTool(slug)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations('tools');
  return (
    <>
      <section className="wrap grid gap-4 pb-10 pt-36">
        <Link href="/tools" className="w-fit font-semibold text-violet-ink">{t('title')}</Link>
        <h1 className="text-display">{t(`items.${slug}.title`)}</h1>
        <p className="text-lead max-w-[42rem] text-ink-2">{t(`items.${slug}.body`)}</p>
      </section>
      <div className="wrap"><Tool slug={slug} /></div>
      <section className="wrap grid max-w-[82rem] gap-3 pb-24 pt-12">
        <h2 className="text-title">{t('how')}</h2>
        <p className="max-w-[62ch] text-ink-2">{t(`items.${slug}.how`)}</p>
      </section>
      <Cta />
    </>
  );
}
