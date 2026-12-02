/*
 * Todo o texto do site (en-US, regra do projeto: copy em inglês, USD, só cartão).
 * Itens que o Figma marca como HIPÓTESE / PENDENTE receberam valores fictícios com tom final.
 * Procure por "FICTÍCIO" para revisar antes de publicar. Tom (03): sem "cure", "heal", "fix" nem prazo de resultado.
 */

export const PRICE = 'US$29'; // FICTÍCIO — preço pendente de confirmação
export const PRICE_SHORT = '$29';
export const PRICE_CENTS = 'US$29.00';
export const PRICE_A11Y = '29 US dollars';
export const PRODUCT = 'Drop Anchor'; // FICTÍCIO — título de trabalho
export const PRODUCT_SUB = 'A practical guide to stress and burnout recovery';
export const BRAND = 'Ebook Harbor';
export const CONTACT = 'hello@ebookharborhq.com'; // FICTÍCIO — e-mail de contato
export const REFUND_DAYS = 14; // FICTÍCIO — reembolso proposto
export const DISCLAIMER =
  'Educational content only. Not medical or psychological advice, diagnosis or treatment, and it does not replace professional care.';
export const HELP_NUDGE = 'If you need support now, go to Find help.';

export const nav = {
  brand: BRAND,
  links: [
    { href: '#inside', label: 'What’s inside' },
    { href: '#faq', label: 'FAQ' },
  ],
  help: { href: '/help', label: 'Find help' },
  cta: 'Get the guide',
  menu: 'Menu',
  close: 'Close',
  skip: 'Skip to content',
};

export const cta = 'Get the guide and workbook';

export const hero = {
  title: ['You don’t', 'need more', 'willpower.'],
  body: 'You’ll know where you are and what to do next.',
  meta: `${PRICE} · one-time · card · ${REFUND_DAYS}-day refund`,
  photoAlt: 'A woman with short grey-streaked hair resting with her eyes closed, calm, against a deep blue background.',
  photoNote: 'Provisional image', // FICTÍCIO — foto gerada por IA no Figma; trocar por foto licenciada antes de publicar
};

export const signs = {
  eyebrow: 'Does this sound familiar?',
  photoAlt: 'Rain on a window at dusk, with blurred city lights behind the glass.',
  title: 'Tired after sleeping. Behind after working.',
  items: [
    'Sunday evening feels like a deadline.',
    'You wake up tired, even after a full night.',
    'Small tasks take the whole afternoon.',
    'You stopped doing the things that used to refill you.',
  ],
  note: 'These are common signs of work-related exhaustion. They are not a diagnosis — only a professional can give you one.',
};

export type PackItem = { title: string; sub: string; format: string };

export const inside = {
  eyebrow: 'What’s inside',
  photoAlt: 'Hands resting a pen on a closed yellow notebook held on someone’s lap.',
  title: 'One guide to understand. One workbook to decide.',
  guide: {
    name: 'The Guide',
    format: 'PDF + EPUB · ~90 pages',
    items: [
      'What burnout is — and what it isn’t',
      'Why rest alone often doesn’t bring energy back',
      'How to lower the load without quitting everything',
      'When and how to ask for professional help',
    ],
  },
  workbook: {
    name: 'The Workbook',
    format: 'Fillable + printable PDF',
    items: [
      'Energy log — a two-week tide chart for your days',
      'Boundary scripts for work, family and yourself',
      'Return-to-work plan, step by step',
      'Prep sheet for a conversation with a health professional',
    ],
  },
};

export const how = {
  eyebrow: 'How it works',
  photoAlt: 'An open lined notebook with a pen across the page, on a dark wooden table.',
  title: 'Small moves, in order.',
  steps: [
    { n: '01', title: 'Drop anchor', body: 'Stop adding. For one week, only log your energy — no fixing yet.' },
    {
      n: '02',
      title: 'See the load',
      body: 'Read what drains you and what refills you. The tide chart makes it visible.',
    },
    { n: '03', title: 'Set one boundary', body: 'Pick a single script from the workbook and use it once.' },
    {
      n: '04',
      title: 'Plan the way back',
      body: 'Write your return plan — and, if you choose, take the prep sheet to a professional.',
    },
  ],
};

export const isnt = {
  title: 'What this is — and what it isn’t',
  photoAlt: 'A glass cup of tea on a wooden table in front of an open window.',
  is: {
    title: 'It is',
    items: [
      'A practical guide written in plain words',
      'Short exercises for low-energy days',
      'A way to prepare for professional help',
    ],
  },
  not: {
    title: 'It isn’t',
    items: ['Therapy, diagnosis or treatment', 'Emergency or crisis support', 'A promise of results by a date'],
  },
  source: 'The World Health Organization describes burnout as an occupational phenomenon, not a medical condition.',
};

// FICTÍCIO — autor em aberto no 09. Nome e bio são placeholders; nenhuma credencial clínica inventada.
export const author = {
  eyebrow: 'Who wrote it',
  name: 'Maya Ellison',
  bio: 'Maya ran operations teams for twelve years and burned out in 2019. Drop Anchor is the plan she wished she had: what to stop, what to track, and how to ask for help without feeling she had failed.',
  review: 'Clinical review by a licensed professional: pending before launch.',
};

export const pricing = {
  eyebrow: 'Price',
  title: 'One payment. Both books.',
  tagLabel: 'One-time · card only',
  tagSub: `The Guide + The Workbook · ${REFUND_DAYS}-day refund`,
  refund: `${REFUND_DAYS}-day refund, no questions asked. Payments by 2thx, card only, prices in USD.`,
};

export const faq = {
  eyebrow: 'FAQ',
  title: 'Questions, answered plainly',
  items: [
    {
      q: 'Is this therapy?',
      a: 'No. It is educational content. It does not diagnose or treat anything, and it does not replace care from a licensed professional.',
    },
    {
      q: 'What if I’m in crisis right now?',
      a: 'Please don’t start with a book. Go to Find help for emergency numbers and crisis lines, or call your local emergency number.',
    },
    {
      q: 'How much time does it take?',
      a: 'The exercises take 5 to 15 minutes. Most people read the guide over a week and use the workbook for a month — at their own pace.',
    },
    {
      q: 'What formats are the files?',
      a: 'The Guide comes as PDF and EPUB. The Workbook is a fillable PDF you can also print. Your answers stay on your device.',
    },
    {
      q: 'What if it’s not for me?',
      a: `Email ${CONTACT} within ${REFUND_DAYS} days and we refund you in full. No questions asked.`,
    },
  ],
};

export const finalCta = { title: 'Drop anchor. Then decide.', body: 'Small moves, in order.' };

export const footer = {
  legal: [
    { href: '/legal/terms', label: 'Terms' },
    { href: '/legal/privacy', label: 'Privacy' },
    { href: '/legal/refund', label: 'Refund' },
    { href: '/legal/health-disclaimer', label: 'Health disclaimer' },
  ],
  payments: 'Payments by 2thx · card only · prices in USD.',
  copyright: '© 2026 ebookharborhq.com',
};

export const stickyBar = { price: PRICE, cta: 'Get the guide' };

export const checkout = {
  brand: '2thx · Secure checkout',
  back: '← Back to Ebook Harbor',
  order: 'Order',
  body: 'You pay on the secure hosted checkout (2thx · Stripe). Card details never touch this site; the receipt goes to your email.',
  pay: `Pay ${PRICE}`,
  opening: 'Opening secure checkout…',
  terms: ['By paying you agree to the ', 'terms', ' and the ', 'refund policy', '. Card only · USD.'],
  error: 'We couldn’t open the secure checkout. No charge was made — please try again in a moment.',
};

export const paymentFailed = {
  title: 'Payment didn’t go through. No charge was made.',
  retry: 'Try again',
  dismiss: 'Dismiss',
};

export const thanks = {
  eyebrow: 'Order confirmed',
  title: 'You’re in. Start with page one.',
  body: 'We sent the receipt and a sign-in link to your email. When you have ten quiet minutes, open the energy log in the workbook.',
  order: (ref: string) => `Order ${ref}`,
  cta: 'Open my library',
  none: {
    eyebrow: 'No order found',
    title: 'We couldn’t find this order.',
    body: 'If you just paid, check your email for the receipt — or sign in with the email you used at checkout.',
    cta: 'Back to Ebook Harbor',
  },
};

export type LibraryItem = { title: string; sub: string; format: string; action: 'download' | 'open' };

export const access = {
  eyebrow: 'Your library',
  signIn: {
    title: 'Sign in with the email you used at checkout.',
    label: 'Email',
    placeholder: 'you@example.com',
    submit: 'Email me a sign-in link',
    sending: 'Sending…',
    error: 'Enter the email you used at checkout.',
    note: 'No password. The link works once and lasts 24 hours.',
  },
  sent: {
    title: 'Check your inbox.',
    body: (email: string) => `If ${email} has a purchase, a sign-in link is on its way. Open it on this device.`,
    demo: 'Open the demo link',
    other: 'Use a different email',
  },
  expired: {
    title: 'That link has expired.',
    body: 'Sign-in links last 24 hours. Ask for a new one — it takes a few seconds and your purchase is safe.',
    cta: 'Email me a new link',
  },
  empty: {
    title: 'Your files are on the way.',
    body: 'Your payment is still being confirmed by 2thx. This usually takes a minute; this page checks again on its own.',
    checking: 'Checking again in a few seconds…',
  },
  library: {
    title: 'Your library',
    signedIn: (email: string) => `Signed in as ${email} · v1.0 · updated 2026-11-06`, // FICTÍCIO — versão e data
    signOut: 'Sign out',
    preparing: 'Preparing…',
    ready: 'Ready ✓',
    failed: 'No connection — try again',
    actions: { download: 'Download', open: 'Open' },
    items: [
      { title: 'The Guide', sub: 'Start here: chapter 1', format: 'PDF · EPUB', action: 'download' },
      { title: 'The Workbook', sub: 'Fill it on screen or print it', format: 'PDF', action: 'download' },
      { title: 'Energy log (printable)', sub: 'Two weeks, one page', format: 'PDF', action: 'download' },
    ] satisfies LibraryItem[],
    changelog: 'Changelog — v1.0 (2026-11-06): first release.', // FICTÍCIO
  },
};

// A VERIFICAR antes de publicar (09: fontes da página /help, por país). Números públicos conhecidos em 2026-11.
export const help = {
  eyebrow: 'Find help',
  title: 'If you need support now',
  body: 'This guide can wait. If you are in danger or thinking about harming yourself, contact emergency services or a crisis line now.',
  lines: [
    { country: 'United States', line: '988 Suicide & Crisis Lifeline — call or text 988', emergency: '911' },
    { country: 'Canada', line: '9-8-8 Suicide Crisis Helpline — call or text 988', emergency: '911' },
    { country: 'United Kingdom & Ireland', line: 'Samaritans — call 116 123', emergency: '999 (UK) · 112 (IE)' },
    { country: 'Australia', line: 'Lifeline — call 13 11 14', emergency: '000' },
  ],
  elsewhere: 'Somewhere else? Find a free, confidential helpline in your country at findahelpline.com.',
  elsewhereHref: 'https://findahelpline.com',
  professional:
    'Not in crisis, but struggling? A doctor, psychologist or your workplace’s employee assistance program is a good next step. The workbook includes a sheet to prepare that conversation.',
};

export const notFound = {
  eyebrow: '404',
  title: 'This page drifted off.',
  body: 'The link may be old or mistyped.',
  home: 'Back to the harbor',
  help: 'Find help',
};

type LegalDoc = { eyebrow: string; title: string; updated: string; sections: { h: string; p: string }[] };

const UPDATED = 'Last updated November 6, 2026';

// FICTÍCIO — textos legais-modelo; o 09 pede revisão jurídica do aviso de saúde.
export const legal: Record<string, LegalDoc> = {
  '/legal/terms': {
    eyebrow: 'Terms',
    title: 'Terms of sale and use',
    updated: UPDATED,
    sections: [
      {
        h: 'What you are buying',
        p: `${PRODUCT} is a digital product: a guide and a workbook, delivered through your online library.`,
      },
      {
        h: 'Personal license',
        p: 'Your purchase gives you a personal, non-transferable license. Do not resell or republish the files.',
      },
      { h: 'Educational content', p: DISCLAIMER },
      {
        h: 'Payments',
        p: 'Payments are processed by 2thx in US dollars, by card only. We never receive or store your card number.',
      },
      { h: 'Contact', p: `Questions about these terms: ${CONTACT}.` },
    ],
  },
  '/legal/privacy': {
    eyebrow: 'Privacy',
    title: 'Privacy policy',
    updated: UPDATED,
    sections: [
      {
        h: 'What we collect',
        p: 'Your email and name, to deliver the files and send your receipt. Card details stay with our payment processor, 2thx.',
      },
      { h: 'No health data', p: 'The workbook is a file on your device. Nothing you write in it is ever sent to us.' },
      {
        h: 'Analytics',
        p: 'If we measure anything, it is only whether a checkout started and finished — never health information.',
      },
      { h: 'Your rights', p: `Ask for a copy of your data or for its deletion at any time: ${CONTACT}.` },
    ],
  },
  '/legal/refund': {
    eyebrow: 'Refund',
    title: `${REFUND_DAYS}-day refund, no questions asked`,
    updated: UPDATED,
    sections: [
      {
        h: 'How it works',
        p: `Email ${CONTACT} within ${REFUND_DAYS} days of purchase with the email you used at checkout.`,
      },
      { h: 'No interview', p: 'We don’t ask why. You get a confirmation within two business days.' },
      { h: 'Back to your card', p: 'The refund goes back to the same card. It can take 5–10 business days to appear.' },
    ],
  },
  '/legal/health-disclaimer': {
    eyebrow: 'Health disclaimer',
    title: 'This guide does not replace care',
    updated: UPDATED,
    sections: [
      { h: 'Educational only', p: DISCLAIMER },
      {
        h: 'No diagnosis',
        p: 'Nothing on this site or in the files can tell you whether you have burnout, depression, anxiety or any other condition.',
      },
      {
        h: 'No promised results',
        p: 'We do not promise that you will feel better by any date. Recovery is different for every person.',
      },
      {
        h: 'In a crisis',
        p: 'If you are in danger, contact your local emergency number or a crisis line. See Find help.',
      },
    ],
  },
};
