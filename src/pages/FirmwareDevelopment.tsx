import { useLanguage } from "../i18n";
import { Arrow, LinkButton, ProjectCTA } from "../components/site/Site";
import "./equipment.css";

const brief = [
  ["The hardware and current behaviour", "Give the device or board model and the current firmware version, if known. Describe what it does today and which existing functions must remain unchanged."],
  ["The change and its acceptance test", "Describe one change in terms your team can check. Include the input, expected response and operating conditions. Add a target date if you have one."],
  ["The development materials available", "Tell us whether you have source code, build tools, interface documentation and a sample device. A description is enough for the first email. We can agree how to review technical files later."],
] as const;

const checks = [
  ["Record the setup", "Record the board model, firmware build and configuration. Agree how the test will generate ten numbered readings and how both ends will record their arrival."],
  ["Disconnect and reconnect", "In the bench setup, disconnect the network after reading three and reconnect after reading seven. Keep the device powered and continue generating the remaining readings."],
  ["Compare the records", "Check all ten record IDs in the device and server logs. Record missing or duplicated entries, changed timestamps and the time taken to complete the upload."],
] as const;

const questions = [
  ["Can you assess a device if we do not have its source code?", "Yes, an initial assessment can start with the model and a description of the change. We then check the documentation, development tools and access available. Modifying the original firmware or writing a replacement depends on those findings."],
  ["Does a firmware project include source code?", "We agree source code access, build instructions, file formats and ownership before work starts. The quote identifies the firmware, documentation and test records included in the handover."],
  ["Can we commission only the firmware?", "Yes. Firmware can be a separate project on your existing hardware. If the change also needs a controller, console or integration, we identify that work and agree its scope with you."],
] as const;

export function FirmwareDevelopment() {
  const { t, localHref } = useLanguage();
  return (
    <div className="equipment-connected">
      <section className="equipment-intro">
        <div className="container">
          <nav className="equipment-breadcrumb" aria-label={t("Breadcrumb")}>
            <a href={localHref("/services")}>{t("Custom engineering")}</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{t("Firmware development")}</span>
          </nav>
          <div className="equipment-hero-grid">
            <div>
              <h1>{t("Embedded firmware development for existing hardware.")}</h1>
              <p className="lead">{t("Develop or update the code that runs your device. We help define the change, assess the existing hardware and agree how to test the result.")}</p>
              <div className="home-actions">
                <LinkButton href="/contact?topic=firmware">{t("Discuss firmware development")}</LinkButton>
                <a className="text-link" href="#brief">{t("Prepare your firmware brief")}<Arrow /></a>
              </div>
              <p className="equipment-stage">{t("Tell us the device model and the function you need. Other project details can follow after the initial discussion.")}</p>
            </div>
            <dl className="feature-list">
              <div><dt>{t("Typical change")}</dt><dd>{t("Change how a controller records readings, responds to an input or handles a lost connection.")}</dd></div>
              <div><dt>{t("Feasibility")}</dt><dd>{t("Check whether the change can be built, installed and tested on your board with the materials available.")}</dd></div>
              <div><dt>{t("Handover")}</dt><dd>{t("Agree the firmware build, update instructions, test records and support included in the project.")}</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section equipment-scope" id="brief">
        <div className="container two-column">
          <div>
            <h2>{t("What to send for a firmware assessment")}</h2>
            <p className="lead intro-copy">{t("Start with the model and the change you need. Use this checklist to add the details you already know.")}</p>
            <p className="small-note">{t("Don’t send source code, credentials or confidential files in your first email. We’ll agree how to review technical materials if needed.")}</p>
          </div>
          <div className="equipment-answers">
            {brief.map(([title, text]) => (
              <details className="equipment-expand" key={title}>
                <summary>{t(title)}</summary><p>{t(text)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="acceptance">
        <div className="container equipment-acceptance">
          <div>
            <h2>{t("Turn a change request into an acceptance test")}</h2>
            <p className="lead">{t("For example, a device may need to retain readings during a network outage and upload them after reconnecting. The test should define which records must arrive and how the result will be checked.")}</p>
            <p className="small-note equipment-test-evidence">{t("Illustrative test plan. This is a proposed method, with no claimed result for your device.")}</p>
            <div className="resource-links">
              <a href={localHref("/solutions/connected-equipment#acceptance")}>{t("See the equipment outage test and blank worksheet")}<Arrow /></a>
            </div>
          </div>
          <div>
            <div className="equipment-test-result">
              <h3>{t("Expected result")}</h3>
              <p>{t("Each of the ten readings reaches the server once, with its original ID and timestamp. Record the actual outcome and any exceptions against this expectation.")}</p>
            </div>
            <details className="equipment-expand equipment-test-method">
              <summary>{t("Review the example test steps")}</summary>
              <ol className="equipment-checks">
                {checks.map(([title, text]) => <li key={title}><h3>{t(title)}</h3><p>{t(text)}</p></li>)}
              </ol>
              <p>{t("This example covers network recovery. Power loss, storage limits and other operating conditions need separate tests where relevant.")}</p>
            </details>
            <div className="equipment-mid-enquiry">
              <LinkButton href="/contact?topic=firmware">{t("Discuss your firmware requirements")}</LinkButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section equipment-questions">
        <div className="container two-column">
          <h2>{t("Before commissioning firmware development")}</h2>
          <div className="equipment-answers">
            {questions.map(([question, answer]) => (
              <details className="equipment-expand" key={question}>
                <summary>{t(question)}</summary><p>{t(answer)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <ProjectCTA topic="firmware" />
    </div>
  );
}
