import { useLanguage } from "../i18n";
import { Arrow, PageIntro, ProjectCTA } from "../components/site/Site";

export default function Company() {
  const { t, localHref } = useLanguage();
  return (
    <>
      <PageIntro
        eyebrow={t("FUYERA INTELLIGENCE")}
        title={t("We build smart devices and AI systems.")}
      >
        <p>{t("Fuyera develops controllers, cloud software, mobile apps and AI workflows, and joins them into systems that people can operate.")}</p>
      </PageIntro>
      <section className="section section-after-intro">
        <div className="container company-editorial">
          <div className="company-statement">
            <p className="eyebrow">{t("OUR FOCUS")}</p>
            <h2>{t("One system,")}<br />{t("not separate parts.")}</h2>
          </div>
          <div>
            <p className="large-copy">{t("A device is only useful when someone can see what it is doing, understand a problem and act on it. We work on that whole path.")}</p>
            <p>{t("You can start anywhere: use a solution we already have, ask us to build one, or buy a single board and do the rest yourself.")}</p>
            <a className="text-link" href={localHref("/solutions")}>{t("See our solutions")}<Arrow />
            </a>
          </div>
        </div>
      </section>
      <section className="section feature-section">
        <div className="container">
          <p className="eyebrow">{t("WHAT WE WORK ON")}</p>
          <div className="company-principles">
            <article>
              <h2>{t("Solutions")}</h2>
              <p>{t("Ambulance disinfection management, connected equipment, and emergency mission and call records. Each is adapted and checked for its site.")}</p>
            </article>
            <article>
              <h2>{t("AI & custom development")}</h2>
              <p>{t("AI workflows, consoles, apps, firmware and boards built for one customer’s job, with the scope and handover agreed first.")}</p>
            </article>
            <article>
              <h2>{t("Hardware store")}</h2>
              <p>{t("Modules, boards and computers are sold through the Fuyera store. Parts lists, quantities and custom hardware are quoted for each request.")}</p>
            </article>
          </div>
          <a className="text-link section-link" href={localHref("/technology")}>{t("Explore our engineering capabilities")}<Arrow />
          </a>
          <p>{t("We also publish two apps for personal use, laofu canvas and Anchor.")} <a href={localHref("/products")}>{t("See our software")}</a></p>
        </div>
      </section>
      <section className="section">
        <div className="container founder-section">
          <div className="founder-mark" aria-hidden="true">{t("FY")}<span>{t("PRODUCT × ENGINEERING")}</span>
          </div>
          <div>
            <p className="eyebrow">{t("FOUNDER")}</p>
            <h2>{t("Fu Ye")}</h2>
            <p>{t("Fu Ye’s background spans product development, hardware and software engineering. At Fuyera, that perspective informs a focus on clear requirements, useful products and the work needed to bring an idea into operation.")}</p>
          </div>
        </div>
      </section>
      <section className="company-facts">
        <div className="container">
          <div>
            <span>{t("Company")}</span>
            <p>{t("Fuyera Intelligence Limited")}<br />{t("孚烨纳智能科技有限公司")}</p>
          </div>
          <div>
            <span>{t("Registered in")}</span>
            <p>{t("Hong Kong")}</p>
          </div>
          <div>
            <span>{t("Work with us")}</span>
            <a href={localHref("/contact")}>{t("Start a conversation")}<Arrow diagonal />
            </a>
          </div>
        </div>
      </section>
      <ProjectCTA />
    </>
  );
}
