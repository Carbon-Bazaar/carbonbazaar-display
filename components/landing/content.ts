/**
 * All website copy & data. Text follows the approved copy document (November 2026).
 * Do not add claims of tonnes removed or credits issued until the pilot has verified results.
 */

export const SITE_URL = 'https://www.carbonbazaar.co.in';
/** The platform's name; the company is Carbn Bazaar Private Limited (see FOOTER.legalName). */
export const SITE_NAME = 'Carbon Bazaar';

/**
 * Items the copy document marks as [to be confirmed]. Each one stays off the site until it is
 * confirmed in writing: flip it to true here and it appears everywhere it belongs.
 */
const CONFIRMED: Record<
  'governmentOfGoa' | 'startupPromotionCell' | 'dpiitRecognition' | 'goaCollegeOfAgriculture' | 'curchoremMunicipalCouncil',
  boolean
> = {
  governmentOfGoa: true,
  startupPromotionCell: false,
  dpiitRecognition: false,
  goaCollegeOfAgriculture: false,
  curchoremMunicipalCouncil: false,
};

const onlyIf = <T,>(confirmed: boolean, item: T): T[] => (confirmed ? [item] : []);

export const SECTION_IDS = {
  home: 'home',
  backedBy: 'backed-by',
  whatWeDo: 'what-we-do',
  rockWeathering: 'rock-weathering',
  workWithUs: 'how-we-work-with-you',
  learn: 'learn',
  milestones: 'milestones',
  contact: 'contact',
} as const;

export type NavLink = { label: string; id: string } | { label: string; href: string };

/** `id` scrolls to a home page section; `href` opens a page. */
export const NAV_LINKS: NavLink[] = [
  { label: 'What we do', id: SECTION_IDS.whatWeDo },
  { label: 'How we work with you', href: '/work-with-us' },
  { label: 'Learn', href: '/learn' },
  { label: 'About us', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const CONTACT_DETAILS = {
  email: 'info@carbonbazaar.co.in',
  linkedin: 'https://www.linkedin.com/company/carbon-bazaar/',
  linkedinLabel: 'linkedin.com/company/carbon-bazaar',
  location: 'Goa, India',
} as const;

/* ───────────────────────── Home ───────────────────────── */

export const HERO = {
  lines: ['Carbon Removal And Carbon Market Infrastructure For India.', 'Starting In Goa.'],
  description:
    'We are building ways to pull carbon out of the air on Indian farmland, and the tools businesses and governments need to work in India’s new carbon market.',
  primary: 'See our work',
  secondary: 'Talk to us',
  videoSrc: 'https://videos.pexels.com/video-files/1409899/1409899-uhd_2560_1440_25fps.mp4',
} as const;

export interface Supporter {
  name: string;
  detail: string | null;
  logo: SupporterLogo | null;
  initials: string;
}

/**
 * `width` and `height` are the file's own pixels (transparent background). `stripHeight` is the height in
 * px on the home page strip: set per logo so a wide, a square and a tall one carry the same visual weight.
 */
export interface SupporterLogo {
  src: string;
  width: number;
  height: number;
  stripHeight: number;
}

// Logo files: MeitY and Government of Goa from Wikimedia Commons (Ministry_of_Electronics_and_Information_Technology.svg,
// Emblem_of_Goa.svg), FiiRE from its own site (fiire.org.in). Shown unaltered; do not recolour or crop them.
export const SUPPORTERS: Supporter[] = [
  {
    name: 'MeitY',
    detail: 'GENESIS EiR 2.0',
    logo: { src: '/supporters/meity.webp', width: 1000, height: 329, stripHeight: 80 },
    initials: 'MeitY',
  },
  {
    name: 'FiiRE Goa',
    detail: null,
    logo: { src: '/supporters/fiire.webp', width: 776, height: 549, stripHeight: 96 },
    initials: 'FiiRE',
  },
  ...onlyIf<Supporter>(CONFIRMED.governmentOfGoa, {
    name: 'Government of Goa',
    detail: null,
    logo: { src: '/supporters/government-of-goa.webp', width: 443, height: 640, stripHeight: 128 },
    initials: 'Goa',
  }),
  ...onlyIf<Supporter>(CONFIRMED.startupPromotionCell, { name: 'Startup Promotion Cell Goa', detail: null, logo: null, initials: 'SPC' }),
];

export const SUPPORTED_BY_TITLE = 'Supported by';

/** Photographs for the sticky deck, one per chapter. */
export const PLACES = [
  { src: '/images/landing/places/canacona-mangrove.webp', place: 'Canacona', note: 'Coastal mangroves' },
  { src: '/images/landing/places/netravali-cashew.webp', place: 'Netravali', note: 'Cashew plantations' },
  { src: '/images/landing/places/quepem-agroforestry.webp', place: 'Quepem', note: 'Agroforestry' },
] as const;

export const WHAT_WE_DO = {
  title: 'What we do',
  items: [
    {
      id: 'carbon-removal',
      index: '01',
      label: 'Carbon removal',
      art: '/images/landing/art/credit-issuance.webp',
      statement: 'We develop projects that take carbon dioxide out of the air and keep it out for centuries.',
      body: 'Our main project uses crushed steel slag on acidic farmland in Goa (enhanced rock weathering). We also help biochar producers turn their plants into verified carbon removal projects.',
    },
    {
      id: 'carbon-infrastructure',
      index: '02',
      label: 'Carbon infrastructure',
      art: '/images/landing/art/add-plot.webp',
      statement: 'India now has a national carbon market.',
      body: 'We help companies measure their emissions, get ready for their targets under the Carbon Credit Trading Scheme, and plan reductions. We also help governments and towns map and manage their carbon.',
    },
    {
      id: 'education',
      index: '03',
      label: 'Education',
      art: '/images/landing/art/kyc-review.webp',
      statement: 'Carbon markets only work when people understand them.',
      body: 'We run free talks and workshops for colleges, officials and businesses, and publish plain-language guides.',
    },
  ],
} as const;

export const ROCK_WEATHERING = {
  eyebrow: 'Rock weathering in Goa',
  title: 'Turning a steel plant by-product into a soil fix and a carbon sink',
  panels: [
    {
      art: '/images/landing/art/soil-rock.webp',
      body: 'Rocks rich in calcium and magnesium slowly react with carbon dioxide dissolved in rainwater. The carbon ends up as bicarbonate, which washes to rivers and the sea and stays there for thousands of years. Spreading finely crushed material on farmland speeds this up. This is called enhanced rock weathering.',
    },
    {
      art: '/images/landing/art/kyc-land.webp',
      body: 'Goa is a good place to do it. Most of our farmland is acidic laterite, and farmers already spend money on lime to correct it. Steel slag from local plants is rich in calcium silicates, so it can do both jobs: lift soil pH and lock away carbon.',
    },
    {
      art: '/images/landing/art/payment-history.webp',
      body: 'Safety comes first. Steel slag is not classified as hazardous waste in India, but we test slag from every source for heavy metals and leaching before any of it reaches a field. We only work on laterite soils, not on khazan land.',
    },
  ],
  statusLabel: 'Where we are',
  status: `Pilot in preparation${CONFIRMED.goaCollegeOfAgriculture ? ' with Goa College of Agriculture' : ''}.`,
  statusNote: 'The project is designed to meet Isometric’s Enhanced Weathering in Agriculture protocol.',
  cta: { label: 'Partner with us on the pilot', href: '/contact' },
} as const;

export interface WorkTab {
  slug: string;
  tab: string;
  title: string;
  art: string;
  wash: string;
  intro: string;
  offers: { title: string; body: string }[];
  steps: string[];
  status: string;
  cta: { label: string; href: string };
}

export const WORK = {
  title: 'How we work with you',
  text: 'Pick the one that fits you to see what we can do together.',
  offersLabel: 'What we offer',
  stepsLabel: 'How it works',
  statusLabel: 'Where we are',
  teaserCta: 'See what we offer',
};

// Each tab (and the Learn page) has its own painting, used nowhere else on the site: watercolours
// painted from CC0 photos in the WordPress Photo Directory (wordpress.org/photos/photo/<id>): industry, a
// tile factory on the Chaliyar river, Kerala (68667d1c3e); government, Kolhapur Town Hall (4167861aec, the
// flag in the foreground painted out); project developers, logs on red earth (11269ecc5b); farmers, young
// trees on red soil (6186a0abc9); colleges,
// Anna University Coimbatore (311653a5a4); credit buyers, a tractor tilling red soil among coconut
// palms (8096a96a28); Learn, a handwritten notebook (632620a981).
export const WORK_TABS: WorkTab[] = [
  {
    slug: 'industry',
    tab: 'Industry',
    title: 'Industry and exporters',
    art: '/images/work/industry.webp',
    wash: 'wash-sky',
    intro: 'If your plant has an emissions target, or your customers abroad are asking for carbon data, we help you get your numbers right and plan what to do next.',
    offers: [
      { title: 'Emissions accounting', body: 'Scope 1 and 2 inventories, and product carbon footprints for export customers.' },
      { title: 'CCTS readiness', body: 'For plants named under the Carbon Credit Trading Scheme: understanding your target, registering on the national portal, setting up monitoring, and preparing for verification.' },
      { title: 'Reduction planning', body: 'Finding where your emissions come from and what it would cost to cut them.' },
      { title: 'Carbon removal credits', body: 'Sourcing high-quality, verified removals when you need them.' },
    ],
    steps: [
      'A first call to understand your plant, products and customers.',
      'We collect your energy and production data and build your baseline.',
      'You get a clear report: where you stand, what is required, and the options.',
      'If you want, we stay on to support monitoring and reporting.',
    ],
    status: 'We are speaking with industries in Goa about their carbon data and CCTS readiness.',
    cta: { label: 'Talk to us about your plant', href: '/contact?about=industry' },
  },
  {
    slug: 'government',
    tab: 'Government and municipalities',
    title: 'Government and municipalities',
    art: '/images/work/government.webp',
    wash: 'wash-sage',
    intro: 'States, towns and panchayats are setting climate goals. We help turn those goals into projects that can be measured, and where possible, financed.',
    offers: [
      { title: 'Carbon asset mapping', body: 'Finding the projects in your area that can reduce or remove carbon: waste, green cover, energy, farmland.' },
      { title: 'Net zero roadmaps', body: 'Practical plans for panchayats and municipalities, in line with programmes such as Goa’s Net Positive Panchayat initiative.' },
      { title: 'Climate single window', body: 'A single place where companies, farmers and departments can access carbon market information and services, connected to the national system.' },
      { title: 'Green waste to biochar', body: 'Turning garden waste, tree cuttings and drain clearings into biochar, a long-lasting carbon store and a soil improver.' },
      { title: 'Training for officials', body: 'Short sessions on how the Indian carbon market works and what it means for your department.' },
    ],
    steps: [
      'A meeting to understand your goals and current programmes.',
      'We map the carbon opportunities in your area.',
      'We present a plan with priorities, costs and possible funding routes.',
      'We support implementation and reporting.',
    ],
    status: `We are preparing a carbon single window proposal for Goa and are speaking with local bodies${CONFIRMED.curchoremMunicipalCouncil ? ', including Curchorem Municipal Council' : ''}.`,
    cta: { label: 'Request a meeting', href: '/contact?about=government' },
  },
  {
    slug: 'project-developers',
    tab: 'Project developers',
    title: 'Project developers',
    art: '/images/work/project-developers.webp',
    wash: 'wash-sand',
    intro: 'If you produce biochar or want to start a carbon removal project, we help you get from an idea to verified credits, with our technical partners.',
    offers: [
      { title: 'Feasibility', body: 'Checking that your feedstock is eligible, estimating your credits, and choosing the right standard (Puro.earth or Isometric).' },
      { title: 'Registry documents', body: 'Project description, monitoring plan, additionality assessment, environmental and social safeguards.' },
      { title: 'Evidence systems', body: 'Setting up the records verifiers ask for: feedstock sourcing, lab sampling, and proof of where every batch goes.' },
      { title: 'Stakeholder engagement', body: 'Running the local consultation that standards require, in the local language.' },
      { title: 'Buyer introductions', body: 'Connecting your project with buyers once it is on track.' },
    ],
    steps: [
      'Feasibility study for a fixed fee.',
      'Registration and validation support.',
      'Ongoing monitoring and yearly reporting, so your project stays in good standing.',
    ],
    status: 'We are in discussions with biochar developers, including a new plant in Andhra Pradesh.',
    cta: { label: 'Tell us about your project', href: '/contact?about=project-developer' },
  },
  {
    slug: 'farmers',
    tab: 'Farmers and landowners',
    title: 'Farmers and landowners',
    art: '/images/work/farmers.webp',
    wash: 'wash-peach',
    intro: 'If you farm acidic land in Goa, you may be able to join a soil trial that improves your soil and, if the project succeeds, earn a share of carbon income.',
    offers: [
      { title: 'Soil testing', body: 'Before and after testing of your soil, shared with you.' },
      { title: 'Soil improvement', body: 'Applying tested mineral material that works like lime on acidic soils.' },
      { title: 'Carbon income', body: 'Where a project qualifies and credits are sold, landowners receive a share. We will explain the terms clearly before you sign anything.' },
    ],
    steps: [
      'We visit your land and take soil samples.',
      'If your land suits the trial, we agree terms in writing.',
      'Material is applied and the results are monitored.',
      'Results and any income are shared as agreed.',
    ],
    status: 'Our first trial is in preparation. We do not charge farmers anything to take part, and we will never promise payments in advance.',
    cta: { label: 'Register your land', href: '/contact?about=farmer' },
  },
  {
    slug: 'colleges',
    tab: 'Colleges and institutions',
    title: 'Colleges and institutions',
    art: '/images/work/colleges.webp',
    wash: 'wash-sky',
    intro: 'We want more young people to understand carbon markets and see a career in climate, agriculture and allied sectors.',
    offers: [
      { title: 'Talks and workshops', body: 'Free sessions on carbon markets, carbon removal and India’s carbon trading scheme, for students and faculty.' },
      { title: 'Research collaboration', body: 'Joint field trials and studies, such as soil and carbon measurements.' },
      { title: 'Student projects and internships', body: 'Real problems from our projects for final-year projects and internships.' },
      { title: 'CSR-funded pilots', body: 'Companies can fund a pilot with a college and get measured, published results.' },
    ],
    steps: [
      'Tell us what you are looking for.',
      'We agree a date or a project scope.',
      'We deliver, and share materials afterwards.',
    ],
    status: 'We have been invited to speak at colleges in Goa and Andhra Pradesh.',
    cta: { label: 'Invite us to your campus', href: '/learn#invite' },
  },
  {
    slug: 'credit-buyers',
    tab: 'Credit buyers',
    title: 'Credit buyers',
    art: '/images/work/credit-buyers.webp',
    wash: 'wash-sage',
    intro: 'Want high-quality carbon removal from India? Reserve tonnes from our upcoming projects and help bring them to life.',
    offers: [
      { title: 'Pre-purchase', body: 'Commit to buying removals from our Goa rock weathering project before they are delivered. Early buyers help fund the pilot.' },
      { title: 'Verified removals', body: 'Credits are issued only after independent verification under a recognised standard.' },
      { title: 'Full transparency', body: 'Project data, lab results and verification reports shared with buyers.' },
    ],
    steps: [
      'Register your interest with the volume and timeline you have in mind.',
      'We share the project design and expected delivery schedule.',
      'We agree terms, and deliveries follow verification.',
    ],
    status: 'Our first project is in preparation. No credits have been issued yet.',
    cta: { label: 'Register interest', href: '#register-interest' },
  },
];

export const LEARN_TEASER = {
  title: 'Carbon markets, in plain words',
  text: 'India’s carbon market is new, and most people who will work in it have never been taught how it works. We are changing that, one talk and one guide at a time.',
  primary: { label: 'Read the guides', href: '/learn' },
  secondary: { label: 'Invite us to speak', href: '/learn#invite' },
} as const;

export const MILESTONES = {
  title: 'Where we are so far',
  art: '/images/landing/art/my-plots.webp',
  items: [
    'Incorporated in Goa as Carbn Bazaar Private Limited',
    'Top 10 at Converge 2.0, where the idea started',
    'Grant under MeitY GENESIS EiR 2.0, incubated at FiiRE Goa',
    ...onlyIf(CONFIRMED.dpiitRecognition, 'DPIIT recognised startup'),
    'Exhibited at the 9th Asian PGPR International Conference, Goa, October 2026',
    ...onlyIf(CONFIRMED.goaCollegeOfAgriculture, 'Research collaboration with Goa College of Agriculture on rock weathering'),
  ],
};

export const TEAM_TEASER = {
  text: 'Two founders from Goa. Meet them on the About page.',
  names: ['Pranav Premanand Naik', 'Shrinivas Gururaj Inamdar'],
  cta: { label: 'About us', href: '/about' },
} as const;

export const FINAL_CTA = {
  title: 'Let’s build India’s carbon market properly.',
  notes: ['Tell us what you are working on.', 'We reply within two working days.'],
  cta: { label: 'Get in touch', href: '/contact' },
} as const;

/* ───────────────────────── Learn ───────────────────────── */

export const LEARN = {
  title: 'Carbon markets, in plain words',
  intro:
    'India launched its own carbon market in 2023. Factories now have emission targets, and new projects can earn credits. But very few people know how any of it works. These guides are free. Use them, share them, and ask us if something is unclear.',
  art: '/images/learn/notebook.webp',
  guidesLabel: 'Guides',
  guides: [
    {
      id: 'what-is-a-carbon-credit',
      title: 'What is a carbon credit?',
      body: 'A carbon credit represents one tonne of carbon dioxide (or the same warming effect from another greenhouse gas) that was either kept out of the air or taken out of it. A company that buys and retires a credit can count that tonne towards its climate goals. Credits are only trustworthy when an independent auditor has checked the project and a registry tracks each credit, so it cannot be sold twice.',
    },
    {
      id: 'avoiding-vs-removing',
      title: 'Avoiding emissions vs removing carbon',
      body: 'Some credits come from avoiding emissions, for example a solar plant replacing coal power. Others come from removing carbon dioxide that is already in the air and storing it, for example in biochar or through rock weathering. Most of the world’s climate targets will need both, but removals are scarcer and buyers increasingly pay more for them.',
    },
    {
      id: 'carbon-credit-trading-scheme',
      title: 'India’s Carbon Credit Trading Scheme, simply',
      body: 'The Carbon Credit Trading Scheme, 2023 has two parts. In the compliance part, plants in sectors such as steel, cement and aluminium get targets for emissions per tonne of product. Plants that beat their target earn carbon credit certificates; plants that miss it must buy them. In the offset part, projects outside those sectors can earn certificates for approved activities. The Bureau of Energy Efficiency runs the scheme, Grid Controller of India keeps the registry, and certificates are traded on power exchanges under rules set by the Central Electricity Regulatory Commission.',
    },
    {
      id: 'enhanced-rock-weathering',
      title: 'Enhanced rock weathering',
      body: 'When rain falls, it picks up carbon dioxide and becomes slightly acidic. When this water meets rocks rich in calcium or magnesium, the carbon is turned into bicarbonate, which is carried to the sea and stored for thousands of years. Crushing suitable rock or industrial slag and spreading it on farmland speeds up this natural process. On acidic soils it also raises pH, much like lime.',
    },
    {
      id: 'biochar',
      title: 'Biochar',
      body: 'Biochar is made by heating crop waste, wood or other biomass with very little oxygen. Instead of burning away or rotting, much of the carbon is locked into a stable, charcoal-like material that can last for centuries in soil. Used on farms, it can also help soils hold water and nutrients.',
    },
    {
      id: 'how-carbon-removal-is-verified',
      title: 'How carbon removal is verified',
      body: 'Before credits are issued, a project must follow a published method from a standard such as Puro.earth or Isometric. An independent auditor checks the design, the measurements and the evidence. Emissions from running the project are subtracted, along with any carbon that might not stay stored. Only what is left becomes credits.',
    },
  ],
  invite: {
    id: 'invite',
    title: 'Invite us to speak',
    text: 'We give free talks to colleges, government departments, industry groups and farmer organisations. Sessions can be in English, Konkani, Marathi or Hindi.',
  },
} as const;

/* ───────────────────────── Forms ───────────────────────── */

export interface FormField {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'tel' | 'select' | 'textarea';
  required?: boolean;
  options?: { value: string; label: string }[];
  autoComplete?: string;
  /** Spans the full width of the form on larger screens. */
  wide?: boolean;
}

const options = (...labels: string[]) => labels.map((label) => ({ value: label, label }));

// The platform's /api/contact accepts exactly these form and field names: change both together.
const NAME_FIELD: FormField = { name: 'name', label: 'Name', required: true, autoComplete: 'name' };
const ORGANISATION_FIELD: FormField = { name: 'organisation', label: 'Organisation', autoComplete: 'organization' };
const EMAIL_FIELD: FormField = { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' };
const MESSAGE_FIELD: FormField = { name: 'message', label: 'Message', type: 'textarea', required: true, wide: true };

export const FORMS = {
  contact: {
    name: 'contact',
    submit: 'Send message',
    fields: [
      NAME_FIELD,
      ORGANISATION_FIELD,
      EMAIL_FIELD,
      { name: 'phone', label: 'Phone (optional)', type: 'tel', autoComplete: 'tel' },
      {
        name: 'about',
        label: 'I am contacting you about',
        type: 'select',
        required: true,
        wide: true,
        options: [
          { value: 'industry', label: 'Industry' },
          { value: 'government', label: 'Government or municipality' },
          { value: 'project-developer', label: 'Project developer' },
          { value: 'farmer', label: 'Farmer or landowner' },
          { value: 'college', label: 'College or institution' },
          { value: 'credit-buyer', label: 'Credit buyer' },
          { value: 'media', label: 'Media' },
          { value: 'other', label: 'Other' },
        ],
      },
      MESSAGE_FIELD,
    ] as FormField[],
  },
  inviteToSpeak: {
    name: 'invite-to-speak',
    submit: 'Send invitation',
    fields: [
      NAME_FIELD,
      ORGANISATION_FIELD,
      EMAIL_FIELD,
      {
        name: 'audience',
        label: 'Audience type',
        type: 'select',
        required: true,
        options: options('College', 'Government department', 'Industry group', 'Farmer organisation', 'Other'),
      },
      { name: 'people', label: 'Expected number of people' },
      { name: 'dates', label: 'Preferred dates' },
      { name: 'language', label: 'Language', type: 'select', required: true, wide: true, options: options('English', 'Konkani', 'Marathi', 'Hindi') },
      MESSAGE_FIELD,
    ] as FormField[],
  },
  registerInterest: {
    name: 'register-interest',
    submit: 'Register interest',
    fields: [
      NAME_FIELD,
      ORGANISATION_FIELD,
      { ...EMAIL_FIELD, wide: true },
      { name: 'tonnes_per_year', label: 'Approximate tonnes per year' },
      { name: 'delivery_years', label: 'Preferred delivery years' },
      MESSAGE_FIELD,
    ] as FormField[],
  },
} as const;

export const FORM_COPY = {
  sending: 'Sending',
  sent: 'Thank you. Your message has reached us.',
  failed: 'We could not send this just now. You can email it to us instead, with your details already filled in.',
  emailFallback: 'Email this to us',
  selectPrompt: 'Please choose',
} as const;

/* ───────────────────────── Contact ───────────────────────── */

export const CONTACT = {
  title: 'Talk to us',
  text: 'Tell us who you are and what you are working on. We reply within two working days.',
} as const;

/* ───────────────────────── Footer ───────────────────────── */

export const FOOTER = {
  blurb: 'Carbon removal and carbon market infrastructure for India. Starting in Goa.',
  legalName: 'Carbn Bazaar Private Limited',
  links: [{ label: 'Home', id: SECTION_IDS.home }, ...NAV_LINKS] as NavLink[],
};

/* ───────────────────────── About page ───────────────────────── */

// Images on this page are used nowhere else on the site. The hero and the story band are watercolour
// paintings made from photos of Goa, in the style of the site's illustrations: hero after "Sal River in
// Cavelossim, Goa" by Hardeep Asrani (CC0, wordpress.org/photos); band after "Paddy Fields of South Goa"
// by iMahesh (CC BY-SA 4.0, Wikimedia Commons:
// https://commons.wikimedia.org/wiki/File:Paddy_Fields_of_South_Goa.jpg). Closing: "Monsoon view of the Sengottai Gap" by Planemad (CC0).
export const ABOUT = {
  hero: {
    title: 'About us',
    body: 'Our goal is simple: help make Goa India’s first carbon negative state, and show the rest of the country how.',
    cta: { label: 'Get in touch', href: '/contact' },
    art: '/images/about/hero-sal-watercolour.webp',
  },
  story: {
    label: 'Our story',
    photo: '/images/team/founders.webp',
    photoAlt: 'Founders Pranav Naik and Shrinivas Inamdar',
    art: '/images/about/band-dangorim-watercolour.webp',
    paragraphs: [
      'Carbon Bazaar started at the Converge 2.0 competition, where our team reached the top 10 and decided to keep building. We are based in Goa and backed by a MeitY GENESIS grant through FiiRE Goa.',
      'We started out trying to bring small farms into carbon markets, and learned how hard it is to make the numbers work on small plots. That led us to carbon removal methods that can work at farm scale, to the industries that now have emission targets under India’s carbon market, and to the gap in knowledge that holds the whole market back. Our goal is simple: help make Goa India’s first carbon negative state, and show the rest of the country how.',
    ],
  },
  talk: 'Want to talk about carbon, land or partnerships?',
  team: {
    title: 'Team',
    // Square portraits in /public/images/team/ (set `photo: null` to show the placeholder instead).
    members: [
      { name: 'Pranav Naik', role: 'Founder & CEO', education: 'Goa', initials: 'PN', photo: '/images/team/pranav-naik.webp' as string | null },
      { name: 'Shrinivas Inamdar', role: 'Co-founder & COO', education: 'Goa', initials: 'SI', photo: '/images/team/shrinivas-inamdar.webp' as string | null },
    ],
  },
  supporters: {
    title: SUPPORTED_BY_TITLE,
    art: '/images/about/monsoon-paddy.webp',
  },
} as const;

/** The explainer film on the home page (subtitles are part of the picture). */
export const FILM = {
  title: 'Carbon Bazaar in four minutes',
  text: 'Meet Sunita, a farmer in Goa, and see how land can take carbon out of the air.',
  length: '3:55',
  src: '/film/carbon-bazaar-film.mp4',
  poster: '/film/poster.webp',
} as const;
