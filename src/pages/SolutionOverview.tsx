import { useLanguage } from "../i18n";
import { flagship, otherSolutions } from "../solutions";
import { SystemScene } from "../components/site/System";
import { ProfessionalProducts } from "../components/site/Portfolio";
import { LinkButton, ProjectCTA } from "../components/site/Site";

export function SolutionOverview() {
  const { t } = useLanguage();
  const [connected, records] = otherSolutions;
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <h1>{t("Solutions for equipment and field teams.")}</h1>
          <div className="lead intro-copy"><p>{t("Devices, software and workflow put together for your site. Each solution states what is ready today and what still has to be confirmed.")}</p></div>
        </div>
      </section>
      <section className="section solution-band" id={flagship.id}>
        <div className="container flagship">
          <div>
            <h2>{t(flagship.name)}</h2>
            <p>{t(flagship.short)}</p>
            <p className="stage-note">{t(flagship.status)}</p>
            <LinkButton href={flagship.href}>{t("See how it works")}</LinkButton>
          </div>
          <dl>{flagship.views.map(([place, body]) => <div key={place}><dt>{t(place)}</dt><dd>{t(body)}</dd></div>)}</dl>
        </div>
      </section>
      <section className="section" id={connected.id}>
        <div className="container two-column">
          <div>
            <h2>{t(connected.name)}</h2>
            <p className="stage-label">{t(connected.status)}</p>
            <p>{t(connected.body)}</p>
            <LinkButton href={`/contact?topic=${connected.id}`}>{t("Discuss your equipment")}</LinkButton>
          </div>
          <dl className="feature-list">
            <div><dt>{t("On the device")}</dt><dd>{t("A control board and touchscreen that connect to your existing machine, with firmware for its functions.")}</dd></div>
            <div><dt>{t("Remotely")}</dt><dd>{t("Live status, run history, alarms and permissions in a web console and on a phone.")}</dd></div>
            <div><dt>{t("With AI")}</dt><dd>{t("Summaries of alarms and run history can be added once the data is reliable.")}</dd></div>
            <div><dt>{t("Hosting")}</dt><dd>{t("The system can run in the cloud or on your own server.")}</dd></div>
          </dl>
        </div>
      </section>
      <section className="section services-section" id={records.id}>
        <div className="container">
          <div className="section-heading"><h2>{t(records.name)}</h2><p>{t(records.body)}</p></div>
          <ProfessionalProducts />
        </div>
      </section>
      <ProjectCTA />
    </>
  );
}

export function VehicleDisinfection() {
  const { t, localHref } = useLanguage();
  const steps = [
    ["Choose a mode", "Select standard, intensive or a custom mode on the touchscreen."],
    ["Leave the vehicle", "Confirm that the vehicle is empty. A countdown gives people time to leave and close the doors."],
    ["Misting", "The unit runs by itself while the screen shows the time left and a do-not-enter message."],
    ["Settling", "The vehicle stays closed until the settling time ends. Only then is the run complete."],
    ["Record", "Time, mode and result go to the console. If the connection drops, the unit keeps the record and sends it later."],
  ];
  return (
    <>
      <section className="home-intro detail-intro">
        <div className="container">
          <div><a className="breadcrumb" href={localHref("/solutions")}>{t("← All solutions")}</a><h1>{t(flagship.name)}</h1></div>
          <div>
            <p>{t(flagship.short)}</p>
            <div className="home-actions"><LinkButton href={`/contact?topic=${flagship.id}`}>{t("Discuss this solution")}</LinkButton></div>
          </div>
        </div>
      </section>
      <SystemScene />
      <section className="section">
        <div className="container">
          <h2>{t("One run, from start to record")}</h2>
          <ol className="start-steps run-steps">{steps.map(([title, body], i) => <li key={title}><span aria-hidden="true">{i + 1}</span><h3>{t(title)}</h3><p>{t(body)}</p></li>)}</ol>
        </div>
      </section>
      <section className="section services-section">
        <div className="container two-column">
          <h2>{t("What managers can do")}</h2>
          <dl className="feature-list">
            <div><dt>{t("Today")}</dt><dd>{t("Check each vehicle against the daily requirement and see which ones are overdue.")}</dd></div>
            <div><dt>{t("History")}</dt><dd>{t("Filter runs by date and vehicle, export them, and compare totals by day, month or device.")}</dd></div>
            <div><dt>{t("Alarms")}</dt><dd>{t("See the cause and time of each alarm, and keep a note of how it was handled.")}</dd></div>
            <div><dt>{t("Access")}</dt><dd>{t("Administrators, maintainers and users have separate roles. Each organisation sees only its own devices.")}</dd></div>
            <div><dt>{t("Remote start")}</dt><dd>{t("A person must confirm that the vehicle is empty. Commands are not sent to a device that is offline.")}</dd></div>
          </dl>
        </div>
      </section>
      <section className="section">
        <div className="container two-column">
          <h2>{t("Ready now, and still to confirm")}</h2>
          <dl className="feature-list">
            <div><dt>{t("Console")}</dt><dd>{t("Live and in Chinese today. The English version is prepared as part of an international project.")}</dd></div>
            <div><dt>{t("Vehicle unit")}</dt><dd>{t("The new unit is in prototype testing. Final specifications follow the installed configuration.")}</dd></div>
            <div><dt>{t("Your market")}</dt><dd>{t("Disinfectant, electrical and vehicle rules differ by country. We confirm them before quoting for supply.")}</dd></div>
            <div><dt>{t("Use")}</dt><dd>{t("The vehicle must be empty during a run. Your infection-control team decides the product, dose and procedure.")}</dd></div>
          </dl>
        </div>
      </section>
      <ProjectCTA />
    </>
  );
}
