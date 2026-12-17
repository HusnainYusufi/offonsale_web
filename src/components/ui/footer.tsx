import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { SIGN_IN_URL, TOOLS } from '@/lib/site';
import { Logo } from './logo';

const LANGS: Record<string, string> = { en: 'English', ar: 'العربية', ur: 'اردو' };

export async function Footer() {
  const [t, nav, tools, bento] = await Promise.all([
    getTranslations('footer'),
    getTranslations('nav'),
    getTranslations('tools'),
    getTranslations('bento'),
  ]);
  const cols: { title: string; links: [href: string, label: string][] }[] = [
    {
      title: 'OffOnSale',
      links: [['/about', nav('about')], ['/features', nav('features')], ['/pricing', nav('pricing')], ['/start', nav('start')]],
    },
    {
      title: t('product'),
      links: (['theme', 'checkout', 'returns', 'discounts', 'accounts', 'import'] as const).map((k) => [
        `/features#${k}`,
        bento(`items.${k}.title`),
      ]),
    },
    {
      title: tools('title'),
      links: [...TOOLS.map((s): [string, string] => [`/tools/${s}`, tools(`items.${s}.title`)]), ['/tools', t('allTools')]],
    },
    {
      title: t('support'),
      links: [['/pricing#compare', t('compare')], ['/pricing#faq', t('questions')], [SIGN_IN_URL, nav('signIn')]],
    },
  ];
  const link = 'w-fit text-white/65 transition-colors hover:text-white';
  return (
    <footer className="bg-black text-white">
      <div className="wrap grid gap-12 pb-14 pt-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,3fr)] lg:pt-20">
        <div className="grid content-start gap-4">
          <Logo className="[&_span>span:first-child]:text-white/60" />
          <p className="max-w-[28ch] text-white/65">{t('tagline')}</p>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title} className="grid content-start gap-3 text-[0.95rem]">
              <p className="pb-1 font-bold">{c.title}</p>
              {c.links.map(([href, label]) =>
                href.startsWith('http') ? (
                  <a key={href} href={href} className={link}>{label}</a>
                ) : (
                  <Link key={href} href={href} className={link}>{label}</Link>
                ),
              )}
            </nav>
          ))}
        </div>
      </div>
      <div className="wrap">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 py-7 text-sm text-white/65">
          <Link href="/terms" className="hover:text-white">{t('terms')}</Link>
          <Link href="/privacy" className="hover:text-white">{t('privacy')}</Link>
          {routing.locales.map((l) => (
            <Link key={l} href="/" locale={l} lang={l} className="hover:text-white">{LANGS[l]}</Link>
          ))}
          <p className="md:ms-auto">{t('rights', { year: new Date().getFullYear() })} {t('made')}</p>
        </div>
      </div>
    </footer>
  );
}
