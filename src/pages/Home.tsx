import { useLanguage } from "../i18n";
import { storeHref, storeLines } from "../content";
import { flagship, otherSolutions, startSteps, ways } from "../solutions";
import { AiWork, SystemScene } from "../components/site/System";
import { Arrow, LinkButton, ProjectCTA } from "../components/site/Site";

export default function Home() {
  const { locale, t, localHref } = useLanguage();
  return (
    <>
      <section className="home-intro">
        <div className="container">
          <h1>{t("We build smart devices")}<br />{t("and AI systems.")}</h1>
          <div>
            <p>{t("Controllers, cloud software, mobile apps and AI workflows, built as one system by one team. Use a ready-made solution, have us build yours, or just buy the hardware.")}</p>
            <div className="home-actions">
              <LinkButton href="/contact">{t("Tell us what you need")}</LinkButton>
              <LinkButton href="/solutions" secondary>{t("See our solutions")}</LinkButton>
            </div>
          </div>
        </div>
      </section>
      <SystemScene />
      <section className="section">
        <div className="container">
          <h2>{t("Three ways to work with us")}</h2>
          <div className="ways">
            {ways.map((way) => (
              <article key={way.title}>
                <h3>{t(way.title)}</h3>
                <p>{t(way.body)}</p>
                <p className="way-price">{t(way.price)}</p>
                <a className="text-link" href={way.href === "store" ? storeHref("/", locale) : localHref(way.href)}>{t(way.link)}<Arrow /></a>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section solution-band" id="solutions">
        <div className="container">
          <h2>{t("Solutions")}</h2>
          <div className="flagship">
            <div>
              <h3>{t(flagship.name)}</h3>
              <p>{t(flagship.short)}</p>
              <p className="stage-note">{t(flagship.status)}</p>
              <LinkButton href={flagship.href} secondary>{t("See how it works")}</LinkButton>
            </div>
            <dl>{flagship.views.map(([place, body]) => <div key={place}><dt>{t(place)}</dt><dd>{t(body)}</dd></div>)}</dl>
          </div>
          <div className="other-solutions">
            {otherSolutions.map((item) => (
              <article key={item.id}>
                <h3><a href={localHref(`/solutions#${item.id}`)}>{t(item.name)}</a></h3>
                <p>{t(item.body)}</p>
                <p className="stage-note">{t(item.status)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section" id="build">
        <div className="container">
          <div className="section-heading">
            <h2>{t("AI and custom development")}</h2>
            <p>{t("Start with one job that repeats every day and is easy to check. We build a working version, then you decide whether to extend it.")}</p>
          </div>
          <AiWork />
          <a className="text-link section-link" href={localHref("/services")}>{t("See AI & custom development")}<Arrow /></a>
        </div>
      </section>
      <section className="section services-section" id="hardware">
        <div className="container hardware-grid">
          <div>
            <h2>{t("Hardware store")}</h2>
            <p>{t("Controllers, displays and wireless modules of the kind our solutions use, sold on their own. If you need a change, we make it a custom job.")}</p>
            <ul>
              {storeLines.map((line) => <li key={line.path}><a href={storeHref(line.path, locale)}>{t(line.name)}</a><span>{t(line.short)}</span></li>)}
            </ul>
            <LinkButton href={storeHref("/", locale)}>{t("Go to the hardware store")}</LinkButton>
          </div>
          <figure>
            <img src="/images/hardware-kit.webp" alt={t("Controller, development boards, wireless modules and a camera module laid out together")} width="1100" height="462" loading="lazy" />
            <figcaption>{t("Product renders, not photos. Sizes are approximate.")}</figcaption>
          </figure>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <h2>{t("How to start")}</h2>
          <ol className="start-steps">
            {startSteps.map(([title, body], i) => <li key={title}><span aria-hidden="true">{i + 1}</span><h3>{t(title)}</h3><p>{t(body)}</p></li>)}
          </ol>
        </div>
      </section>
      <ProjectCTA />
    </>
  );
}
