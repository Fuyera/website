import { flagship } from "../solutions";
import { useLanguage } from "../i18n";
import { AiWork, ControllerScreen } from "../components/site/System";
import { SystemDiagram } from "../components/site/Portfolio";
import { engineeringCases } from "../portfolio";
import { services } from "../content";
import "./equipment.css";
import {
  Arrow,
  LinkButton,
} from "../components/site/Site";

const serviceEnquiries: Record<string, string> = {
  "hardware-engineering": "Discuss hardware customisation",
  firmware: "Discuss firmware development",
  "workflow-engineering": "Discuss product adaptation",
  "ai-integration": "Discuss system integration",
  "product-engineering": "Discuss a prototype",
};

function EngineeringEnquiry() {
  const { t, localHref } = useLanguage();
  return (
    <section className="project-cta" id="contact">
      <div className="container">
        <div>
          <h2>{t("Let’s discuss your engineering project")}</h2>
          <p>{t("Tell us what you want to build or improve, the systems you already use and any constraints.")}</p>
        </div>
        <div className="cta-actions">
          <LinkButton href="/contact">{t("Start a general enquiry")}</LinkButton>
          <a className="support-link" href={localHref("/support")}>{t("Looking for product support?")}<Arrow /></a>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  const { t, localHref } = useLanguage();
  return (
    <>
      <section className="page-intro">
        <div className="container equipment-service-intro">
          <h1>{t("Custom controllers, firmware and AI workflows")}</h1>
          <p className="lead">{t("Tell us what needs to change in your device or workflow. Together we define what the first version will do and how your team will test it.")}</p>
          <div className="equipment-service-links"><LinkButton href="/contact">{t("Start a general enquiry")}</LinkButton><a className="text-link" href="#alarm-review">{t("See an AI alarm summary")}</a><a className="text-link" href={localHref("/solutions/connected-equipment")}>{t("Connect existing equipment")}</a></div>
        </div>
      </section>
      <section className="section section-after-intro">
        <div className="container">
          <h2>{t("Choose a service")}</h2>
          <nav className="section-nav" aria-label={t("Services")}>
            {services.map((s) => (
              <a key={s.id} href={localHref(`#${s.id}`)}>
                {t(s.name)}
                <Arrow />
              </a>
            ))}
          </nav>
          {services.map((s) => (
            <article className="service-detail" key={s.id} id={s.id}>
              <div className="service-summary">
                <h2>{t(s.name)}</h2>
                <p className="lead">{t(s.short)}</p>
                <p>{t(s.audience)}</p>
                {s.id === "hardware-engineering" && (
                  <a className="text-link" href="#firmware">{t("Firmware development")}<Arrow /></a>
                )}
                {s.id === "firmware" && (
                  <LinkButton href="/services/firmware-development" secondary>{t("See the firmware checklist and test plan")}</LinkButton>
                )}
              </div>
              <div className="service-details-body">
                <dl className="service-spec">
                  <div>
                    <dt>{t("What we need from you")}</dt>
                    <dd>{t(s.input)}</dd>
                  </div>
                  <div>
                    <dt>{t("What you receive")}</dt>
                    <dd>{t(s.deliverable)}</dd>
                  </div>
                  <div>
                    <dt>{t("How we test it together")}</dt>
                    <dd>{t(s.acceptance)}</dd>
                  </div>
                  <div>
                    <dt>{t(s.detailLabel)}</dt>
                    <dd>{t(s.boundary)}</dd>
                  </div>
                </dl>
                <LinkButton href={`/contact?topic=${s.id}`} secondary>{t(serviceEnquiries[s.id])}</LinkButton>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section equipment-alarm" id="alarm-review">
        <div className="container">
          <div className="section-heading"><h2>{t("An AI summary you can check against the records")}</h2><p>{t("Which alarms need a closer look? In this example, a technician checks an AI draft against the original alerts and a voice note.")}</p></div>
          <div className="equipment-alarm-sample">
            <div><h3>{t("Example source records")}</h3><ul>
              <li><span>{t("Mon 08:20")}</span>{t("Vehicle 05 reported low fluid.")}</li>
              <li><span>{t("Wed 08:05")}</span>{t("Vehicle 05 reported low fluid.")}</li>
              <li><span>{t("Thu 17:40")}</span>{t("A voice note mentions a refill but gives no quantity.")}</li>
              <li><span>{t("Fri 08:11")}</span>{t("Vehicle 05 reported low fluid.")}</li>
            </ul></div>
            <div><h3>{t("AI draft for review")}</h3><p className="equipment-alarm-fact">{t("Vehicle 05 triggered three low-fluid alerts this week.")}</p><p>{t("Check the refill log and recent runs before deciding whether consumption has changed.")}</p><p>{t("The timestamps let the technician trace each alert and decide what to check next.")}</p></div>
          </div>
          <p className="small-note">{t("This example uses fictional records. For your project, we define what the first version should do and how to test it.")}</p>
          <LinkButton href="/contact?topic=alarm-review">{t("Discuss alarm review")}</LinkButton>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <h2 className="section-heading">{t("More examples of custom development")}</h2>
          <AiWork />
        </div>
      </section>
      <section className="section feature-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <h2>{t("From the first brief to handover")}</h2>
            </div>
            <p>{t("Before development starts, the quote sets out what you’ll receive, what it will cost and how we’ll test it with you.")}</p>
          </div>
          <div className="engagement-grid">
            {[
              [
                "Define",
                "Choose one task, define success and identify any constraints.",
              ],
              [
                "Build",
                "We build the prototype or first version and show you the work in progress.",
              ],
              [
                "Review",
                "We test the task together under the conditions your team expects to encounter.",
              ],
              [
                "Handover",
                "We hand over the files and instructions in the quote and confirm who will maintain the system.",
              ],
            ].map(([title, body], i) => (
              <article key={title}>
                <span className="step-number">0{i + 1}</span>
                <h3>{t(title)}</h3>
                <p>{t(body)}</p>
              </article>
            ))}
          </div>
          <p className="closing-note">{t("The project agreement specifies access to data, source code and deployment environments, as well as third-party fees and ongoing support.")}</p>
        </div>
      </section>
      <EngineeringEnquiry />
    </>
  );
}
export function Technology() {
  const { t, localHref } = useLanguage();
  return (
    <>
      <section className="page-intro">
        <div className="container equipment-service-intro"><h1>{t("Engineering from the controller to the console")}</h1><p className="lead">{t("We define how the controller, firmware and user interfaces work together, what we’ll deliver and how to test the system.")}</p></div>
      </section>
      <section className="section section-after-intro">
        <div className="container">
          <h2>{t("A connected controller, console and mobile interface")}</h2>
          <div className="two-column equipment-tech">
            <figure>
              <div className="equipment-display"><ControllerScreen /></div>
              <figcaption>{t("Vehicle controller concept. Product render with a sample interface and fictional data.")}</figcaption>
            </figure>
            <div>
              <p className="lead">{t("A fleet manager can check the progress of a disinfection cycle, look up earlier runs and review alarms from the same vehicle.")}</p>
              <div className="equipment-current"><strong>{t("Availability")}</strong><p>{t(flagship.status)}</p></div>
              <dl className="feature-list">
                <div><dt>{t("Device behaviour")}</dt><dd>{t("Which controls work on the device, and what happens if it loses its connection?")}</dd></div>
                <div><dt>{t("Shared records")}</dt><dd>{t("Which details and timestamps should appear in both the web console and the mobile view?")}</dd></div>
                <div><dt>{t("Acceptance")}</dt><dd>{t("Test the full workflow on the proposed device, firmware and hosting setup. Document the results and any limitations.")}</dd></div>
              </dl>
              <div className="equipment-service-links"><LinkButton href="/solutions/vehicle-disinfection">{t("Explore disinfection management")}</LinkButton><a className="text-link" href={localHref("/solutions/connected-equipment#acceptance")}>{t("See a pump station test example")}</a></div>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <h2>{t("Software design examples")}</h2>
            <p>{t("Explore the software design and see what has been tested so far. The interactive examples illustrate how the software works using sample data.")}</p>
          </div>
          <div className="engineering-evidence-list">
            {engineeringCases.map((item) => (
              <article key={item.id}>
                <h3>{t(item.product)}</h3>
                <p className="lead">{t(item.title)}</p>
                <SystemDiagram item={item} />
                <ul>
                  {item.capabilities.map(([name, body]) => (
                    <li key={name}>
                      <strong>{t(name)}</strong>
                      <p>{t(body)}</p>
                    </li>
                  ))}
                </ul>
                <div className="evidence-note"><h4>{t("Development and testing status")}</h4><p>{t(item.evidence)}</p><p>{t(item.limit)}</p></div>
                <div className="engineering-case-actions">
                  <LinkButton href={item.href} secondary>{t("Explore this product")}</LinkButton>
                  {item.id === "canvas" ? (
                    <a className="text-link" href={localHref("/products/laofu-canvas#canvas-enquiry")}>{t("Ask about laofu canvas")}<Arrow /></a>
                  ) : (
                    <LinkButton href={`/contact?topic=${item.id === "ambulance" ? "ambulance-ai" : "intelligent-operator"}`}>{t(item.action)}</LinkButton>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section feature-section">
        <div className="container two-column">
          <div>
            <h2>{t("How would this work at your site?")}</h2>
          </div>
          <div>
            <p className="lead">{t("Start with the operating environment and the people using the system.")}</p>
            <p>{t("We review your terminology, data sources and existing systems, then identify who checks the results. A demonstration of one task can help you decide whether to proceed.")}</p>
            <LinkButton href={localHref("/services")} secondary>{t("Explore our engineering services")}</LinkButton>
          </div>
        </div>
      </section>
      <EngineeringEnquiry />
    </>
  );
}
