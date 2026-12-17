/**
 * The full legal text. English only: it is the binding version, and the
 * summaries in messages/*.json (`legal`) explain it in each language.
 * Keep the facts in step with the product (docs/zero-knowledge.md, docs/billing.md in the API).
 */
export interface LegalSection {
  id: string;
  h: string;
  p: string[];
  list?: string[];
}

export const UPDATED = new Date('2026-12-17');

export const PRIVACY: LegalSection[] = [
  {
    id: 'scope',
    h: 'Who this policy covers',
    p: [
      'This policy explains how OffOnSale ("we", "us") handles personal data on our website, in the OffOnSale admin and on the stores we host.',
      'If you run a store with us, you are a merchant and we decide how your account data is used. If you shop at a store built on OffOnSale, that merchant decides how your data is used and we process it for them. Please contact the store first about an order.',
    ],
  },
  {
    id: 'merchants',
    h: 'What we collect from merchants',
    p: ['We collect what we need to run your account:'],
    list: [
      'Account details: your name, email address and sign-in records. Passwords are handled by our sign-in service and stored only as a one-way hash.',
      'Store details: store name, country, language, domain, settings, products, pages, themes and files.',
      'Billing details: your plan, invoices and payment references. If you save a card, our payment partner holds it. We keep a token, the card brand, the last four digits and the expiry date.',
      'Connected services: keys for couriers, payment providers and sales channels that you choose to connect. We store them encrypted.',
      'Activity: a log of important changes made by you, your staff and our support team.',
    ],
  },
  {
    id: 'shoppers',
    h: 'What we process about shoppers',
    p: [
      "A shopper's name, phone number, email, address and order note are encrypted in their browser before they reach our database. Only the store's team holds the key. We cannot read these stored details, and we cannot recover them if the store loses both its passphrase and its recovery key.",
      'Some information stays readable to us because the service cannot work without it:',
    ],
    list: [
      'City and country, which delivery prices depend on.',
      'What was ordered, the totals, and the payment and delivery status.',
      'The IP address used for an order, to spot fake orders. It is removed after 30 days.',
      'The email address or phone number needed to send an order message. It is held encrypted for as long as it takes to send the message, then removed.',
    ],
  },
  {
    id: 'use',
    h: 'How we use data',
    p: ['We use personal data to:'],
    list: [
      'provide the service: host stores, take orders, send order messages and book deliveries;',
      'bill your plan and keep the records the law requires;',
      'protect stores and shoppers from fraud, abuse and security threats;',
      'answer your questions and tell you about changes to the service;',
      'fix errors and improve OffOnSale.',
    ],
  },
  {
    id: 'basis',
    h: 'Our legal grounds',
    p: [
      'Where the law asks for a legal ground, we rely on our contract with you, our legitimate interest in running a safe and reliable service, our legal duties, and your consent where we ask for it. You can withdraw consent at any time.',
    ],
  },
  {
    id: 'sharing',
    h: 'Who we share data with',
    p: ['We never sell personal data. We share it only with:'],
    list: [
      'providers that help us run OffOnSale, such as hosting, email delivery and payment partners, and only for that work;',
      'services a merchant connects, such as couriers, payment providers, WhatsApp, Google and Meta, so they can do what the merchant asked for;',
      'authorities, when the law requires it. Encrypted shopper details can be handed over only in encrypted form;',
      'a new owner, if OffOnSale is ever sold or merged. This policy would continue to apply to your data.',
    ],
  },
  {
    id: 'ai',
    h: 'AI features',
    p: [
      'The AI store builder uses your own key from the AI provider you choose. Your browser sends your request straight to that provider, and the key is stored encrypted so that we cannot read it. The provider handles the request under its own privacy policy.',
    ],
  },
  {
    id: 'cookies',
    h: 'Cookies',
    p: [
      'This website uses one cookie, to remember your language. The admin uses cookies to keep you signed in. Stores use cookies for the cart, checkout, sign-in and language.',
      'A merchant can add advertising or analytics tags, such as Google or Meta, to their own store. Those are set by the merchant, and the store should tell its shoppers about them.',
    ],
  },
  {
    id: 'retention',
    h: 'How long we keep data',
    p: [
      'We keep store data for as long as the store has an account with us, including while it is closed for non-payment. After a deletion request we remove it, except records we must keep by law, such as invoices. Copies in backups are removed as those backups expire.',
    ],
  },
  {
    id: 'security',
    h: 'Security',
    p: [
      'We use encryption in transit, separate each store’s data in the database, limit staff access by role and require a second sign-in step for our own team. No service can promise perfect security. If a breach affects you, we will tell you as the law requires.',
    ],
  },
  {
    id: 'transfers',
    h: 'Where data is processed',
    p: [
      'Our providers may process data outside your country. When they do, we take reasonable steps to keep it protected as this policy describes.',
    ],
  },
  {
    id: 'rights',
    h: 'Your rights',
    p: [
      'Depending on where you live, you can ask for a copy of your data, and ask us to correct it, delete it or limit how we use it. Merchants can export products, orders and customers from the admin. To delete a store or an account, ask us and we will confirm that the request comes from its owner.',
      'If you are a shopper, ask the store you bought from. We will help the store answer you.',
    ],
  },
  {
    id: 'children',
    h: 'Children',
    p: ['OffOnSale is a business service for adults. We do not knowingly open accounts for anyone under 18.'],
  },
  {
    id: 'changes',
    h: 'Changes to this policy',
    p: [
      'We will update this page when our practices change, and change the date at the top. If a change matters to you, we will tell you in the admin or by email before it takes effect.',
    ],
  },
];

export const TERMS: LegalSection[] = [
  {
    id: 'agreement',
    h: 'The agreement',
    p: [
      'These terms are the agreement between you and OffOnSale ("we", "us") for using our website, admin, stores and related services. By opening an account you accept them. If you act for a business, you confirm that you are allowed to accept them on its behalf.',
    ],
  },
  {
    id: 'account',
    h: 'Your account',
    p: ['You must be at least 18 and give accurate information. You are responsible for:'],
    list: [
      'keeping your password, passphrase and recovery key safe;',
      'what your staff do with the access you give them;',
      'telling us quickly if you think someone else is using your account.',
    ],
  },
  {
    id: 'vault',
    h: 'Your encryption key',
    p: [
      'Your shoppers’ contact details are locked with a key that only your team holds. If you lose both your passphrase and your recovery key, those details cannot be recovered by anyone, including us. Keep the recovery key somewhere safe.',
    ],
  },
  {
    id: 'trial',
    h: 'Free trial',
    p: [
      'Every new store starts with a 14-day free trial with every feature on. No card is needed. If you choose a plan during the trial, the paid period starts when the trial ends.',
    ],
  },
  {
    id: 'billing',
    h: 'Plans and payment',
    p: ['Current prices and limits are on our pricing page.'],
    list: [
      'Plans are billed monthly, in advance, in Pakistani rupees.',
      'You can pay against an invoice by bank transfer, JazzCash or Easypaisa. Where card payment is available, a saved card is charged automatically.',
      'An upgrade starts when its invoice is paid, and you pay only the difference for the rest of the period. A downgrade starts at your next renewal.',
      'We take no commission on your sales. Payment providers, couriers and other services you connect charge their own fees.',
      'Prices do not include taxes that the law requires us to add.',
      'We will give you at least 30 days’ notice before raising the price of your plan.',
    ],
  },
  {
    id: 'unpaid',
    h: 'If a plan is not paid',
    p: [
      'Your store stays open for 7 days after the trial or paid period ends. After that it closes to shoppers, and some admin features are switched off, until the invoice is paid. Nothing is deleted because of a missed payment.',
    ],
  },
  {
    id: 'cancel',
    h: 'Cancelling and refunds',
    p: [
      'You can stop at any time. There is no minimum term. Your plan runs to the end of the period you have paid for. We do not refund part-used months, unless the law requires it or we close your account without a good reason.',
    ],
  },
  {
    id: 'store',
    h: 'Your store and your customers',
    p: ['You are the seller. Your customers buy from you, not from OffOnSale. You are responsible for:'],
    list: [
      'your products, prices, descriptions and stock;',
      'delivery, returns, refunds and customer service;',
      'taxes, licences and consumer laws that apply to you;',
      'publishing your own privacy, return and delivery policies;',
      'having permission to send marketing messages to your customers.',
    ],
  },
  {
    id: 'rules',
    h: 'What is not allowed',
    p: ['You may not use OffOnSale to:'],
    list: [
      'sell anything illegal, counterfeit, stolen or dangerous;',
      'deceive shoppers, collect payment for orders you do not plan to send, or run scams;',
      'publish content that breaks the law or someone else’s rights;',
      'send spam, or upload harmful code;',
      'attack, overload or try to get around the security of the service;',
      'copy or resell the service without our written agreement.',
    ],
  },
  {
    id: 'content',
    h: 'Who owns what',
    p: [
      'You own your store’s content, products and customer relationships. You give us permission to host, copy and display that content only as needed to run the service.',
      'We own OffOnSale, its software, themes and brand. You may use them while you have an account.',
    ],
  },
  {
    id: 'third-party',
    h: 'Services from others',
    p: [
      'Couriers, payment providers, WhatsApp, advertising channels and AI providers are run by other companies under their own terms. We are not responsible for their service, prices or decisions.',
    ],
  },
  {
    id: 'availability',
    h: 'Availability and changes',
    p: [
      'We work to keep OffOnSale available, but we do not promise that it will never be interrupted. We may change or remove features. If we remove something important to your plan, we will give you reasonable notice.',
    ],
  },
  {
    id: 'suspension',
    h: 'Suspending or closing a store',
    p: [
      'We may suspend or close a store that breaks these terms, puts others at risk, or must be closed by law. Where we can, we will tell you first and give you a chance to fix the problem and export your data.',
    ],
  },
  {
    id: 'tools',
    h: 'Free tools',
    p: [
      'The free tools on this website give estimates from the numbers you enter. They are not financial, tax or legal advice.',
    ],
  },
  {
    id: 'liability',
    h: 'Our responsibility to you',
    p: [
      'The service is provided as it is. As far as the law allows, we are not responsible for lost profits, lost sales, lost data or other indirect losses. Our total responsibility for any claim is limited to what you paid us in the 12 months before it.',
      'Nothing in these terms limits responsibility that the law does not allow us to limit.',
    ],
  },
  {
    id: 'indemnity',
    h: 'Claims about your store',
    p: [
      'If someone makes a claim against us because of what you sell, what you publish or how you treated a customer, you agree to cover our reasonable costs and losses from that claim.',
    ],
  },
  {
    id: 'law',
    h: 'Law and disputes',
    p: [
      'These terms follow the laws of Pakistan, and its courts handle disputes. Please contact us first: most problems can be solved without a court. Consumer rights that apply where you live are not affected.',
    ],
  },
  {
    id: 'changes',
    h: 'Changes to these terms',
    p: [
      'We may update these terms. If a change matters, we will tell you in the admin or by email at least 30 days before it takes effect, unless the law requires it sooner. If you keep using OffOnSale after that, you accept the new terms.',
    ],
  },
];
