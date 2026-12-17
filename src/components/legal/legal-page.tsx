import { getLocale, getTranslations } from 'next-intl/server';
import { UPDATED, type LegalSection } from '@/content/legal';
import { COMPANY } from '@/lib/site';

/** Summary in the reader's language, then the full English text with a contents list. */
export async function LegalPage({ kind, sections }: { kind: 'privacy' | 'terms'; sections: LegalSection[] }) {
  const [t, meta, locale] = await Promise.all([getTranslations('legal'), getTranslations('meta'), getLocale()]);
  const summary = t.raw(kind) as { h: string; p: string }[];
  const contact = [COMPANY.legalName, COMPANY.address, COMPANY.email].filter(Boolean);
  return (
    <article className="wrap pb-28 pt-36">
      <header className="grid gap-4 pb-12">
        <h1 className="text-display">{meta(`${kind}Title`)}</h1>
        <p className="text-ink-3">
          {t('updated', { date: new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(UPDATED) })}
        </p>
      </header>
      <section aria-labelledby="summary" className="rounded-[1.5rem] bg-violet-soft p-6 lg:p-8">
        <h2 id="summary" className="text-card pb-5">{t('summary')}</h2>
        <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
          {summary.map((s) => (
            <div key={s.h} className="grid content-start gap-1">
              <dt className="font-bold">{s.h}</dt>
              <dd className="text-[0.95rem] text-ink-2">{s.p}</dd>
            </div>
          ))}
        </dl>
        {locale !== 'en' && <p className="pt-5 text-sm text-ink-3">{t('englishNote')}</p>}
      </section>
      <div lang="en" dir="ltr" className="grid gap-12 pt-14 text-left lg:grid-cols-[15rem_minmax(0,44rem)] lg:gap-20">
        <nav aria-label={t('contents')} className="hidden lg:block">
          <ol className="sticky top-28 grid gap-2 text-sm text-ink-3">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="hover:text-violet-ink">{s.h}</a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="grid gap-10">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="grid scroll-mt-28 gap-3 text-ink-2">
              <h2 className="text-card text-ink">{i + 1}. {s.h}</h2>
              {s.p.map((p) => <p key={p}>{p}</p>)}
              {s.list && (
                <ul className="grid list-disc gap-2 ps-5 marker:text-violet">
                  {s.list.map((l) => <li key={l}>{l}</li>)}
                </ul>
              )}
            </section>
          ))}
          {contact.length > 0 && (
            <section id="contact" className="grid scroll-mt-28 gap-3 text-ink-2">
              <h2 className="text-card text-ink">{sections.length + 1}. Contact us</h2>
              <address className="grid not-italic">
                {contact.map((c) => <span key={c}>{c}</span>)}
              </address>
            </section>
          )}
        </div>
      </div>
    </article>
  );
}
