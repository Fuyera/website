import { emailDraft, projectDraft } from "../email";
import { DraftActions } from "../components/site/DraftActions";
import { useLanguage } from "../i18n";
import { site, services, storeHref } from "../content";
import { flagship, otherSolutions } from "../solutions";
import { engineeringCases } from "../portfolio";
import { useBrowserLocation } from "../browser-location";
import { Arrow, LinkButton } from "../components/site/Site";
import "./contact.css";

const generalOutline = [
  "What would you like to build or improve?",
  "What do you have today, and what needs to change?",
  "Who will use it, and in which country?",
  "When would you like to start, and what constraints should we know about?",
];
const productionQuestions = [
  "How many prototypes do you need? If known, include your estimated production volume and the period it covers.",
  "What is your target date? Let us know whether non-confidential drawings or specifications are available.",
];
const enquiryTopics = [
  { id: "", outline: generalOutline },
  { id: "connected-equipment", outline: [
    "What equipment do you have, and what would you like to monitor or control?",
    "Which controller and interfaces does it use? Tell us what needs to stay in place.",
    "How many machines and sites are involved, and in which country?",
    "What would you like to test first, and when?",
  ] },
  { id: "hardware-engineering", outline: [
    "Which board, display or enclosure do you want to adapt?",
    "Which dimensions, connections or functions must stay the same?",
    "What needs to change, and where will the hardware be used?",
    ...productionQuestions,
  ] },
  { id: "vehicle-disinfection", outline: [
    "In which country will the system be used, and how many vehicles are involved?",
    "What equipment is already installed?",
    "Which languages and user roles do you need?",
    "Would you prefer cloud hosting or your own server? It’s fine if you haven’t decided yet.",
    "What would you like to evaluate first, and when?",
  ] },
  { id: "workflow-engineering", outline: [
    "Which product and version do you use? What settings or interfaces can you access?",
    "Who will use it, and which language and terminology do they need?",
    "What should change in the current interface or workflow?",
    "Which devices or systems does it need to work with?",
    "What would make the first version useful, and when do you need it?",
  ] },
  { id: "product-engineering", outline: [
    "Who is the product for, and what problem should it solve?",
    "What is the most important task for the first version?",
    "Do you have a concept, design or existing prototype?",
    "Which platforms, languages or interfaces do you need?",
    "What would you like to test first, and what are your timing and budget constraints?",
  ] },
  { id: "ai-integration", outline: [
    "Which systems or services do you want to connect?",
    "What information should pass between them, and what should happen next?",
    "Which interfaces and non-confidential documentation are available?",
    "Are there hosting, data access or service-provider constraints?",
    "How should we test the first integration, and when do you need it?",
  ] },
  { id: "alarm-review", name: "AI alarm review", outline: [
    "Which alarms or records take the most time to review?",
    "Where do the records come from? Describe the available data without sharing confidential information.",
    "What should the summary show, and who will check it?",
    "Which software should it work with, and are there hosting or data access constraints?",
    "How would your team judge whether the first version is useful?",
  ] },
  { id: "ambulance-ai", outline: [
    "Which mission records would your team like to review?",
    "Which systems or devices would provide the events, and what interfaces are available?",
    "Which languages and user roles do you need?",
    "Where would the system run, and are there data access constraints?",
    "What would you like to evaluate first, and when? Please describe the use case without sending patient information.",
  ] },
  { id: "intelligent-operator", outline: [
    "What type of calls would your team like to review?",
    "Which languages and organisation-specific terminology do you need?",
    "Which call-handling system do you use, and what audio interfaces are available?",
    "What information should the assistant highlight, and who will check it?",
    "How would you evaluate the first version, and when? Please describe the use case without sending real call recordings or personal information.",
  ] },
  { id: "anchor", name: "Anchor", outline: generalOutline },
];
function enquiryName(id: string) {
  return services.find((entry) => entry.id === id)?.name
    ?? [flagship, ...otherSolutions].find((entry) => entry.id === id)?.name
    ?? engineeringCases.find((entry) => entry.href.split("/").pop() === id)?.product
    ?? enquiryTopics.find((entry) => entry.id === id)?.name
    ?? "General project enquiry";
}

// Keep native single-line options legible on small phones. The heading and
// the email still use the full service or product name.
const shortOptions: Record<string, string> = {
  "": "General enquiry",
  "vehicle-disinfection": "Ambulance disinfection",
  "product-engineering": "Product development",
  "ai-integration": "Systems integration",
  "intelligent-operator": "Operator assistant",
};

export function Contact() {
  const { locale, t, localHref } = useLanguage();
  const location = useBrowserLocation();
  const topicId = new URL(location || "/contact", site.origin).searchParams.get("topic");
  const selected = enquiryTopics.find(({ id }) => id === topicId) ?? enquiryTopics[0];
  const topic = enquiryName(selected.id);
  const draft = projectDraft(locale, selected.id, topic);
  const hardware = emailDraft(locale, t("Hardware availability and sourcing"), [
    "We’re looking for [part numbers or specifications] for a project in [country]. We expect to need [quantity] by [date].",
    "Could you advise on availability and how to share a non-confidential parts list for review?",
  ], site.salesEmail);

  function changeTopic(id: string) {
    const url = new URL(window.location.href);
    if (id) url.searchParams.set("topic", id);
    else url.searchParams.delete("topic");
    if (url.hash === "#hardware-enquiries") url.hash = "";
    window.history.pushState(null, "", url);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }
  return (
    <>
      <section className="page-intro inquiry-intro"><div className="container">
        <h1>{t("Discuss your project")}</h1>
        <p className="lead intro-copy">{t("Tell us what you’d like to build or change. A short email is enough to get started.")}</p>
        <div className="inquiry-links">
          <a href="#hardware-enquiries">{t("Hardware enquiries")}</a>
          <a href={localHref("/support")}>{t("Product support")}</a>
        </div>
      </div></section>
      <section className="section section-after-intro inquiry-section">
        <div className="container">
          {!location && (
            <div className="inquiry-placeholder">
              <span>{t("Email template")}</span>
              <span>{t("General enquiry · Edit the subject in your email app.")}</span>
            </div>
          )}
          <div className="inquiry-topic-picker" hidden={!location}>
            <label htmlFor="enquiry-topic">{t("Your enquiry")}</label>
            <select id="enquiry-topic" name="topic" disabled={!location} value={selected.id} onChange={(event) => changeTopic(event.target.value)}>
              {enquiryTopics.filter(({ id }) => id !== "anchor" || selected.id === "anchor").map(({ id }) => <option key={id} value={id}>{t(shortOptions[id] ?? enquiryName(id))}</option>)}
            </select>
          </div>
          <div className="contact-grid inquiry-grid">
            <div className="email-panel">
              <h2 aria-live="polite">{t(topic)}</h2>
              <a className="email-address" href={draft.href}>{draft.address}<Arrow diagonal /></a>
              <DraftActions key={selected.id} draft={draft} action="Open email draft" />
              <p className="small-note">{t(location
                ? "Review the draft in your email app before sending. Using webmail? Copy the full email, then move the address and subject to the appropriate fields."
                : "Open the draft in your email app or copy the details from the preview.")}</p>
            </div>
            <div className="contact-guidance">
              <h2>{t("What to include")}</h2>
              <p>{t("Answer only the questions that apply to your project.")}</p>
              <ol className="inquiry-outline" id="project-outline">{selected.outline.map((line) => <li key={line}>{t(line)}</li>)}</ol>
              <p className="small-note">{t("Please keep the first message brief. Don’t send passwords, confidential customer data or sensitive materials.")}</p>
            </div>
          </div>
          <div className="inquiry-next">
            <h2>{t("What happens after I send my enquiry?")}</h2>
            <p>{t("We’ll review your requirements, ask for any missing details and agree on the scope of the first version with you. Your quote will cover deliverables, acceptance tests, costs and support.")}</p>
          </div>
          <div className="inquiry-hardware" id="hardware-enquiries">
            <div>
              <h2>{t("Need a board or help sourcing components?")}</h2>
              <p>{t("The catalogue is a preview. We’re not taking orders yet. For availability or a bill of materials (BOM) review, email the sales team with part numbers and quantities. Leave out confidential files.")}</p>
              {locale === "zh-Hans" && <p className="small-note">{t("The store is available in English and Traditional Chinese. Chinese links open the Traditional Chinese edition.")}</p>}
              <a className="text-link" href={storeHref("/", locale)}>{t("Preview the catalogue")}<Arrow diagonal /></a>
            </div>
            <div>
              <a className="sales-address" href={hardware.href}>{hardware.address}</a>
              <DraftActions draft={hardware} action="Email hardware sales" />
            </div>
          </div>
        </div>
      </section>
      <section className="support-strip">
        <div className="container">
          <div><h2>{t("Already using a Fuyera product?")}</h2><p>{t("Find the right product information and help.")}</p></div>
          <LinkButton href={localHref("/support")} secondary>{t("Visit product support")}</LinkButton>
        </div>
      </section>
    </>
  );
}
function SupportEmail({ subject, action, lines }: { subject: string; action: string; lines: string[] }) {
  const { locale, t } = useLanguage();
  const draft = emailDraft(locale, t(subject), lines);
  return (
    <div className="support-email">
      <a href={draft.href}>{draft.address}</a>
      <DraftActions draft={draft} action={action} />
    </div>
  );
}

export function Support() {
  const { locale, t, localHref } = useLanguage();
  return (
    <>
      <section className="page-intro"><div className="container">
        <h1>{t("Help with your Fuyera product.")}</h1>
        <p className="lead intro-copy">{t("Choose a product to find the right support contact and see what to include in your message.")}</p>
      </div></section>
      <section className="section section-after-intro">
        <div className="container">
          <nav className="support-jumps" aria-label={t("Product support")}>
            <a href="#equipment-support">{t("Equipment")}</a>
            <a href="#anchor">{t("Anchor")}</a>
            <a href="#laofu-canvas">{t("laofu canvas")}</a>
            <a href="#professional-systems">{t("Mission and call records")}</a>
          </nav>
          <article className="support-product" id="equipment-support">
            <div>
              <h2>{t("Equipment and deployed systems")}</h2>
              <p>{t("Use the support channel agreed for your project. Include the model, firmware version, project reference and what happened. Leave out sensitive operational data.")}</p>
              <SupportEmail subject="Equipment and system support" action="Email project support" lines={[
                "We need help with [model and firmware version] on project [reference].",
                "When we [steps], we expect [result]. Instead, [what happened and when]. Could you advise on the next step?",
              ]} />
            </div>
            <div className="resource-links">
              <a href={localHref("/solutions/connected-equipment")}>{t("Connected equipment")}<Arrow /></a>
              <a href={localHref("/solutions/vehicle-disinfection")}>{t("Ambulance disinfection management")}<Arrow /></a>
              <p className="small-note">{t("The hardware store is in preview and is not taking orders yet.")}</p>
              <a href={localHref("/contact#hardware-enquiries")}>{t("Hardware availability and enquiries")}<Arrow /></a>
              <a href={storeHref("/returns", locale)}>{t("Store returns and warranty")}<Arrow diagonal /></a>
            </div>
          </article>
          <article className="support-product" id="anchor">
            <div>
              <h2>{t("Anchor")}</h2>
              <p>{t("Get help setting an intention, managing reminders or accessing a purchase.")}</p>
              <SupportEmail subject="Anchor support" action="Email Anchor support" lines={[
                "I’m using Anchor [app version] on [device and system version].",
                "I tried to [task]. I expected [result], but [what happened]. Could you help?",
              ]} />
            </div>
            <div className="resource-links">
              <a href={localHref("/products/anchor")}>{t("Product overview")}<Arrow />
              </a>
              <a href={localHref(site.appStore)}>{t("Current version & App Store information")}<Arrow diagonal />
              </a>
              <a href={localHref(site.anchorPrivacy)}>{t("Anchor privacy information")}<Arrow diagonal />
              </a>
            </div>
          </article>
          <article className="support-product" id="laofu-canvas">
            <div>
              <h2>{t("laofu canvas")}</h2>
              <p>{t("Find information about drawing on your screen, saving annotations and supported configurations. Support is available on the laofu canvas product website.")}</p>
              <LinkButton href={localHref("https://laofuai.com/products/laofu-canvas/support")}>{t("Canvas support on laofuai.com")}</LinkButton>
            </div>
            <div className="resource-links">
              <a href={localHref("/products/laofu-canvas")}>{t("Product overview")}<Arrow />
              </a>
              <a href={site.macAppStore}>{t("View on the Mac App Store")}<Arrow diagonal />
              </a>
              <a href={localHref("https://laofuai.com/products/laofu-canvas/privacy")}>{t("Canvas privacy on laofuai.com")}<Arrow diagonal />
              </a>
            </div>
          </article>
          <article className="support-product" id="professional-systems">
            <div>
              <h2>{t("Mission and call-record projects")}</h2>
              <p>{t("For an active project, use the support contact in your agreement. To discuss a prototype, tell us what you’d like to evaluate. Do not send patient details, call recordings or sensitive operational data.")}</p>
              <SupportEmail subject="Professional system support" action="Email project support" lines={[
                "We’re working with [product] on [project or evaluation].",
                "We’d like help with [task]. We expected [result] and observed [outcome, without recordings or personal data]. What would you recommend?",
              ]} />
              <p className="support-evaluation">{t("Planning a prototype evaluation?")}</p>
              <a className="text-link" href={localHref("/contact?topic=ambulance-ai")}>{t("Mission records")}<Arrow /></a>
              <a className="text-link" href={localHref("/contact?topic=intelligent-operator")}>{t("Call review")}<Arrow /></a>
            </div>
            <div className="resource-links">
              <a href={localHref("/products/ambulance-ai")}>{t("Ambulance AI System")}<Arrow />
              </a>
              <a href={localHref("/products/intelligent-operator")}>{t("Intelligent Operator Assistant")}<Arrow />
              </a>
            </div>
          </article>
          <div className="editorial-note">
            <h2>{t("Help us understand")}<br />{t("what happened.")}</h2>
            <div>
              <p>{t("Include the app version, your device and system version, what you were trying to do, and what happened instead.")}</p>
              <p>{t("If you share a screenshot, remove personal or confidential information first. Never send passwords or payment card details.")}</p>
              <p>{t("For a new engineering project,")}{t(" ")}
                <a href={localHref("/contact")}>{t("use our business contact page.")}</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
