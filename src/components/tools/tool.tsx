'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import type { ToolSlug } from '@/lib/site';

type Calc = Exclude<ToolSlug, 'whatsapp-link'>;
type Field = 'cost' | 'price' | 'orders' | 'delivery' | 'returnFee' | 'refused' | 'off';
type Values = Record<Field, number>;
type Result = { key: string; value: number; kind: 'money' | 'percent' | 'count' };

const CURRENCIES = ['PKR', 'SAR', 'AED'] as const;

/** Inputs (with a starting value) and the sums for each calculator. */
const CALC: Record<Calc, { fields: Partial<Values>; percent: Field[]; run: (v: Values) => [Result, ...Result[]] }> = {
  'profit-margin': {
    fields: { cost: 1200, price: 2000 },
    percent: [],
    run: ({ cost, price }) => [
      { key: 'profit', value: price - cost, kind: 'money' },
      { key: 'margin', value: price ? (price - cost) / price : 0, kind: 'percent' },
      { key: 'markup', value: cost ? (price - cost) / cost : 0, kind: 'percent' },
    ],
  },
  'cod-returns': {
    fields: { orders: 300, price: 2500, cost: 1400, delivery: 250, returnFee: 150, refused: 20 },
    percent: ['refused'],
    run: ({ orders, price, cost, delivery, returnFee, refused }) => {
      const back = orders * (refused / 100);
      const lost = back * (delivery + returnFee);
      return [
        { key: 'netProfit', value: (orders - back) * (price - cost - delivery) - lost, kind: 'money' },
        { key: 'lost', value: lost, kind: 'money' },
        { key: 'returned', value: back, kind: 'count' },
      ];
    },
  },
  discount: {
    fields: { price: 3000, off: 20, cost: 1800 },
    percent: ['off'],
    run: ({ price, off, cost }) => {
      const sale = price * (1 - off / 100);
      return [
        { key: 'salePrice', value: sale, kind: 'money' },
        { key: 'saved', value: price - sale, kind: 'money' },
        { key: 'profit', value: sale - cost, kind: 'money' },
      ];
    },
  },
};

const input =
  'h-12 w-full rounded-xl border border-line-strong bg-paper px-4 outline-none transition-shadow focus:border-violet focus:shadow-[0_0_0_4px_oklch(0.54_0.24_293/0.15)]';
const panel = 'grid overflow-hidden rounded-[1.5rem] border border-line bg-surface lg:grid-cols-2';

export function Tool({ slug }: { slug: ToolSlug }) {
  return slug === 'whatsapp-link' ? <WhatsAppLink /> : <Calculator slug={slug} />;
}

function Calculator({ slug }: { slug: Calc }) {
  const t = useTranslations('tools');
  const locale = useLocale();
  const { fields, percent, run } = CALC[slug];
  const names = Object.keys(fields) as Field[];
  const [raw, setRaw] = useState<Record<string, string>>(() =>
    Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, String(v)])),
  );
  const [currency, setCurrency] = useState<string>(locale === 'ar' ? 'SAR' : 'PKR');

  const values = Object.fromEntries(
    names.map((k) => [k, Math.min(Math.max(Number(raw[k]) || 0, 0), percent.includes(k) ? 100 : 1e12)]),
  ) as Values;
  const format = ({ value, kind }: Result) =>
    new Intl.NumberFormat(
      `${locale}-PK`,
      kind === 'money'
        ? { style: 'currency', currency, currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 }
        : kind === 'percent'
          ? { style: 'percent', maximumFractionDigits: 1 }
          : { maximumFractionDigits: 0 },
    ).format(value);
  const [main, ...rest] = run(values);

  return (
    <div className={panel}>
      <div className="grid content-start gap-4 p-6 lg:p-8">
        <label className="grid gap-1.5 font-semibold">
          {t('currency')}
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={input}>
            {CURRENCIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        {names.map((k) => (
          <label key={k} className="grid gap-1.5 font-semibold">
            {t(`fields.${k}`)}
            <input
              type="number"
              inputMode="decimal"
              min={0}
              max={percent.includes(k) ? 100 : undefined}
              dir="ltr"
              value={raw[k]}
              onChange={(e) => setRaw({ ...raw, [k]: e.target.value })}
              className={`${input} rtl:text-right`}
            />
          </label>
        ))}
      </div>
      <output className="grid content-center gap-8 bg-night p-6 text-white lg:p-8">
        <span className="grid gap-1">
          <span className="text-white/65">{t(`results.${main.key}`)}</span>
          <span className={`text-[clamp(2.2rem,4vw,3.25rem)] leading-tight font-extrabold tabular-nums ${main.value < 0 ? 'text-[oklch(0.75_0.16_25)]' : ''}`}>
            {format(main)}
          </span>
        </span>
        {rest.map((r) => (
          <span key={r.key} className="flex items-baseline justify-between gap-4 border-t border-white/15 pt-4">
            <span className="text-white/65">{t(`results.${r.key}`)}</span>
            <span className="text-xl font-bold tabular-nums">{format(r)}</span>
          </span>
        ))}
      </output>
    </div>
  );
}

/** Digits with a country code, or null. A Pakistani 03xx number gets its 92. */
function waNumber(raw: string): string | null {
  let d = raw.replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 0x660)).replace(/[۰-۹]/g, (c) => String(c.charCodeAt(0) - 0x6f0));
  d = d.replace(/\D/g, '').replace(/^00/, '');
  if (/^03\d{9}$/.test(d)) d = `92${d.slice(1)}`;
  return /^[1-9]\d{7,14}$/.test(d) ? d : null;
}

function WhatsAppLink() {
  const t = useTranslations('tools');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const number = waNumber(phone);
  const link = number && `https://wa.me/${number}${message.trim() ? `?text=${encodeURIComponent(message.trim())}` : ''}`;
  return (
    <div className={panel}>
      <div className="grid content-start gap-4 p-6 lg:p-8">
        <label className="grid gap-1.5 font-semibold">
          {t('fields.phone')}
          <input type="tel" dir="ltr" autoComplete="tel" placeholder="+92 300 1234567" value={phone} onChange={(e) => { setPhone(e.target.value); setCopied(false); }} className={`${input} rtl:text-right`} />
        </label>
        <label className="grid gap-1.5 font-semibold">
          {t('fields.message')}
          <textarea rows={4} maxLength={1000} value={message} onChange={(e) => { setMessage(e.target.value); setCopied(false); }} className={`${input} h-auto py-3`} />
        </label>
      </div>
      <div className="grid content-center gap-6 bg-night p-6 text-white lg:p-8">
        <p className="text-white/65">{t('results.link')}</p>
        <output dir={link ? "ltr" : undefined} className="text-lg font-bold break-all">{link ?? t('phoneHint')}</output>
        {link && (
          <div className="flex flex-wrap gap-3">
            <button type="button" className="btn btn-primary cursor-pointer" onClick={() => void navigator.clipboard.writeText(link).then(() => setCopied(true), () => undefined)}>
              {copied ? t('copied') : t('copy')}
            </button>
            <a href={link} target="_blank" rel="noreferrer" className="btn bg-white text-ink">{t('open')}</a>
          </div>
        )}
      </div>
    </div>
  );
}
