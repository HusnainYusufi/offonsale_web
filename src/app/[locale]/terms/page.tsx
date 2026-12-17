import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { LegalPage } from '@/components/legal/legal-page';
import { TERMS } from '@/content/legal';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata(props: PageProps<'/[locale]/terms'>): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return pageMetadata({ locale: locale as Locale, path: '/terms', title: t('termsTitle'), description: t('termsDescription') });
}

export default async function Terms(props: PageProps<'/[locale]/terms'>) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  return <LegalPage kind="terms" sections={TERMS} />;
}
