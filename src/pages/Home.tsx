import { useLanguage } from "../i18n";
import {
  EngineeringShowcase,
  ProductOverview,
} from "../components/site/Portfolio";
import { services, storeHref, storeLines } from "../content";
import {
  BrandForm,
  LinkButton,
  ProjectCTA,
  Arrow,
} from "../components/site/Site";

export default function Home() {
  const { locale, t, localHref } = useLanguage();
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{t("HARDWARE, SOFTWARE & AI ENGINEERING")}</p>
            <h1>{t("From a development board")}<br />
              <span>{t("to a working AI system.")}</span>
            </h1>
            <p className="lead">{t("Buy the parts, have a whole BOM sourced, or ask us to build the hardware and software around your task.")}</p>
            <div className="hero-actions">
              <LinkButton href={storeHref("/", locale)}>{t("Shop hardware")}</LinkButton>
              <LinkButton href={localHref("/contact")} secondary>{t("Discuss your requirements")}</LinkButton>
            </div>
          </div>
          <BrandForm />
        </div>
        <div className="container hero-foot">
          <span>{t("Boards & modules · Custom hardware · Edge AI · Software")}</span>
          <a href={localHref("#engineering")}>{t("See the engineering")}<span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>
      <section className="section" id="hardware">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t("HARDWARE STORE")}</p>
              <h2>{t("Start with one part")}<br />{t("or the whole build.")}</h2>
            </div>
            <a className="text-link" href={storeHref("/", locale)}>{t("Visit the store")}<Arrow />
            </a>
          </div>
          <div className="service-list">
            {storeLines.map((line) => (
              <a className="service-row" href={storeHref(line.path, locale)} key={line.path}>
                <h3>{t(line.name)}</h3>
                <div>
                  <p>{t(line.short)}</p>
                  <span>{t(line.detail)}</span>
                </div>
                <Arrow diagonal />
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="section project-section" id="products">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t("PROJECTS & SOFTWARE")}</p>
              <h2>{t("See what we")}<br />{t("are building.")}</h2>
            </div>
            <a className="text-link" href={localHref("/products")}>{t("View all projects")}<Arrow />
            </a>
          </div>
          <ProductOverview />
        </div>
      </section>
      <EngineeringShowcase />
      <section className="section services-section" id="business-model">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t("WORK WITH FUYERA")}</p>
              <h2>{t("Start with what")}<br />{t("you need to change.")}</h2>
            </div>
            <p>{t("Change a board, adapt a product, connect a workflow or develop a prototype. Choose the starting point that fits your project.")}</p>
          </div>
          <div className="service-list">
            {services.map((s) => (
              <a className="service-row" href={localHref(`/services#${s.id}`)} key={s.id}>
                <h3>{t(s.name)}</h3>
                <div>
                  <p>{t(s.short)}</p>
                  <span>{t(s.outcome)}</span>
                </div>
                <Arrow diagonal />
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="company-strip" id="about">
        <div className="container">
          <p className="eyebrow">{t("FUYERA INTELLIGENCE")}</p>
          <div>
            <h2>{t("Hardware, software")}<br />{t("and working systems.")}</h2>
            <p>{t("Fuyera supplies hardware, develops software and builds AI systems for engineering teams, businesses and individual users.")}</p>
            <a className="text-link" href={localHref("/company")}>{t("About Fuyera")}<Arrow />
            </a>
          </div>
        </div>
      </section>
      <ProjectCTA />
    </>
  );
}
