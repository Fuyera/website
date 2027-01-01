import { useLanguage } from "../i18n";
import { Arrow, LinkButton } from "../components/site/Site";
import { FleetVideo } from "../components/site/FleetVideo";
import "./equipment.css";

const walkthrough = [
  ["Follow a vehicle", "On Live map, choose a moving vehicle. Drag the timeline, try Replay, then choose Go live. Compare the position, speed and time as you move between history and live data."],
  ["Investigate an alert", "Open Alerts and select a cargo temperature event. Check where it happened and the vehicle’s speed around that time. Use the same vehicle’s timeline to review the trip."],
  ["Check a depot visit", "Open Geofences and choose a delivery hub. Compare arrivals, departures and dwell times with the vehicle’s history. In Trips, open a trip to review its route and distance."],
];

const integration = [
  ["Terminals and data", "Identify your tracker models, protocol versions and required readings. We assess the available interfaces and agree how to validate real device data."],
  ["Operators and alerts", "Define who needs access to each fleet, which events need attention and how an operator records the outcome."],
  ["Hosting and records", "Agree on hosting, map coverage, data retention, backups and maintenance responsibilities before deployment."],
  ["Acceptance and handover", "Agree on a pilot with your hardware. Check location timestamps, recovery after a lost connection, alert records and access permissions. Record the results and hand over the agreed configuration and operating instructions."],
];

const questions = [
  ["Can I use my existing GPS trackers?", "Compatibility depends on the tracker and its protocol. The open-source project includes simulated JT/T 808 terminals. Share your tracker model and protocol documentation so we can assess a connection and plan a hardware test."],
  ["Can I run the platform on my own server?", "The source and local setup instructions are available under the Apache 2.0 licence. For a deployment, we assess capacity, access, backups and operating responsibilities with your team."],
  ["What can I change in the public demo?", "Visitor access is read-only. You can explore the map, alerts, geofences and reports. The repository explains how to run a local demo for administrator actions such as editing a geofence or triggering a simulated incident."],
];

export function FleetMonitoring() {
  const { t, localHref } = useLanguage();
  return (
    <>
      <section className="equipment-intro">
        <div className="container">
          <nav className="equipment-breadcrumb" aria-label={t("Breadcrumb")}>
            <a href={localHref("/solutions")}>{t("Solutions")}</a><span aria-hidden="true">/</span><span aria-current="page">{t("Fleet monitoring")}</span>
          </nav>
          <div className="equipment-hero-grid">
            <div>
              <h1>{t("Open-source fleet monitoring")}</h1>
              <p className="lead">{t("Use Fleet Platform to track 36 simulated vehicles in Singapore, replay trips and investigate cargo temperature alerts.")}</p>
              <div className="equipment-service-links">
                <LinkButton href="https://fleet.fuyera.com/">{t("Try the English fleet demo")}</LinkButton>
                <a className="text-link" href="https://github.com/Fuyera/fleet-platform">{t("GitHub source (Apache 2.0)")}<Arrow diagonal /></a>
              </div>
              <p className="equipment-stage">{t("The demo is read-only. All data is fictional and resets daily.")}</p>
            </div>
            <FleetVideo priority />
          </div>
        </div>
      </section>
      <section className="section section-after-intro" id="demo-workflow">
        <div className="container">
          <div className="section-heading">
            <h2>{t("Try one complete dispatch workflow")}</h2>
            <p>{t("Open the English demo and choose Enter demo with the prefilled guest details. Follow these steps to assess whether the workflow fits your team.")}</p>
          </div>
          <ol className="start-steps">
            {walkthrough.map(([title, body], index) => (
              <li key={title}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><h3>{t(title)}</h3><p>{t(body)}</p></li>
            ))}
          </ol>
          <div className="resource-links">
            <a href="https://github.com/Fuyera/fleet-platform/blob/main/README.en.md">{t("Read the English setup and evaluation guide")}<Arrow diagonal /></a>
          </div>
        </div>
      </section>
      <section className="section equipment-scope" id="integration">
        <div className="container two-column">
          <div>
            <h2>{t("Plan the connection to your fleet")}</h2>
            <p className="lead">{t("Use the demo to review the workflow. Real terminals, network conditions and operating requirements need a separate project assessment.")}</p>
            <div className="equipment-mid-enquiry"><LinkButton href="/contact?topic=fleet-monitoring">{t("Discuss fleet monitoring")}</LinkButton></div>
          </div>
          <dl className="feature-list">{integration.map(([title, body]) => <div key={title}><dt>{t(title)}</dt><dd>{t(body)}</dd></div>)}</dl>
        </div>
      </section>
      <section className="section equipment-questions">
        <div className="container two-column">
          <div>
            <h2>{t("Questions before an integration")}</h2>
            <div className="resource-links">
              <a href={localHref("/solutions/connected-equipment")}>{t("Explore equipment integration")}<Arrow /></a>
              <a href={localHref("/services/firmware-development")}>{t("Explore firmware development")}<Arrow /></a>
            </div>
          </div>
          <div className="equipment-answers">{questions.map(([question, answer]) => <details className="equipment-expand" key={question}><summary>{t(question)}</summary><p>{t(answer)}</p></details>)}</div>
        </div>
      </section>
      <section className="project-cta">
        <div className="container">
          <div><h2>{t("Discuss your fleet monitoring project")}</h2><p>{t("Tell us your vehicle types, existing trackers and the workflow you want to improve. A short description is enough for a first discussion.")}</p></div>
          <LinkButton href="/contact?topic=fleet-monitoring">{t("Ask about adapting it to your fleet")}</LinkButton>
        </div>
      </section>
    </>
  );
}
