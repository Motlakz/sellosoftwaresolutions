// All site copy lives here. Both modes read from this file.
// Personal facts come from Resume.pdf; product facts from each product's live site (read 2026-12-04).

export type Mode = "me" | "studio";

export const PERSON = {
  name: "Motlalepula Sello",
  first: "Motlalepula",
  initials: "MS",
  title: "Full-stack engineer · web, mobile and AI",
  location: "Johannesburg, South Africa · remote",
  email: "motlalepulasello5@gmail.com",
};

export const ORG = {
  name: "Sello Software Solutions",
  short: "Sello",
  founded: "October 2024", // registered Oct 2024; building since Mar 2024
  email: "hello@sellosoftwaresolutions.org", // CONFIRM: taken from design/portfolio.html
};

// Add real profile URLs to show them in the footer. Empty entries are hidden.
export const SOCIALS: { label: string; href: string }[] = [
  { label: "GitHub", href: "" },
  { label: "LinkedIn", href: "" },
  { label: "X", href: "" },
];

export type Brand = { bg: string; ink: string; muted: string; accent: string; accentInk: string; line: string };

export type WebApp = {
  slug: string;
  name: string;
  host: string;
  url: string;
  icon?: string;
  category: string;
  status?: string;
  tagline: string; // the product's own promise
  about: string; // what it does, plainly
  audience: string; // studio: who it's for
  features: string[]; // studio: what it does
  stack: string; // me: how it's built
  built: string[]; // me: what I built
  brand: Brand;
};

const dark = (bg: string, accent: string, accentInk = "#0a0a0a"): Brand => ({
  bg,
  ink: "#f2f4f8",
  muted: "rgba(242,244,248,0.74)",
  accent,
  accentInk,
  line: "rgba(242,244,248,0.14)",
});

export const WEB_APPS: WebApp[] = [
  {
    slug: "paywallparity",
    name: "Paywall Parity",
    host: "paywallparity.com",
    url: "https://paywallparity.com",
    icon: "/work/icons/paywallparity.ico",
    category: "Regional pricing",
    tagline: "One price is not one value.",
    about:
      "Turns one base price into market-by-market prices for Google Play and the App Store, grounded in local purchasing power rather than a blunt currency conversion.",
    audience: "Subscription app teams selling in many countries",
    features: [
      "Proposes prices for 170+ store markets",
      "Every change needs your approval, with a dry run first",
      "Publishes, then reads prices back from the store to verify",
    ],
    stack: "Next.js · RevenueCat · Neon · Cloudflare · Google Play & App Store Connect APIs",
    built: [
      "Built a purchasing-power pricing engine for App Store and Google Play subscriptions",
      "Pulled revenue from RevenueCat to report revenue and ROI per market",
      "Ran it across my own apps to test regional pricing",
    ],
    brand: dark("#0b0c12", "#7b68f5", "#ffffff"),
  },
  {
    slug: "mailpiston",
    name: "MailPiston",
    host: "mailpiston.com",
    url: "https://mailpiston.com",
    icon: "/work/icons/mailpiston.svg",
    category: "Email infrastructure",
    tagline: "Own the inbox. Offload the server.",
    about:
      "Gives every address on every domain you manage a programmable, reply-ready inbox, while proven providers handle SMTP, MX and delivery.",
    audience: "Founders and teams running several domains",
    features: [
      "Receive, route, view and reply across all your domains",
      "Reply from the address you chose, keep private ones private",
      "One flat fee for every domain you own",
    ],
    stack: "Next.js · TypeScript · Vercel",
    built: [
      "Designed the control plane: routing, the canonical record and reply identity",
      "Kept delivery swappable so the transport layer can change without losing history",
      "Built the multi-domain inbox and reply flow end to end",
    ],
    brand: dark("#0c1315", "#f47a45"),
  },
  {
    slug: "getlocalised",
    name: "GetLocalised",
    host: "getlocalised.com",
    url: "https://getlocalised.com",
    icon: "/work/icons/getlocalised.png",
    category: "ASO & localisation",
    tagline: "Native Play Store listings for every market.",
    about:
      "Researches each market, rewrites your listing, screenshots and video in the words people there search, publishes after you approve, and keeps every language in step.",
    audience: "Mobile app developers going international",
    features: [
      "Finds the search terms each market actually uses",
      "A second model checks every draft against store rules",
      "Ship an update in English and the other languages catch up",
    ],
    stack: "Next.js · Neon · Cloudflare · Google Play API · AI models",
    built: [
      "Built a store-listing localisation tool for App Store and Google Play",
      "Paired it with Paywall Parity so pricing and listings move together",
      "Added rule checks, localisation memory and keyword import",
    ],
    brand: {
      bg: "#f6f8f3",
      ink: "#0b100c",
      muted: "rgba(11,16,12,0.7)",
      accent: "#c9ff36",
      accentInk: "#0b100c",
      line: "rgba(11,16,12,0.12)",
    },
  },
  {
    slug: "authenticmrr",
    name: "AuthenticMRR",
    host: "authenticmrr.com",
    url: "https://authenticmrr.com",
    category: "Revenue ledger",
    tagline: "Know exactly what you're earning.",
    about:
      "One reconciled revenue ledger for founders running several web and mobile products. Every number is traced to its source, explained and preserved.",
    audience: "Founders with revenue spread across providers",
    features: [
      "Web and mobile providers in one ledger",
      "Read-only access and isolated workspaces",
      "An audit trail nobody can edit; history is never overwritten",
    ],
    stack: "Next.js · PostgreSQL · webhooks",
    built: [
      "Built webhook ingestion with signature checks and payload normalisation",
      "Reconciled provider totals against the ledger, explaining each gap",
      "Sealed stored credentials with AES-256-GCM",
    ],
    brand: dark("#050506", "#3bff7e"),
  },
  {
    slug: "newsletternameideas",
    name: "NewsletterNameIdeas",
    host: "newsletternameideas.com",
    url: "https://newsletternameideas.com",
    icon: "/work/icons/newsletternameideas.png",
    category: "Naming tool",
    tagline: "The name your readers remember.",
    about:
      "Generates distinctive names for your newsletter in seconds, then checks the domain, social handles and search potential of the ones you like.",
    audience: "Writers starting a newsletter",
    features: [
      "Templates for alliteration, nouns, wordplay and emoji",
      "Domain and social handle checks",
      "SEO analysis for each name",
    ],
    stack: "Next.js · AI generation · Vercel",
    built: [
      "Built the generator, its templates and the favourites shortlist",
      "Added domain, handle and SEO checks beside each name",
      "Shipped it as a free tool with fast, cached results",
    ],
    brand: dark("#0a0e1f", "#a46cf0", "#ffffff"),
  },
];

export type MobileApp = {
  slug: string;
  name: string;
  line: string;
  url: string;
  shot: string;
  icon: string;
  bezel?: boolean; // screenshot already includes a device frame
  brand: { bg: string; ink: string; accent: string };
};

export const MOBILE_APPS: MobileApp[] = [
  {
    slug: "speakdiary",
    name: "SpeakDiary",
    line: "A voice journal with prompts, goals and letters to your future self.",
    url: "https://speakdiary.com",
    shot: "/work/mobile/speakdiary.jpg",
    icon: "/work/icons/speakdiary.png",
    brand: { bg: "#f4ecfb", ink: "#2a1840", accent: "#b44bd8" },
  },
  {
    slug: "bellyclock",
    name: "BellyClock",
    line: "An AI fasting coach with a daily rhythm you can follow.",
    url: "https://bellyclock.com",
    shot: "/work/mobile/bellyclock.jpg",
    icon: "/work/icons/bellyclock.png",
    brand: { bg: "#1a0f2e", ink: "#f4efff", accent: "#8b6cff" },
  },
  {
    slug: "gutscribe",
    name: "GutScribe",
    line: "An IBS companion that finds your likely food triggers.",
    url: "https://gutscribe.com",
    shot: "/work/mobile/gutscribe.jpg",
    icon: "/work/icons/gutscribe.png",
    brand: { bg: "#f6efe4", ink: "#2b1f17", accent: "#d0643f" },
  },
  {
    slug: "pillbird",
    name: "PillBird",
    line: "Medication tracking with partner sharing and gentle nudges.",
    url: "https://pillbird.com",
    shot: "/work/mobile/pillbird.jpg",
    icon: "/work/icons/pillbird.png",
    brand: { bg: "#fbf0ec", ink: "#3a1824", accent: "#e5486f" },
  },
  {
    slug: "heartloopai",
    name: "Heart Loop",
    line: "Rituals, couple games and date ideas for two.",
    url: "https://heartloopai.com",
    shot: "/work/mobile/heartloopai.png",
    icon: "/work/icons/heartloopai.png",
    brand: { bg: "#fff1ec", ink: "#2a2440", accent: "#e0457b" },
  },
  {
    slug: "soothbox",
    name: "SoothBox",
    line: "Check in, breathe through the hard bits and talk it over with Mo.",
    url: "https://soothbox.com",
    shot: "/work/mobile/soothbox.jpg",
    icon: "/work/icons/soothbox.svg",
    bezel: true,
    brand: { bg: "#ffeadc", ink: "#1b1640", accent: "#ff6a3d" },
  },
  {
    slug: "aurasage",
    name: "AuraSage",
    line: "A small daily deck of affirmations you can believe.",
    url: "https://getaurasage.com",
    shot: "/work/mobile/aurasage.png",
    icon: "/work/icons/aurasage.png",
    brand: { bg: "#ece6d6", ink: "#171c17", accent: "#5f7f5a" },
  },
  {
    slug: "quizbud",
    name: "QuizBud",
    line: "Friendship quizzes and BFF tests for the group chat.",
    url: "https://aifriendshipquiz.com",
    shot: "/work/mobile/quizbud.jpg",
    icon: "/work/icons/quizbud.png",
    bezel: true,
    brand: { bg: "#fff3e3", ink: "#2d2a33", accent: "#ff7a45" },
  },
  {
    slug: "lovetestai",
    name: "LoveTestAI",
    line: "A love compatibility test by name, birthdate, zodiac and numerology.",
    url: "https://lovetestai.com",
    shot: "/work/mobile/lovetestai.jpg",
    icon: "/work/icons/lovetestai.png",
    brand: { bg: "#140a1c", ink: "#fbeef6", accent: "#ff4d8d" },
  },
];

export const GAMES = [
  {
    name: "Slush Rush",
    url: "https://slushrush.vercel.app",
    art: "/work/games/slushrush.jpg",
    status: "Soon on Google Play",
    line: "A retro soda-fountain rush. Pull the lever, taste the flavours and mind the counter.",
    brand: { bg: "#fff4e0", ink: "#1e2742", accent: "#e23b54" },
  },
  {
    name: "Rapid Slush",
    url: "https://rapidslush.vercel.app",
    art: "/work/games/rapidslush.jpg",
    status: "Free on Android",
    line: "Hold a tap, let go on the line and serve the order before the belt moves. 130 levels on two machines.",
    brand: { bg: "#fff6e5", ink: "#4a0e33", accent: "#ff4d8d" },
  },
];

export const ALL_APP_NAMES = [...WEB_APPS.map((a) => a.name), ...MOBILE_APPS.map((a) => a.name)];
export const PRODUCT_COUNT = WEB_APPS.length + MOBILE_APPS.length;

/* ---------- Me: from Resume.pdf ---------- */

export type Role = { role: string; org: string; when: string; where: string; metrics?: { n: string; l: string }[]; points: string[] };

export const EXPERIENCE: Role[] = [
  {
    role: "Founding Full-Stack Engineer",
    org: "Sello Software Solutions",
    when: "Mar 2024 – now",
    where: "Remote",
    metrics: [
      { n: "12+", l: "products end to end" },
      { n: "2,000+", l: "sign-ups" },
      { n: "4★", l: "average rating" },
      { n: "−20%", l: "downtime" },
    ],
    points: [
      "Designed, built and ran 12+ web and mobile products end to end, including six SaaS platforms.",
      "Built horizontally scaled real-time infrastructure on Node.js, ws and Redis: cross-instance broadcasting over Pub/Sub, presence tracking, Streams for event history, token-bucket rate limiting and JWT/Clerk auth.",
      "Engineered an event-driven webhook pipeline for six payment providers (Stripe, Paddle, Razorpay, LemonSqueezy, Chargebee, Shopify) with signature verification, payload normalisation, orchestrated retries and AES-256-GCM encryption of stored secrets.",
      "Split systems into independently deployed services, such as a standalone Express ingestion service on Render beside a Next.js API and dashboard on Vercel.",
      "Shipped generative AI on Gemini, OpenAI and Anthropic behind a server-side proxy, with provider failover, cost-tiered model routing and per-feature daily request caps.",
      "Built data pipelines on PostgreSQL (Neon, Supabase) with Drizzle: raw event logs, aggregate rollups refreshed by scheduled jobs, sample-size gating and PII-free logging by design.",
      "Built React Native and Expo apps with local-first storage (SQLite, WatermelonDB), Firestore sync, RevenueCat subscriptions, on-device photo parsing and Whisper transcription.",
      "Owned production end to end, tracing issues across clients, services and databases through logs and crash reports to root cause.",
      "Fixed hard mobile defects at the root, including Android native-object lifecycle crashes in audio recording and timer drift from platform polling.",
      "Ran the full lifecycle on every product: requirements and specs, build, testing, deployment and iteration on user feedback.",
      "Own customer support for every product: reproduce the problem, gather logs and crash reports, query the database, fix the root cause and follow up with the customer.",
      "Turned feedback and recurring tickets into fixes and features, and built in-app feedback collection and review-prompt flows.",
      "Troubleshoot payment and subscription issues across Stripe, Paddle, LemonSqueezy and RevenueCat, including webhook delivery and signature failures.",
    ],
  },
  {
    role: "Ruby on Rails Engineer",
    org: "Kodeco",
    when: "Mar 2023 – Sep 2023",
    where: "Remote",
    metrics: [{ n: "+5%", l: "app efficiency" }],
    points: [
      "Developed enterprise features, including custom learning paths and assignments, on Rails MVC and PostgreSQL.",
      "Ran testing in staging and production and shipped bug fixes across the web app and database.",
      "Worked across Linux, Docker, PgAdmin, HTML, SCSS, JavaScript and Ruby on Rails.",
      "Integrated new software components that improved end-user productivity and application efficiency by 5%.",
      "Provided round-the-clock technical support through HubSpot, resolving complex customer issues while keeping satisfaction high.",
    ],
  },
  {
    role: "Customer Success Engineer",
    org: "Kodeco",
    when: "Sep 2022 – Mar 2023",
    where: "Remote",
    metrics: [{ n: "93%", l: "monthly CSAT" }],
    points: [
      "Shipped front-end code changes from design specs, improving site functionality and UI.",
      "Partnered with engineering and design to find, troubleshoot and resolve website issues, then shipped front-end fixes myself.",
      "Ran needs assessments for prospective and existing customers and delivered tailored solutions.",
      "Led project planning and evaluation in Jira, keeping work to standard and on schedule.",
      "Achieved 93% monthly customer satisfaction on technical enquiries.",
    ],
  },
  {
    role: "Customer Experience Specialist",
    org: "Kodeco",
    when: "Mar 2022 – Sep 2022",
    where: "Remote",
    metrics: [{ n: "~100", l: "requests a day" }],
    points: [
      "Resolved about 100 customer requests a day by email and chat, consistently rated five stars.",
      "Logged and categorised member issues in HubSpot to surface recurring patterns for product decisions.",
      "Coordinated with internal teams over Slack and Zoom for smooth member experiences.",
      "Supported the rollout of new tools to improve the customer experience.",
    ],
  },
  {
    role: "Customer Happiness Agent",
    org: "Your Year of Miracles",
    when: "Nov 2021 – Feb 2023",
    where: "Remote · seasonal",
    points: [
      "Provided technical product support across LiveChat, TeamworkDesk, Slack and email.",
      "Escalated complex issues to product teams with the context needed to resolve them quickly.",
      "Stayed calm and professional with frustrated customers.",
    ],
  },
  {
    role: "Customer Service Agent",
    org: "Greenville Ventures",
    when: "Sep 2020 – Jan 2021",
    where: "Remote · freelance",
    points: [
      "Supported customers through Gorgias, Agorapulse, Facebook Business Manager and email.",
      "Acted as the link between clients and product teams, routing complex concerns to the right department.",
    ],
  },
];

export const TOOLBOX = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "SQL", "Ruby"] },
  { group: "Front end & mobile", items: ["React", "Next.js", "React Native", "Expo", "Expo Router", "Tailwind CSS", "shadcn/ui", "Zustand", "Framer Motion"] },
  { group: "Back end", items: ["Node.js", "Express", "REST APIs", "WebSockets", "Redis Pub/Sub & Streams", "Inngest", "Vercel Cron", "Ruby on Rails"] },
  { group: "Data", items: ["PostgreSQL", "Neon", "Supabase", "Drizzle", "SQLite", "WatermelonDB", "Firestore"] },
  { group: "AI", items: ["Gemini", "OpenAI", "Anthropic", "Whisper", "provider failover", "cost-tiered routing", "Claude Code"] },
  { group: "Payments", items: ["DodoPayments", "Creem", "RevenueCat", "Stripe", "Paddle", "LemonSqueezy", "Razorpay", "Chargebee", "Shopify"] },
  { group: "Cloud & infra", items: ["Vercel", "Cloudflare", "Render", "Firebase", "Docker", "Linux", "Google APIs"] },
  { group: "Support & delivery", items: ["HubSpot", "Jira", "LiveChat", "TeamworkDesk", "Gorgias", "Slack", "Zoom", "Git"] },
  { group: "Auth & security", items: ["JWT", "Clerk", "Firebase Auth", "better-auth", "AES-256-GCM", "token-bucket rate limiting", "PII-safe logging"] },
];

export const EDUCATION = [
  { what: "Full Stack JavaScript", where: "The Odin Project", when: "2020 – 2025" },
  { what: "High School Diploma", where: "Westonaria High School", when: "2012 – 2016" },
];


/* ---------- Studio ---------- */

export const SERVICES = [
  {
    title: "Web apps & SaaS",
    body: "Products with accounts, billing and dashboards, built on Next.js and PostgreSQL.",
    tags: ["Next.js", "DodoPayments", "Creem"],
  },
  {
    title: "Mobile apps",
    body: "iOS and Android from one Expo codebase, with subscriptions and offline-first data.",
    tags: ["Expo", "RevenueCat", "SQLite"],
  },
  {
    title: "AI features",
    body: "Voice, photo and text features on Gemini, OpenAI and Anthropic, with failover and cost caps.",
    tags: ["Gemini", "OpenAI", "Anthropic"],
  },
  {
    title: "Launch & growth",
    body: "Store listings in every language, regional pricing and the analytics to see what works.",
    tags: ["ASO", "Pricing", "Analytics"],
  },
];

export const PROCESS = [
  { n: "01", title: "Scope", body: "A short call, then a written plan: what ships first and what it costs." },
  { n: "02", title: "Design", body: "Screens you can click through before the real build starts." },
  { n: "03", title: "Build", body: "A working build early, and a fresh one each time something lands." },
  { n: "04", title: "Launch & run", body: "Store listings, pricing, analytics and updates after release day." },
];

/* ---------- Per-mode copy ---------- */

type Copy = {
  metaTitle: string;
  eyebrow: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  workKicker: string;
  workTitle: string;
  mobileTitle: string;
  gamesTitle: string;
  contactKicker: string;
  contactTitle: string;
  contactBody: string;
  emailLabel: string;
  email: string;
  topics: string[];
  nav: { label: string; href: string }[];
  cta: { label: string; href: string };
};

export const COPY: Record<Mode, Copy> = {
  me: {
    metaTitle: `${PERSON.name} — full-stack engineer`,
    eyebrow: PERSON.location,
    primary: { label: "See my work", href: "#work" },
    secondary: { label: "Get in touch", href: "#contact" },
    workKicker: "Selected work",
    workTitle: "Web products I designed, built and run.",
    mobileTitle: "Mobile apps I've shipped to the stores.",
    gamesTitle: "Two arcade games, built for Android.",
    contactKicker: "Get in touch",
    contactTitle: "Hiring, or building something?",
    contactBody: "Email is the quickest way to reach me. Tell me about the role or the product and where you're stuck.",
    emailLabel: "Email me",
    email: PERSON.email,
    topics: ["A full-time role", "Contract work", "A product idea", "Just saying hi"],
    nav: [
      { label: "Work", href: "#work" },
      { label: "Experience", href: "#experience" },
      { label: "Contact", href: "#contact" },
    ],
    cta: { label: "Hire me", href: "#contact" },
  },
  studio: {
    metaTitle: `${ORG.name} — small software, made with care`,
    eyebrow: `Software studio · est. ${ORG.founded}`,
    primary: { label: "View the portfolio", href: "#products" },
    secondary: { label: "Start a project", href: "#contact" },
    workKicker: "Web products",
    workTitle: "Tools for people who sell software.",
    mobileTitle: "Everyday apps in your pocket.",
    gamesTitle: "Two slushy arcade games.",
    contactKicker: "Enquiries",
    contactTitle: "Work with Sello Software Solutions.",
    contactBody: "For client projects, partnerships, press or product support, email us and tell us what you need. Every message is read by the people who build the products.",
    emailLabel: "Email us",
    email: ORG.email,
    topics: ["New project", "Feedback on a product", "Report a bug", "Press"],
    nav: [
      { label: "Company", href: "#company" },
      { label: "Products", href: "#products" },
      { label: "Services", href: "#services" },
      { label: "Contact", href: "#contact" },
    ],
    cta: { label: "Start a project", href: "#contact" },
  },
};

// Colours handed to the ReactBits canvases (CSS tokens live in globals.css).
export const FX: Record<Mode, { spot: string; spark: string[] }> = {
  me: { spot: "rgba(109, 61, 242, 0.12)", spark: ["#6d3df2", "#d946ef", "#a78bfa"] },
  studio: { spot: "rgba(29, 43, 100, 0.1)", spark: ["#1d2b64", "#2563eb", "#60a5fa"] },
};

/* ---------- Me: build notes (Resume.pdf, Projects) ---------- */
export const PROJECTS = [
  {
    name: "GutScribe",
    kind: "IBS health companion · mobile",
    stack: ["React Native", "Expo", "SQLite", "Drizzle", "Gemini", "OpenAI", "RevenueCat"],
    notes: [
      "An explainable, offline-first rules engine that links meals, symptoms, sleep and stress to likely triggers, with the evidence behind each.",
      "Clinician-ready PDF reports, CSV export and durable encrypted share links.",
      "Generative AI scoped to photo and voice meal parsing through a server proxy, with per-feature daily caps.",
    ],
  },
  {
    name: "Quollie",
    kind: "AI sales automation · web",
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Redis", "WebSockets"],
    notes: [
      "Lead capture, bookings, email campaigns, lead scoring and revenue analytics on a horizontally scaled real-time backend.",
      "A state-machine conversation orchestrator with deterministic intent detection.",
      "Multi-tenant auth mapping Firebase UIDs to PostgreSQL UUIDs.",
      "On the front end, an AI customer assistant that captures contact details, filters requests and routes people to the right help.",
    ],
  },
  {
    name: "Universal Webhooks",
    kind: "Event ingestion platform · web",
    stack: ["Node.js", "Express", "Next.js", "Neon", "Drizzle", "Inngest", "Redis"],
    notes: [
      "Built after troubleshooting failed payment events across providers: one endpoint that detects the provider, verifies signatures and normalises payloads.",
      "Ingestion on Express (Render) split from the Next.js API and dashboard, with Inngest retries and live streaming over Redis Pub/Sub.",
    ],
  },
  {
    name: "SpeakDiary",
    kind: "Voice journaling · mobile and web",
    stack: ["React Native", "Expo", "WatermelonDB", "Firestore", "Whisper", "RevenueCat"],
    notes: [
      "Local-first journaling on WatermelonDB with Firestore sync and Whisper transcription.",
      "Fixed an Android native-object crash in audio recording with a hook-based recorder, and decoupled the timer from audio polling.",
    ],
  },
  {
    name: "BellyClock",
    kind: "AI fasting coach · mobile and web",
    stack: ["React Native", "Expo", "Next.js", "Gemini"],
    notes: [
      "Gemini as the primary model, with OpenAI and Anthropic as failovers.",
      "Specified a v2 across 11+ modules: AI coaching, wellness check-ins, a journal with PDF export and family dashboards.",
    ],
  },
  {
    name: "Paywall Parity",
    kind: "Regional pricing for app stores · web",
    stack: ["Next.js", "RevenueCat", "Neon", "Cloudflare", "Google Play API", "App Store Connect API"],
    notes: [
      "Purchasing-power pricing for App Store and Google Play subscriptions, with revenue and ROI reporting.",
      "Used across my own apps to test regional pricing.",
    ],
  },
  {
    name: "SignalProof",
    kind: "Product intelligence · web",
    stack: [],
    notes: [
      "Unifies support tickets, customer feedback, feature requests and a public roadmap in one place.",
      "Makes recurring issues visible to product and engineering, so the loudest problems get fixed first.",
    ],
  },
  {
    name: "GetLocalised",
    kind: "Store-listing localisation · web",
    stack: ["Next.js", "Neon", "Cloudflare", "Google Play API"],
    notes: ["An App Store and Google Play listing localisation tool that pairs with Paywall Parity's regional pricing."],
  },
];

/** Which of my projects use a tool (derived from PROJECTS and EXPERIENCE). */
export function usedIn(tool: string): string[] {
  const out = PROJECTS.filter((p) => p.stack.some((s) => s.toLowerCase() === tool.toLowerCase())).map((p) => p.name);
  if (["Ruby on Rails", "Ruby", "PostgreSQL", "Docker"].includes(tool)) out.push("Kodeco");
  return out;
}

/* ---------- Studio: formal company profile ---------- */
export const COMPANY = {
  statement:
    "Sello Software Solutions designs, builds and operates its own software products, and builds web and mobile products for clients. Every product is run in-house after launch: support, payments, analytics and updates.",
  facts: [
    { k: "Registered name", v: "Sello Software Solutions" },
    { k: "Registered", v: "October 2024" },
    { k: "Building since", v: "March 2024" },
    { k: "Based in", v: "Johannesburg, South Africa · remote" },
    { k: "Focus", v: "Own software products and client builds" },
    { k: "Platforms", v: "Web, iOS and Android" },
  ],
  principles: [
    { t: "Each product does one job well", b: "Narrow scope, finished properly, then kept running." },
    { t: "Operated after launch", b: "Support, billing, analytics and updates stay with the team that built it." },
    { t: "Built to be trusted", b: "Encrypted secrets, read-only integrations and privacy-safe logging by default." },
  ],
};

export type Sector = { id: string; title: string; blurb: string };
export const SECTORS: Sector[] = [
  { id: "tools", title: "Software & growth tools", blurb: "Pricing, localisation, revenue and email for teams that sell software." },
  { id: "health", title: "Health & wellbeing", blurb: "Everyday apps for fasting, gut health, medication, calm and reflection." },
  { id: "social", title: "Relationships & social", blurb: "Light, shareable apps for couples and friends." },
  { id: "games", title: "Games", blurb: "Casual arcade games for Android." },
];

export type CatalogueItem = { name: string; line: string; url: string; icon?: string; sector: string; platform: string; status: string; accent: string };
const live = "Live";
export const CATALOGUE: CatalogueItem[] = [
  ...WEB_APPS.map((a) => ({ name: a.name, line: a.tagline, url: a.url, icon: a.icon, sector: "tools", platform: "Web", status: live, accent: a.brand.accent })),
  ...MOBILE_APPS.map((a) => ({
    name: a.name,
    line: a.line,
    url: a.url,
    icon: a.icon,
    sector: ["heartloopai", "lovetestai", "quizbud"].includes(a.slug) ? "social" : "health",
    platform: "Mobile",
    status: live,
    accent: a.brand.accent,
  })),
  ...GAMES.map((g) => ({ name: g.name, line: g.line, url: g.url, sector: "games", platform: "Android", status: g.status, accent: g.brand.accent })),
];
