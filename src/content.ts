import { basePath } from "./i18n";
import type { Locale } from "./i18n";

export const site = {
  name: "Fuyera Intelligence",
  origin: "https://fuyera.com",
  // The store is a separate system. Local review builds can point to its preview.
  store: import.meta.env.VITE_STORE_URL || "https://store.fuyera.com",
  email: "hello@fuyera.com",
  appStore: "https://apps.apple.com/gb/app/fuyera-anchor/id6761323790",
  macAppStore: "https://apps.apple.com/app/laofu-canvas/id6812587926",
  anchorPrivacy: "https://anchor.fuyera.com/privacy",
};

/** The store has English and Traditional Chinese; both Chinese editions link to the latter. */
export const storeHref = (path: string, locale: Locale) =>
  site.store + (locale === "en" ? "" : "/zh-hant") + (path === "/" && locale !== "en" ? "" : path);

export const storeLines = [
  {
    path: "/modules",
    name: "Modules & boards",
    short: "ESP32 modules, development boards, displays and wireless parts.",
    detail: "Small quantities welcome.",
  },
  {
    path: "/chips",
    name: "Chips & BOM sourcing",
    short: "Send your parts list and board files, and get one quote back.",
    detail: "A sourcing service for complete builds.",
  },
  {
    path: "/systems",
    name: "Industrial & AI computers",
    short: "Computers for machine control, edge vision and desktop AI.",
    detail: "Quoted for your destination.",
  },
  {
    path: "/custom",
    name: "Custom hardware",
    short: "Change one part of a product, or start from your own idea.",
    detail: "Send a sketch or a reference product.",
  },
] as const;

export const pages = {
  "/": {
    title: "Smart devices and AI systems — Fuyera",
    description:
      "Fuyera builds connected devices, cloud software and AI workflows. Use a ready-made solution, have a system built, or buy the hardware.",
  },
  "/solutions": {
    title: "Solutions — Fuyera",
    description:
      "Ambulance disinfection management, connected equipment, and emergency mission and call records, with the current stage of each solution.",
  },
  "/solutions/vehicle-disinfection": {
    title: "Ambulance disinfection management — Fuyera",
    description:
      "Run disinfection from a touchscreen in the vehicle and follow every run in a web console or on a phone.",
  },
  "/products": {
    title: "Our software — Fuyera",
    description:
      "Apps published by Fuyera: laofu canvas for marking up your Mac screen, and Anchor for intentional phone use.",
  },
  "/products/anchor": {
    title: "Anchor — Intentional phone use | Fuyera",
    description:
      "Record why you pick up your phone, keep your intention visible, and return to what matters. Explore Fuyera Anchor for iPhone and iPad.",
  },
  "/products/ambulance-ai": {
    title: "Ambulance AI System — Mission intelligence | Fuyera",
    description:
      "Explore a mission-centred ambulance system: local events, traceable evidence, timeline review and project-specific integration.",
  },
  "/products/intelligent-operator": {
    title: "Intelligent Operator Assistant — Speech & context | Fuyera",
    description:
      "Live transcription, structured call facts and human-reviewed assistance. Explore the pilot-stage software and its project adaptation requirements.",
  },
  "/products/laofu-canvas": {
    title: "laofu canvas — Write and explain on screen | Fuyera",
    description:
      "A native macOS screen annotation tool. Write, highlight and explain over existing content with eight tools and local persistence. Available on the Mac App Store.",
  },
  "/services": {
    title: "AI & custom development — Fuyera",
    description:
      "Have AI workflows, connected equipment, software or custom hardware built around one clear job.",
  },
  "/technology": {
    title: "Engineering capabilities — Fuyera",
    description:
      "Explore event-driven edge systems, real-time speech processing and native desktop engineering through concrete product foundations.",
  },
  "/company": {
    title: "Company — Fuyera Intelligence",
    description:
      "Meet Fuyera, a company registered in Hong Kong. We build smart devices and the software and AI systems that work with them.",
  },
  "/contact": {
    title: "Contact — Fuyera",
    description:
      "Discuss a software product, workflow or integration project with Fuyera. Contact our team by email.",
  },
  "/support": {
    title: "Product support — Fuyera",
    description:
      "Find product information and support resources for Anchor, laofu canvas and professional system enquiries.",
  },
  "/legal/privacy": {
    title: "Website privacy — Fuyera",
    description:
      "How the Fuyera company website handles visits, email contact and links to other services.",
  },
  "/legal/terms": {
    title: "Website terms — Fuyera",
    description:
      "Information about using the Fuyera company website and how product and project terms are provided.",
  },
  "/404": {
    title: "Page not found — Fuyera",
    description: "Find your way to Fuyera products, services or support.",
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
    short: "Change a board, display, enclosure or firmware to fit your product.",
    outcome: "Hardware that fits the job.",
    audience:
      "Teams that need something an off-the-shelf board does not offer.",
    input:
      "A reference product or sketch, the interfaces you need, target quantity and operating conditions.",
    deliverable:
      "Prototypes, with the design files and production terms agreed for the project.",
    acceptance:
      "Check the prototype against the agreed functions, dimensions and test conditions.",
    boundary:
      "Certification, tooling, minimum quantities and file ownership are quoted and agreed for each project.",
    icon: "hardware",
  },
  {
    id: "workflow-engineering",
    name: "Product adaptation",
    short: "Adapt a product to your language, workflow and operating environment.",
    outcome: "A version fitted to the task.",
    audience:
      "Teams evaluating one of the professional systems for their own users.",
    input:
      "The product, target language, user roles and examples of the work it needs to support.",
    deliverable:
      "An adapted interface or workflow, validation examples and operating notes, as defined for the project.",
    acceptance:
      "Run agreed examples from input to output, and check the results against your criteria.",
    boundary:
      "Language, terminology, devices and live operating conditions require validation for the intended use.",
    icon: "workflow",
  },
  {
    id: "ai-integration",
    name: "System & workflow integration",
    short: "Connect speech, AI and data capabilities to the systems your team already uses.",
    outcome: "Interfaces with checkable inputs and outputs.",
    audience:
      "Teams adding model or AI service capabilities to an existing application.",
    input:
      "Interface documentation, operating constraints and the data permitted for the integration.",
    deliverable:
      "Integration components, configuration, tests and deployment or handover notes.",
    acceptance:
      "Check agreed calls, failure cases and operating conditions in the target environment.",
    boundary:
      "Third-party service costs, supported providers and ongoing maintenance are agreed in scope.",
    icon: "integration",
  },
  {
    id: "product-engineering",
    name: "Prototyping & product development",
    short: "Develop a focused prototype or improve an existing product.",
    outcome: "An idea made testable.",
    audience:
      "Founders and teams with a specific product problem to validate or improve.",
    input:
      "A target user, a priority task, existing materials and practical constraints.",
    deliverable:
      "A runnable prototype or agreed feature set, documentation and delivery materials.",
    acceptance:
      "Show that the intended user can complete the agreed task, with clear limits.",
    boundary:
      "Source access, delivery format, iteration rounds and support are agreed for each project.",
    icon: "product",
  },
] as const;
