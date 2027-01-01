import { basePath } from "./i18n";
import type { Locale } from "./i18n";

export const site = {
  name: "Fuyera Intelligence",
  origin: "https://fuyera.com",
  // The store is a separate system. Local review builds can point to its preview.
  store: import.meta.env.VITE_STORE_URL || "https://store.fuyera.com",
  email: "hello@fuyera.com",
  salesEmail: "sales@fuyera.com",
  whatsapp: "+852 6580 5266",
  whatsappHref: "https://wa.me/85265805266",
  // Only channels that already carry posts. Add the others once they have content.
  social: [
    { name: "X", href: "https://x.com/FuyeraAI" },
    { name: "Facebook", href: "https://www.facebook.com/FuyeraAI" },
    { name: "LinkedIn", href: "https://www.linkedin.com/company/fuyera" },
  ],
  // The company accounts, for structured data. The founder profile is listed separately.
  companyProfiles: ["https://x.com/FuyeraAI", "https://www.facebook.com/FuyeraAI", "https://www.linkedin.com/company/fuyera"],
  founderLinkedIn: "https://www.linkedin.com/in/ye-fu-408380418",
  appStore: "https://apps.apple.com/gb/app/fuyera-anchor/id6761323790",
  macAppStore: "https://apps.apple.com/app/laofu-canvas/id6812587926",
  anchorPrivacy: "https://anchor.fuyera.com/privacy",
};

// Published apps only. Engineering prototypes remain described as WebPages.
export const softwareApplications = {
  "/products/anchor": {
    name: "Fuyera Anchor",
    operatingSystem: ["iOS", "iPadOS"],
    downloadUrl: site.appStore,
  },
  "/products/laofu-canvas": {
    name: "laofu canvas",
    operatingSystem: ["macOS"],
    downloadUrl: site.macAppStore,
  },
} as const;

/** The store has English and Traditional Chinese; both Chinese editions link to the latter. */
export const storeHref = (path: string, locale: Locale) =>
  site.store + (locale === "en" ? "" : "/zh-hant") + (path === "/" && locale !== "en" ? "" : path);

export const storeLines = [
  {
    path: "/modules",
    name: "Modules & boards",
    short: "Touchscreen controllers, industrial gateways, ESP32 boards and wireless modules.",
  },
  {
    path: "/chips",
    name: "Chips & BOM sourcing",
    short: "Component selection and sourcing for a bill of materials.",
  },
  {
    path: "/systems",
    name: "Industrial & AI computers",
    short: "Computers for machine control and edge vision.",
  },
  {
    path: "/custom",
    name: "Custom hardware",
    short: "Modify an existing board or design new hardware for your product.",
  },
] as const;

export const pages = {
  "/": {
    title: "Custom IoT controllers, firmware & remote monitoring | Fuyera",
    description: "Fuyera develops controllers, embedded firmware and remote monitoring software for equipment makers. Explore integration options and try a fleet tracking demo.",
    socialImage: "home",
  },
  "/solutions": {
    title: "Equipment monitoring, fleet tracking & ambulance systems | Fuyera",
    description: "Compare equipment monitoring options, try an open-source fleet tracking demo and see how ambulance teams can review disinfection cycles.",
    socialImage: "solutions",
  },
  "/solutions/fleet-monitoring": {
    title: "Open-source fleet monitoring software & live demo | Fuyera",
    description: "Explore a live map of 36 simulated vehicles in Singapore. Replay trips, investigate cargo temperature alerts and review the Apache 2.0 source code.",
    socialImage: "fleet",
    breadcrumb: "Fleet monitoring",
  },
  "/solutions/connected-equipment": {
    title: "Equipment connectivity & remote monitoring — Fuyera",
    description: "Compare three ways to connect existing equipment. See when to keep the controller, change the firmware or replace hardware, and plan an outage test.",
    socialImage: "connected",
    breadcrumb: "Connected equipment",
  },
  "/solutions/vehicle-disinfection": {
    title: "Ambulance disinfection management & fleet records — Fuyera",
    description: "Track ambulance disinfection cycles and alarms. The console is in Chinese. The new vehicle unit is a prototype. Overseas supply depends on local requirements.",
    socialImage: "disinfection",
    breadcrumb: "Ambulance disinfection management",
  },
  "/products": {
    title: "Fuyera software for Mac, iPhone & iPad",
    description: "Explore laofu canvas for Mac screen annotation and Anchor for intentional phone use. Find app features, current availability and product support.",
    socialImage: "software",
  },
  "/products/anchor": {
    title: "Fuyera Anchor — Intentional phone use for iPhone & iPad",
    description: "Set an intention before using your phone and keep it in view. Explore Fuyera Anchor for iPhone and iPad, with App Store availability and support.",
    socialImage: "anchor",
  },
  "/products/ambulance-ai": {
    title: "Ambulance mission records prototype — Fuyera",
    description: "The mission timeline has been tested with synthetic events only. AI assistance is planned. Integration with vehicles and medical devices still needs testing.",
    socialImage: "mission",
  },
  "/products/intelligent-operator": {
    title: "Emergency call transcription prototype — Fuyera",
    description: "An emergency-call transcription prototype for operator review. English speech recognition and phone-system integration still need validation.",
    socialImage: "operator",
  },
  "/products/laofu-canvas": {
    title: "laofu canvas — Mac screen annotation | Fuyera",
    description: "Draw, highlight and annotate slides or documents on your Mac. Explore eight tools, keyboard shortcuts and local storage in laofu canvas.",
    socialImage: "canvas",
  },
  "/services": {
    title: "Custom controller, firmware & software engineering — Fuyera",
    description: "Explore firmware development for existing hardware, custom controllers and software integration. See what we need, what we deliver and how to test it.",
    socialImage: "services",
  },
  "/services/firmware-development": {
    title: "Embedded firmware development for existing hardware | Fuyera",
    description: "Need new firmware for an existing board? See what to share for a quote, how to scope a change without source code and how to test recovery after a network outage.",
    socialImage: "firmware",
    breadcrumb: "Firmware development",
  },
  "/technology": {
    title: "Connected equipment engineering & validation — Fuyera",
    description: "See how Fuyera defines equipment interfaces, plans tests for network outages and documents acceptance criteria.",
    socialImage: "company",
  },
  "/company": {
    title: "About Fuyera Intelligence — Equipment & software engineering",
    description: "Fuyera Intelligence Limited is registered in Hong Kong. Learn about our controller, firmware and software work, project process and contact channels.",
    socialImage: "company",
  },
  "/contact": {
    title: "Discuss an equipment or AI project — Fuyera",
    description: "Contact Fuyera about equipment connectivity, firmware development or software integration. For parts availability or a bill of materials review, contact hardware sales.",
    socialImage: "contact",
  },
  "/support": {
    title: "Equipment & software support — Fuyera",
    description: "Get help with Fuyera equipment projects, Anchor or laofu canvas. Find the right contact and prepare your product, version and issue details.",
    socialImage: "support",
  },
  "/legal/privacy": {
    title: "Website privacy — Fuyera",
    description: "How the Fuyera company website handles visits, email contact and links to other services.",
    socialImage: "company",
  },
  "/legal/terms": {
    title: "Website terms — Fuyera",
    description: "Information about using the Fuyera company website and how product and project terms are provided.",
    socialImage: "company",
  },
  "/404": {
    title: "Page not found — Fuyera",
    description: "Find your way to Fuyera solutions, engineering services, software or support.",
    socialImage: "company",
  },
} as const;
export type PagePath = keyof typeof pages;
export function resolvePath(pathname: string): PagePath {
  let decoded: string;
  try { decoded = decodeURIComponent(pathname).replace(/\/{2,}/g, "/"); }
  catch { return "/404"; }
  const canonical = decoded === "/index.html" ? "/" : decoded.replace(/\.html$/, "");
  const path = basePath(canonical).replace(/\/+$/, "") || "/";
  return Object.hasOwn(pages, path) ? (path as PagePath) : "/404";
}

export const services = [
  {
    id: "hardware-engineering",
    name: "Hardware customisation",
    short: "Adapt a board, display or enclosure to fit your product.",
    audience: "A good starting point if a standard board lacks an interface or won’t fit your enclosure.",
    input: "A reference product or sketch, required interfaces, operating conditions and estimated quantities.",
    deliverable: "A working prototype and any design files listed in the quote.",
    acceptance: "We check the dimensions and test each required function under the specified operating conditions.",
    detailLabel: "Costs and ownership",
    boundary: "We confirm any costs for certification, moulds or other production tooling, along with minimum order quantities and ownership of the design files.",
  },
  {
    id: "firmware",
    name: "Firmware development",
    short: "Develop new firmware or update existing code without changing the hardware.",
    audience: "For example, you may need to change how a controller logs readings or responds to a lost connection.",
    input: "The device or board model, the functions you need and the current firmware version, if known.",
    deliverable: "We agree which firmware build, update instructions and test records to include in the handover.",
    acceptance: "We agree on a repeatable test, check the firmware on your hardware and record the results and any limitations.",
    detailLabel: "Access and feasibility",
    boundary: "We first check whether the build tools, source code and a test device are available. Please leave code and credentials out of the first email.",
  },
  {
    id: "workflow-engineering",
    name: "Product adaptation",
    short: "Tailor a product to your team’s language, workflow and working environment.",
    audience: "For example, you may need different terminology or a new review step for supervisors.",
    input: "The product and version, target language, user roles, a typical task and the settings or interfaces available to you.",
    deliverable: "An adapted interface or workflow, sample tests and instructions for users.",
    acceptance: "Your team completes each task from start to finish. We compare the results with your acceptance criteria.",
    detailLabel: "Checks before rollout",
    boundary: "We assess what can be changed with the access available to you, then verify wording, device compatibility and behaviour in your working environment.",
  },
  {
    id: "ai-integration",
    name: "System & workflow integration",
    short: "Connect your existing software to speech recognition, AI services or data sources.",
    audience: "For example, a technician could review an alarm summary alongside the original device records.",
    input: "Interface documentation, operating constraints and a non-confidential sample of the data.",
    deliverable: "Integration components, configuration, tests and the deployment or handover notes listed in the quote.",
    acceptance: "We check that data reaches the right system and that it handles failed requests as expected.",
    detailLabel: "Costs and support",
    boundary: "We confirm which providers we can support, what their services cost and who will maintain the integration.",
  },
  {
    id: "product-engineering",
    name: "Prototyping & product development",
    short: "Build a prototype around one task your users need to complete.",
    audience: "For founders and teams testing a new idea or improving an existing product.",
    input: "Who will use the product, what they need to do, any existing designs and practical constraints.",
    deliverable: "A working prototype or the agreed features, with documentation and handover materials.",
    acceptance: "We check whether users can complete the task and document any limitations.",
    detailLabel: "Revisions and handover",
    boundary: "We agree on source code access, file formats, the number of revisions and the support included.",
  },
] as const;
