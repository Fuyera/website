import { useLanguage } from "../i18n";
import { storeHref, storeLines } from "../content";
import { flagship, otherSolutions, startSteps, ways } from "../solutions";
import { HomeCarousel } from "../components/site/HomeCarousel";
import { Arrow, LinkButton, ProjectCTA } from "../components/site/Site";

export default function Home() {
  const { locale, t, localHref } = useLanguage();
  return (
    <>
      <HomeCarousel />
      <section className="section">
        <div className="container">
          <h2>{t("What are you working on?")}</h2>
          <div className="ways">
            {ways.map((way) => (
              <article key={way.title}>
                <h3>{t(way.title)}</h3>
                <p>{t(way.body)}</p>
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
              <LinkButton href={flagship.href} secondary>{t("How cycle tracking works")}</LinkButton>
            </div>
            <dl>{flagship.views.map(([place, body]) => <div key={place}><dt>{t(place)}</dt><dd>{t(body)}</dd></div>)}</dl>
          </div>
          <div className="other-solutions">
            {otherSolutions.map((item) => (
              <article key={item.id}>
                <h3><a href={localHref(item.id === "connected-equipment" ? "/solutions/connected-equipment" : `/solutions#${item.id}`)}>{t(item.name)}</a></h3>
                <p>{t(item.body)}</p>
                <p className="stage-note">{t(item.status)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section" id="build">
        <div className="container home-work">
          <div>
            <h2>{t("AI for equipment monitoring")}</h2>
            <p>{t("How often has a machine raised the same alarm? An AI summary can flag repeated alerts and help technicians check each one against the original record.")}</p>
            <LinkButton href="/contact?topic=alarm-review" secondary>{t("Discuss alarm review")}</LinkButton>
          </div>
          <nav aria-label={t("Engineering services")}>
            {[
              ["/services#alarm-review", "Review an alarm summary"],
              ["/solutions/connected-equipment", "Connect existing equipment"],
              ["/services#hardware-engineering", "Customise a controller"],
              ["/services/firmware-development", "Develop or update firmware"],
              ["/technology", "Explore our engineering approach"],
            ].map(([href, label]) => <a key={href} className="text-link" href={localHref(href)}>{t(label)}<Arrow /></a>)}
          </nav>
        </div>
      </section>
      <section className="section services-section" id="hardware">
        <div className="container hardware-grid">
          <div>
            <h2>{t("Hardware catalogue")}</h2>
            <p className="preview-note">{t("The store is in preview and is not taking orders yet. Prices and availability may change.")}</p>
            {locale === "zh-Hans" && <p className="small-note">{t("The store is available in English and Traditional Chinese. Chinese links open the Traditional Chinese edition.")}</p>}
            <ul>
              {storeLines.map((line) => <li key={line.path}><a href={storeHref(line.path, locale)}>{t(line.name)}</a><span>{t(line.short)}</span></li>)}
            </ul>
            <LinkButton href={storeHref("/", locale)}>{t("Preview the catalogue")}</LinkButton>
          </div>
          <figure>
            <img src="/images/hardware-kit.webp" alt={t("Controller, development boards, wireless modules and a camera module laid out together")} width="1100" height="462" loading="lazy" />
            <figcaption>{t("Product renders shown for illustration. Sizes are approximate.")}</figcaption>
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
