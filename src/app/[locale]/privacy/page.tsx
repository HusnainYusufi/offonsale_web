import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { LegalPage } from '@/components/legal/legal-page';
import { PRIVACY } from '@/content/legal';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata(props: PageProps<'/[locale]/privacy'>): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return pageMetadata({ locale: locale as Locale, path: '/privacy', title: t('privacyTitle'), description: t('privacyDescription') });
}

export default async function Privacy(props: PageProps<'/[locale]/privacy'>) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  return <LegalPage kind="privacy" sections={PRIVACY} />;
}
