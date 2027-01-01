import { flagship } from "../solutions";
import { useLanguage } from "../i18n";
import { LinkButton, ProjectCTA } from "../components/site/Site";
import "./equipment.css";

const scope = [
  ["Your existing machine", "Start with its functions, wiring and available interfaces. We assess what can be retained and what needs to change."],
  ["The controller and firmware", "We specify the board, display, enclosure and firmware to suit your equipment and its operating environment."],
  ["The console and mobile interface", "View device status, run history and alarms in one place. We define user roles and assess hosting options with your team."],
];
const connections = [
  ["Existing equipment", "Functions, wiring and available connections"],
  ["Controller or interface", "Agreed readings and control functions"],
  ["Web console and mobile app", "Device status, records and alerts"],
];
const compatibility = [
  ["Keep the existing controller", "Controller model, interface documentation and the readings or commands you need.", "Whether the available interfaces provide the required data and control access."],
  ["Change the firmware only", "Your device model, the change you need and the firmware version, if known. Just tell us whether you can build the firmware. No source files or passwords are needed.", "Whether the changes can be made and tested on the existing hardware."],
  ["Add or replace a controller", "Wiring, equipment functions, available space and operating conditions.", "Which connections and control functions a new controller must support."],
];
const handover = [
  ["Hardware", "Prototype configuration, wiring information and agreed design files."],
  ["Device software", "Firmware, configuration and update instructions within the agreed scope."],
  ["System integration", "Interface definitions, console or app features, and deployment instructions."],
  ["Verification and support", "Agreed acceptance tests and test records, known limitations, and maintenance responsibilities."],
];
const questions = [
  ["Can you connect equipment we already use?", "We start by reviewing the equipment, its interfaces and operating conditions. Compatibility and any changes to its controls are confirmed before implementation."],
  ["Can the system run on our own server?", "We can assess whether the system will run on your own server or in the cloud. Before development, we agree on data access and who will host, update and maintain the system."],
  ["Can you develop just the firmware?", "Yes. We can develop or update firmware for your existing hardware. We first check the board, the available development tools and how to test the functions you need."],
  ["What should we send for a first discussion?", "Tell us the equipment type, controller model and available interfaces, if known. Include the number of machines, where they operate and what you want to monitor or control. A non-confidential sketch can help."],
];

export default function ConnectedEquipment() {
  const { t, localHref, locale } = useLanguage();
  return (
    <div className="equipment-connected">
      <section className="equipment-intro">
        <div className="container">
          <nav className="equipment-breadcrumb" aria-label={t("Breadcrumb")}><a href={localHref("/solutions")}>{t("Solutions")}</a><span aria-hidden="true">/</span><span aria-current="page">{t("Connected equipment")}</span></nav>
          <div className="equipment-hero-grid">
            <div>
              <h1>{t("Connect and monitor your existing equipment.")}</h1>
              <p className="lead">{t("Add a controller and firmware to your machine or use its existing interfaces. Check status, alarms and run history on the web or on a phone.")}</p>
              <p className="equipment-stage">{t("We tailor the system to your equipment. Together we define the interfaces, language, deployment options and acceptance tests.")}</p>
              <div className="home-actions"><LinkButton href="/contact?topic=connected-equipment">{t("Discuss your equipment")}</LinkButton><a className="text-link" href="#scope">{t("See how it connects")}</a></div>
            </div>
            <figure className="equipment-product">
              <div className="pump-example">
                <img src="/images/controller.webp" width="900" height="456" alt={t("Touchscreen controller showing a pump and tank level")} />
                <dl>
                  <div><dt>{t("Pump station")}</dt><dd>{t("Online")}</dd></div>
                  <div><dt>{t("Tank level")}</dt><dd>62%</dd></div>
                  <div><dt>{t("Pump 1")}</dt><dd>{t("Running")}</dd></div>
                </dl>
              </div>
              <figcaption>{t("Pump station example. Product render and fictional readings.")}</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="section equipment-scope" id="scope">
        <div className="container">
          <div className="section-heading"><h2>{t("From the machine to the people who use it")}</h2><p>{t("We define the connections between the parts before building. You can commission the full system or the part you need.")}</p></div>
          <ol className="equipment-connection" aria-label={t("Illustrative system layout")}>
            {connections.map(([title, body], index) => <li key={title}>
              <h3>{t(title)}</h3><p>{t(body)}</p>
              {index < connections.length - 1 && <svg className="equipment-connector" width="36" height="20" viewBox="0 0 36 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M1 10h32m-7-7 7 7-7 7" /></svg>}
            </li>)}
          </ol>
          <details className="equipment-expand equipment-connection-details">
            <summary>{t("How the parts work together")}</summary>
            <dl className="equipment-scope-details">{scope.map(([title, body]) => <div key={title}><dt>{t(title)}</dt><dd>{t(body)}</dd></div>)}</dl>
          </details>
          <div className="equipment-compatibility">
            <h3>{t("What can stay, and what needs to change?")}</h3>
            <p>{t("Start with the information you have. We’ll check compatibility and tell you what else we need before we quote.")}</p>
            <div className="equipment-options">{compatibility.map(([approach, input, assessment]) => <details className="equipment-expand" key={approach}>
              <summary>{t(approach)}</summary>
              <dl><div><dt>{t("What to share")}</dt><dd>{t(input)}</dd></div><div><dt>{t("What we assess")}</dt><dd>{t(assessment)}</dd></div></dl>
            </details>)}</div>
            <p className="small-note">{t("Before choosing an approach, we agree on the connections and which commands the system may send. We also plan a bench test using your equipment or a representative setup.")}</p>
          </div>
          <div className="equipment-delivery" id="handover">
            <h3>{t("What you’ll receive")}</h3>
            <p>{t("Depending on the project, this may include wiring diagrams, firmware, a monitoring console and test records. We agree on the deliverables and acceptance criteria before work starts.")}</p>
            <div className="equipment-mid-enquiry">
              <LinkButton href="/contact?topic=connected-equipment">{t("Discuss your equipment")}</LinkButton>
              <LinkButton href="/contact?topic=firmware" secondary>{t("Discuss firmware development")}</LinkButton>
            </div>
            <details className="equipment-expand equipment-handover-details">
              <summary>{t("Review deliverables and responsibilities")}</summary>
              <dl className="feature-list equipment-handover">{handover.map(([name, description]) => <div key={name}><dt>{t(name)}</dt><dd>{t(description)}</dd></div>)}</dl>
              <p>{t("Your project agreement sets out design ownership, access to source code, third-party costs and maintenance responsibilities. We discuss certification, moulds or other production tooling, and production quantities separately.")}</p>
            </details>
          </div>
          <div className="resource-links">
            <LinkButton href="/services/firmware-development" secondary>{t("See the firmware checklist and test plan")}</LinkButton>
            <LinkButton href="/services#hardware-engineering" secondary>{t("Hardware customisation")}</LinkButton>
          </div>
        </div>
      </section>
      <section className="section" id="acceptance">
        <div className="container equipment-acceptance">
          <div><h2>{t("Can you trace a reading after a network outage?")}</h2><p className="lead">{t("The pump station above is online. What should happen to a tank reading taken while the controller is offline?")}</p><p>{t("This is a proposed acceptance test. Results depend on the device, firmware and configuration used.")}</p></div>
          <div><div className="equipment-test-result"><h3>{t("Expected result")}</h3><p>{t("Once the connection returns, the console should show exactly one record for the 62% reading, with the original device ID and timestamp.")}</p></div>
          <details className="equipment-expand equipment-test-method">
            <summary>{t("How to run the test and what to record")}</summary>
            <p className="equipment-test-setup">{t("First record the device model, firmware version and configuration. Agree on the outage duration and recovery time to test. Keep the device powered throughout.")}</p>
            <ol className="equipment-checks">
            {[
              ["Record locally", "Simulate a 62% tank reading while the controller is offline. Check the reading, timestamp and device ID in the local record."],
              ["Restore the connection", "Compare the device record with what reaches the console. Check for missing or duplicated records."],
              ["Review the outcome", "Check what operators see during the network outage, how the device retries the upload and which limits need documenting."],
            ].map(([title, body]) => <li key={title}><h3>{t(title)}</h3><p>{t(body)}</p></li>)}
            </ol>
          <p className="small-note equipment-test-evidence">{t("Keep the test date, actual outage and recovery times, device and console records, and any exceptions with the result. Power-loss recovery requires a separate test.")}</p>
          </details>
          <a className="text-link equipment-worksheet" download={`Fuyera-pump-outage-${locale.toLowerCase()}.csv`} href={localHref("/downloads/pump-outage.csv")}>{t("Download the blank test worksheet (CSV)")}<span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </section>
      <section className="section equipment-example">
        <div className="container two-column">
          <div><h2>{t("An application in vehicle disinfection management")}</h2><p>{t("A controller runs the cycle, while a console and mobile interface provide records and alarms. The same engineering questions apply to other connected equipment.")}</p><LinkButton href="/solutions/vehicle-disinfection">{t("Explore disinfection management")}</LinkButton></div>
          <div className="equipment-readiness"><h3>{t("Availability")}</h3><p>{t(flagship.status)}</p><p className="small-note">{t("The website uses illustrative interfaces with fictional data. Device images are product renders.")}</p></div>
        </div>
      </section>
      <section className="section equipment-questions">
        <div className="container two-column"><h2>{t("Before you start")}</h2><div className="equipment-answers">{questions.map(([q, a]) => <details className="equipment-expand" key={q}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}</div></div>
      </section>
      <ProjectCTA topic="connected-equipment" />
    </div>
  );
}
