import { useLanguage } from "../i18n";
import { engineeringCases } from "../portfolio";
import { site } from "../content";
import { emailDraft, projectDraft } from "../email";
import { LinkButton, Arrow } from "../components/site/Site";
import { ProductDemonstration } from "../components/site/ProductDemonstration";

const solutionDetails = {
  ambulance: {
    title: "Review ambulance mission records in one timeline",
    audience:
      "For ambulance operators, system integrators and organisations evaluating a connected mission workflow.",
    features: [
      [
        "Mission workspace",
        "Create and follow a mission through its recorded states, events and operator reviews.",
      ],
      [
        "Evidence-linked timeline",
        "Keep source references and correction history alongside the event, so a reviewer can understand what changed and why.",
      ],
      [
        "Local recording & replay",
        "Record and replay events locally, with status information for each data connection and any reduced functionality.",
      ],
      [
        "Read-only fleet view",
        "Review records from several local systems in a single, read-only dashboard. The dashboard cannot control the vehicle.",
      ],
    ],
    adaptation:
      "Possible inputs include vehicle signals, location data, camera feeds, speech and medical device data. Each integration requires checks on protocols, data quality and operating conditions before deployment.",
    current:
      "The prototype manages missions, stores events locally and lets users replay them. It includes a local workspace and a read-only fleet view. Testing has used synthetic events only. Integration with vehicles and medical devices still requires validation.",
    intelligence:
      "The prototype links recorded events to their sources and keeps a history of corrections. Planned AI capabilities include combining information from several sources and drafting notes for human review. These AI features and clinical integrations are not available in the current prototype.",
    boundary:
      "Designed to support operational records and review. It does not replace dispatch, make autonomous clinical decisions or control safety-critical vehicle functions.",
  },
  operator: {
    title: "Check key details during an emergency call",
    audience:
      "For emergency call centres and integration teams evaluating assistance alongside an existing call-handling system.",
    features: [
      [
        "Live transcription",
        "Read the transcript as speech recognition results arrive, and check the status of each recognition service.",
      ],
      [
        "Key call details",
        "Organise information from the conversation into fields the operator can check, correct and complete.",
      ],
      [
        "Follow-up prompts",
        "Use rules agreed for the workflow to highlight missing details and suggest follow-up questions.",
      ],
      [
        "Review and replay",
        "Inspect the session, transcription and operator actions, with replay and structured export for authorised review.",
      ],
    ],
    adaptation:
      "We assess the language models, terminology, call-audio connection and reference material your organisation needs. Caller video and location data require separate integration and acceptance testing.",
    current:
      "The prototype transcribes calls, organises key details and provides rule-based prompts for operators. It also supports session review. English speech recognition still needs to be tested with audio from your call-handling system, along with your organisation’s terminology and reference material.",
    intelligence:
      "The prototype combines speech recognition results into a transcript and highlights details for the operator to check. Rules flag missing information and suggest follow-up questions. Dispatch decisions remain with the operator.",
    boundary:
      "An operator-assistance system. It does not assign vehicles, choose hospitals, change dispatch state or replace professional judgement.",
  },
} as const;

export function Solution({ kind }: { kind: "ambulance" | "operator" }) {
  const { locale, localHref, t } = useLanguage();
  const topic = kind === "ambulance" ? "ambulance-ai" : "intelligent-operator";
  const item = engineeringCases[kind === "ambulance" ? 0 : 1];
  const details = solutionDetails[kind];
  return (
    <>
      <section className="solution-hero">
        <div className="container">
          <a className="breadcrumb" href={localHref("/solutions")}>{t("← All solutions")}</a>
          <div className="solution-hero-grid">
            <div>
              <p className="eyebrow">{t(item.product)}</p>
              <span className="portfolio-status">
                {t("Engineering prototype")}</span>
              <h1>{t(details.title)}</h1>
              <p className="lead">{t(item.description)}</p>
              <p className="small-note">{t(item.evidence)}</p>
              <LinkButton href={`/contact?topic=${topic}`}>{t(item.action)}</LinkButton>
            </div>
            <ProductDemonstration kind={kind} />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <h2>
                {t(kind === "ambulance"
                  ? "Trace each event to its source"
                  : "Check key details and flag missing information")}
              </h2>
            </div>
            <p>{t(details.audience)}</p>
          </div>
          <div className="solution-features">
            {details.features.map(([title, body]) => (
              <article key={title}>
                <h3>{t(title)}</h3>
                <p>{t(body)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section intelligence-section">
        <div className="container two-column">
          <div>
            <h2>
              {t(kind === "ambulance"
                ? "What the prototype does and where AI could help"
                : "Information the operator can check")}
            </h2>
          </div>
          <div>
            <p className="lead">{t(details.intelligence)}</p>
            <a className="text-link" href={localHref("/technology")}>{t("Explore the engineering")}<Arrow /></a>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container two-column">
          <div>
            <h2>{t("What’s ready and what needs testing")}</h2>
          </div>
          <div>
            <h3>{t("Current capabilities")}</h3>
            <p>{t(details.current)}</p>
            <h3>{t("What to confirm before deployment")}</h3>
            <p>{t(details.adaptation)}</p>
            <p className="product-boundary">{t(details.boundary)}</p>
          </div>
        </div>
      </section>
      <section className="solution-enquiry section" id="project-enquiry">
        <div className="container two-column">
          <div>
            <h2>{t("Discuss your project requirements.")}</h2>
          </div>
          <div>
            <p>{t("Tell us how your team works, which language you need and which systems you already use. We’ll assess whether the prototype fits your needs and what would need to change.")}</p>
            <p>{t("We’ll agree what an evaluation should demonstrate and how to assess the results. Delivery estimates follow a review of your requirements.")}</p>
            <LinkButton href={localHref(`/contact?topic=${topic}`)}>{t("Prepare your enquiry")}</LinkButton>
            <a className="text-link section-link" href={projectDraft(locale, topic, item.product).href}>{t("Email about this solution")}<Arrow /></a>
            <a className="text-link section-link" href={localHref("/services")}>{t("How we deliver projects")}<Arrow />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export function Ambulance() {
  return <Solution kind="ambulance" />;
}
export function IntelligentOperator() {
  return <Solution kind="operator" />;
}

export function Canvas() {
  const { locale, localHref, t } = useLanguage();
  return (
    <>
      <section className="canvas-intro section">
        <div className="container">
          <a className="breadcrumb" href={localHref("/products")}>{t("← Our software")}</a>
          <div className="canvas-heading">
            <div>
              <p className="eyebrow">{t("LAOFU CANVAS · MACOS")}</p>
              <h1>{t("Your screen.")}<br />{t("Your thinking space.")}</h1>
            </div>
            <div>
              <span className="portfolio-status">{t("On the Mac App Store")}</span>
              <p className="lead">{t("Write, highlight and explain over videos, slides, PDFs and web pages. Keep the content you are working with in view.")}</p>
              <LinkButton href={site.macAppStore}>{t("View on the Mac App Store")}</LinkButton>
            </div>
          </div>
          <figure className="canvas-presentation">
            <img
              src="/images/laofu-canvas-scenes.webp"
              alt={t("Illustrated examples of laofu canvas used over a video, slides, a PDF and a web page")}
              width="1586"
              height="992"
              fetchPriority="high"
            />
            <figcaption>{t("Teaching, presenting and explaining on screen.")}</figcaption>
          </figure>
        </div>
      </section>
      <section className="section" id="canvas-details">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t("A NATIVE DESKTOP TOOL")}</p>
              <h2>{t("Stay with the content.")}<br />{t("Add your explanation.")}</h2>
            </div>
            <p>{t("For teachers, presenters, parents and anyone who wants to make an idea clearer on screen.")}</p>
          </div>
          <div className="solution-features">
            <article>
              <h3>{t("Switch between drawing and using your apps")}</h3>
              <p>{t("Use a keyboard shortcut to switch between drawing on your screen and working in the app underneath.")}</p>
            </article>
            <article>
              <h3>{t("Eight tools, one toolbar.")}</h3>
              <p>{t("Pen, highlighter, eraser, line, arrow, rectangle, ellipse and pointer. Choose a colour and stroke width to suit the explanation.")}</p>
            </article>
            <article>
              <h3>{t("Hide, then pick up again.")}</h3>
              <p>{t("Switch out of Ink mode to hide your annotations. When you return, choose whether to keep or clear them, or cancel.")}</p>
            </article>
            <article>
              <h3>{t("Save your annotations on your Mac")}</h3>
              <p>{t("Your annotations are saved on your Mac and can be restored when you reopen the app. You do not need an account.")}</p>
            </article>
          </div>
        </div>
      </section>
      <section className="section intelligence-section">
        <div className="container two-column">
          <div>
            <h2>{t("Built for your Mac")}</h2>
          </div>
          <div>
            <p className="lead">{t("The app uses native macOS technologies for drawing and input, with your annotations saved locally.")}</p>
            <p>{t("Drawing and saving run separately. The engineering overview explains how the app handles rendering, input and storage.")}</p>
            <a className="text-link" href={localHref("/technology")}>{t("Explore the engineering")}<Arrow />
            </a>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container two-column">
          <div>
            <p className="eyebrow">{t("VERSION & AVAILABILITY")}</p>
            <h2>{t("Made for macOS.")}</h2>
          </div>
          <div>
            <dl className="feature-list">
              <div>
                <dt>{t("Platform")}</dt>
                <dd>{t("The version described here requires macOS 14 or later and supports one display. Check the Mac App Store for current requirements.")}</dd>
              </div>
              <div>
                <dt>{t("Status")}</dt>
                <dd>{t("Available on the Mac App Store. Price and regional availability are shown there.")}</dd>
              </div>
              <div>
                <dt>{t("Behaviour")}</dt>
                <dd>{t("Annotations stay in the same position on your screen when you scroll the page underneath.")}</dd>
              </div>
              <div>
                <dt>{t("Features in the version shown")}</dt>
                <dd>{t("This version lets you annotate your screen and save your work locally. It does not include AI features, optical character recognition (OCR), cloud sync or screenshot export.")}</dd>
              </div>
            </dl>
            <div className="resource-links" id="canvas-enquiry">
              <a href={localHref("https://laofuai.com/products/laofu-canvas/support")}>{t("Canvas support on laofuai.com")}<Arrow diagonal />
              </a>
              <a href={localHref("https://laofuai.com/products/laofu-canvas/privacy")}>{t("Canvas privacy on laofuai.com")}<Arrow diagonal />
              </a>
              <a href={emailDraft(locale, t("laofu canvas enquiry"), ["I’m considering laofu canvas for [task]. Will it work with [Mac model, macOS version and display setup]?"]).href}>{t("Ask about laofu canvas")}<Arrow />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
