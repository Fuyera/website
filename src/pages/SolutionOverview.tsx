import { useState } from "react";
import { useLanguage } from "../i18n";
import { flagship, otherSolutions } from "../solutions";
import { SystemScene } from "../components/site/System";
import { ProfessionalProducts } from "../components/site/Portfolio";
import { Arrow, LinkButton, ProjectCTA } from "../components/site/Site";
import "./equipment.css";

const fleetVideoId = "XZEH4UX8LFk";

export function SolutionOverview() {
  const { t, localHref } = useLanguage();
  const [connected, records] = otherSolutions;
  const [playing, setPlaying] = useState(false);
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <h1>{t("Equipment monitoring and ambulance systems")}</h1>
          <div className="lead intro-copy"><p>{t("Connect existing equipment, track ambulance disinfection cycles or explore our prototypes for reviewing mission and call records.")}</p></div>
          <nav className="solution-jump-links" aria-label={t("Find a solution")}>
            <a href="#connected-equipment">{t("Connect existing equipment")}<Arrow /></a>
            <a href="#vehicle-disinfection">{t("Track ambulance disinfection")}<Arrow /></a>
            <a href="#emergency-records">{t("Review mission and call records")}<Arrow /></a>
            <a href="#fleet-platform">{t("Try the fleet monitoring demo")}<Arrow /></a>
          </nav>
        </div>
      </section>
      <section className="section solution-band" id={flagship.id}>
        <div className="container flagship">
          <div>
            <h2>{t(flagship.name)}</h2>
            <p>{t(flagship.short)}</p>
            <p className="stage-note">{t(flagship.status)}</p>
            <LinkButton href={flagship.href}>{t("How cycle tracking works")}</LinkButton>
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
            <LinkButton href="/solutions/connected-equipment">{t("Explore equipment integration")}</LinkButton>
          </div>
          <dl className="feature-list">
            <div><dt>{t("On the device")}</dt><dd>{t("A control board and touchscreen that connect to your existing machine, with firmware for its functions.")}</dd></div>
            <div><dt>{t("Remotely")}</dt><dd>{t("Live status, run history, alarms and permissions in a web console and on a phone.")}</dd></div>
            <div><dt>{t("With AI")}</dt><dd>{t("Summaries of alarms and run history can be added once the data is reliable.")}</dd></div>
            <div><dt>{t("Hosting")}</dt><dd>{t("If you need a server, we can assess cloud hosting or deployment on your own server.")}</dd></div>
          </dl>
        </div>
      </section>
      <section className="section services-section" id={records.id}>
        <div className="container">
          <div className="section-heading"><h2>{t(records.name)}</h2><p>{t(records.body)}</p></div>
          <ProfessionalProducts />
        </div>
      </section>
      <section className="section" id="fleet-platform">
        <div className="container">
          <div className="section-heading">
            <div>
              <h2>{t("Fleet Platform: open-source fleet monitoring")}</h2>
              <p className="stage-label">{t("Open source. Live demo with simulated data.")}</p>
            </div>
            <p>{t("Follow vehicles on a live map, replay earlier trips and review alerts such as a cargo temperature out of range. The public demo runs a simulated fleet of 36 vehicles in Singapore. It is not a customer deployment.")}</p>
          </div>
          <figure className="demo-video">
            {playing ? (
              <iframe src={`https://www.youtube-nocookie.com/embed/${fleetVideoId}?rel=0`} title={t("Video tour of the Fleet Platform demo")} allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
            ) : (
              <a className="demo-video-load" href={`https://www.youtube.com/watch?v=${fleetVideoId}`} onClick={(event) => { event.preventDefault(); setPlaying(true); }}>
                <img src="/media/fleet-platform-poster.webp" alt={t("Fleet Platform live map of Singapore with a cargo temperature alert")} width="1280" height="720" loading="lazy" />
                <span>{t("Load the video from YouTube")}</span>
              </a>
            )}
            <figcaption>{t("A two-minute tour of the demo, narrated in English with captions. All data is simulated. The player connects to YouTube only after you choose to load it.")}</figcaption>
          </figure>
          <div className="resource-links">
            <a href="https://fleet.fuyera.com/">{t("Open the live demo. Visitor access is read-only and the data resets daily.")}<Arrow diagonal /></a>
            <a href="https://github.com/Fuyera/fleet-platform">{t("View the source on GitHub, under the Apache 2.0 licence")}<Arrow diagonal /></a>
            <a href={localHref("/contact")}>{t("Ask about adapting it to your fleet")}<Arrow /></a>
          </div>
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
    ["Leave the vehicle", "A countdown allows time to leave and close the doors. The vehicle must be empty before misting starts."],
    ["Misting", "The unit runs by itself while the screen shows the time left and a do-not-enter message."],
    ["Post-misting hold", "The vehicle remains closed during the timed hold after misting. The system marks the cycle as complete when the timer ends."],
    ["Record", "The console shows the time, mode and reported result of each cycle. The unit is designed to store records offline and upload them when the connection returns. Recovery needs to be tested on the proposed device and firmware."],
  ];
  return (
    <>
      <section className="equipment-intro equipment-disinfection">
        <div className="container">
          <nav className="equipment-breadcrumb" aria-label={t("Breadcrumb")}><a href={localHref("/solutions")}>{t("Solutions")}</a><span aria-hidden="true">/</span><span aria-current="page">{t(flagship.name)}</span></nav>
          <div className="equipment-hero-grid">
            <h1>{t(flagship.name)}</h1>
            <div>
              <p className="lead">{t(flagship.short)}</p>
              <dl className="equipment-current equipment-readiness-list">
                <div><dt>{t("Console")}</dt><dd>{t("In use. Available in Chinese only.")}</dd></div>
                <div><dt>{t("English version")}</dt><dd>{t("Sample screens only. We assess localisation separately.")}</dd></div>
                <div><dt>{t("Vehicle unit")}</dt><dd>{t("The new unit is undergoing prototype testing.")}</dd></div>
                <div><dt>{t("Overseas supply")}</dt><dd>{t("Subject to local registration and certification requirements.")}</dd></div>
              </dl>
              <LinkButton href={`/contact?topic=${flagship.id}`}>{t("Discuss this solution")}</LinkButton>
            </div>
          </div>
        </div>
      </section>
      <div className="equipment-interface-note"><p className="container">{t("The screens below illustrate the workflow with fictional data. The current management console is in Chinese.")}</p></div>
      <SystemScene />
      <section className="section">
        <div className="container">
          <h2>{t("How a disinfection cycle is recorded")}</h2>
          <ol className="start-steps run-steps">{steps.map(([title, body], i) => <li key={title}><span aria-hidden="true">{i + 1}</span><h3>{t(title)}</h3><p>{t(body)}</p></li>)}</ol>
        </div>
      </section>
      <section className="section services-section">
        <div className="container two-column">
          <h2>{t("What managers can do")}</h2>
          <dl className="feature-list">
            <div><dt>{t("Today")}</dt><dd>{t("Check each vehicle against the daily requirement and see which ones are overdue.")}</dd></div>
            <div><dt>{t("History")}</dt><dd>{t("Filter runs by date and vehicle, export them, and compare totals by day, month or device.")}</dd></div>
            <div><dt>{t("Alarms")}</dt><dd>{t("See when each alarm occurred and what the device reported. Add a note about how your team responded.")}</dd></div>
            <div><dt>{t("Access")}</dt><dd>{t("Administrators, maintainers and users have separate roles. Each organisation sees only its own devices.")}</dd></div>
            <div><dt>{t("Remote start")}</dt><dd>{t("A person must confirm that the vehicle is empty. Commands are not sent to a device that is offline.")}</dd></div>
          </dl>
        </div>
      </section>
      <section className="section">
        <div className="container two-column">
          <h2>{t("Availability and project requirements")}</h2>
          <dl className="feature-list">
            <div><dt>{t("Console")}</dt><dd>{t("The management console is available in Chinese. We assess English localisation and evaluation requirements for each project.")}</dd></div>
            <div><dt>{t("Vehicle unit")}</dt><dd>{t("The new unit is undergoing prototype testing. Final specifications depend on how it will be installed.")}</dd></div>
            <div><dt>{t("Your market")}</dt><dd>{t("Requirements for disinfectants, electrical equipment and vehicle installations vary by country. We review the destination market and proposed configuration before quoting. Supply depends on local registration and certification requirements.")}</dd></div>
            <div><dt>{t("Use")}</dt><dd>{t("The vehicle must be empty during a run. Your infection-control team decides the product, dose and procedure.")}</dd></div>
          </dl>
        </div>
      </section>
      <section className="section equipment-questions">
        <div className="container two-column"><h2>{t("Questions before an international project")}</h2><dl className="equipment-answers">
          <div><dt>{t("Can we evaluate an English version?")}</dt><dd>{t("The current console is in Chinese. The English screens on this website use sample data. Contact us to discuss what an English-language evaluation would involve.")}</dd></div>
          <div><dt>{t("What happens when a vehicle is offline?")}</dt><dd>{t("The vehicle unit is designed to store cycle records locally and upload them when the connection returns. Recovery needs to be tested on the proposed device and firmware. Remote start commands are not sent to offline devices.")}</dd></div>
          <div><dt>{t("Can this be adapted to equipment we already have?")}</dt><dd>{t("We can review your equipment, interfaces and required records. Compatibility, installation and delivery scope are confirmed before quoting.")}</dd></div>
          <div><dt>{t("What does a completed cycle record show?")}</dt><dd>{t("A completed record shows that the device reported the end of a cycle. It does not establish whether disinfection was effective. The procedure, product efficacy and local requirements need separate assessment.")}</dd></div>
        </dl></div>
      </section>
      <section className="section">
        <div className="container two-column"><h2>{t("Have a different type of equipment?")}</h2><div><p>{t("See how we connect an existing machine to a controller, remote monitoring and a mobile interface.")}</p><LinkButton href="/solutions/connected-equipment">{t("Explore equipment integration")}</LinkButton></div></div>
      </section>
      <ProjectCTA topic="vehicle-disinfection" />
    </>
  );
}
