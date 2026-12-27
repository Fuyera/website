import { flagship } from "../solutions";
import { useLanguage } from "../i18n";
import { site, storeHref } from "../content";
import { Arrow, ProjectCTA } from "../components/site/Site";

export default function Company() {
  const { locale, t, localHref } = useLanguage();
  return (
    <>
      <section className="page-intro"><div className="container">
        <h1>{t("About Fuyera Intelligence")}</h1>
        <p className="lead intro-copy">{t("We develop controllers, firmware, web consoles and mobile interfaces for connected equipment. Fuyera Intelligence Limited is registered in Hong Kong.")}</p>
      </div></section>
      <section className="section section-after-intro">
        <div className="container company-editorial">
          <div className="company-statement"><h2>{t("From the machine to the operator")}</h2></div>
          <div>
            <p className="large-copy">{t("When a machine raises an alarm, the operator needs to know which unit reported it, when it happened and where to find the original record.")}</p>
            <p>{t("We start with your machine or product brief, check the interfaces and operating conditions, then design the controller and software around the tasks your team needs to perform.")}</p>
            <a className="text-link" href={localHref("/solutions/connected-equipment")}>{t("Explore connected equipment")}<Arrow /></a>
          </div>
        </div>
      </section>
      <section className="section feature-section">
        <div className="container two-column">
          <div>
            <h2>{t("What a project can include")}</h2>
            <p className="lead">{t("You can commission one part of a system or the whole project. Your quote sets out what’s included and how we’ll test it.")}</p>
            <a className="text-link" href={localHref("/services")}>{t("See development services")}<Arrow /></a>
          </div>
          <dl className="service-spec">
            {[
              ["Controller and firmware", "A board or display adapted to your interfaces, operating logic and installation constraints."],
              ["Console and mobile interface", "Device status, run history, alarms and access for the people who operate and maintain the equipment."],
              ["AI workflow", "An alarm summary that links back to the original records so a technician can check it before taking action."],
              ["Handover and support", "Design files, access to source code, test records, deployment notes and maintenance responsibilities are specified in the project agreement."],
            ].map(([heading, text]) => <div key={heading}><dt>{t(heading)}</dt><dd>{t(text)}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="section">
        <div className="container two-column">
          <div>
            <h2>{t("Products and projects")}</h2>
            <p className="lead">{t("Our ambulance disinfection project illustrates how the controller and monitoring software work together.")}</p>
            <p>{t(flagship.status)}</p>
            <a className="text-link" href={localHref("/technology")}>{t("Explore our engineering capabilities")}<Arrow /></a>
          </div>
          <div className="resource-links">
            <a href={localHref("/solutions/vehicle-disinfection")}>{t("Ambulance disinfection management")}<Arrow /></a>
            <a href={localHref("/solutions/connected-equipment")}>{t("Connected equipment")}<Arrow /></a>
            <a href={localHref("/products")}>{t("Our software")}<Arrow /></a>
            <a href={storeHref("/", locale)}>{t("Preview the hardware catalogue")}<Arrow diagonal /></a>
            <p className="small-note">{t("The store is in preview and is not accepting orders. Product pages show development and availability information.")}</p>
          </div>
        </div>
      </section>
      <section className="section feature-section">
        <div className="container founder-section">
          <div className="founder-mark" aria-hidden="true">{t("FY")}</div>
          <div>
            <h2>{t("Fu Ye")}</h2>
            <p>{t("Fu Ye founded Fuyera and works on hardware and software development, from the first product brief to handover.")}</p>
            <p>{t("Tell us what your equipment does, who uses it and what you’d like to change. We’ll let you know what else we need to assess the project.")}</p>
            <a className="text-link" href={localHref("/contact")}>{t("Discuss your requirements")}<Arrow /></a>
            <p className="founder-profile"><a href={site.founderLinkedIn} rel="me noopener">{t("Fu Ye on LinkedIn")}<Arrow diagonal /></a></p>
          </div>
        </div>
      </section>
      <section className="company-facts">
        <div className="container">
          <div><span>{t("Company")}</span><p>{t("Fuyera Intelligence Limited")}<br />{t("孚烨纳智能科技有限公司")}</p></div>
          <div><span>{t("Registered in")}</span><p>{t("Hong Kong")}</p></div>
          <div><span>{t("Engineering enquiries")}</span><a href="mailto:hello@fuyera.com">{t("hello@fuyera.com")}<Arrow diagonal /></a></div>
        </div>
      </section>
      <ProjectCTA />
    </>
  );
}
