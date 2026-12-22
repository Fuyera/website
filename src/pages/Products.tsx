import { useLanguage } from "../i18n";
import {
  DesktopProducts,
} from "../components/site/Portfolio";
import { site } from "../content";
import {
  Arrow,
  LinkButton,
  PageIntro,
} from "../components/site/Site";

export function Products() {
  const { t, localHref } = useLanguage();
  return (
    <>
      <PageIntro eyebrow="OUR SOFTWARE" title="Apps we make and publish.">
        <p>{t("Two independent apps for personal use. Each has its own platform, price and support information.")}</p>
      </PageIntro>
      <section className="section section-after-intro">
        <div className="container">
          <DesktopProducts />
          <p className="closing-note">{t("Looking for a system for your team or equipment?")} <a href={localHref("/solutions")}>{t("See our solutions")}</a></p>
        </div>
      </section>
      <section className="project-cta">
        <div className="container">
          <div>
            <h2>{t("Need help with an app?")}</h2>
            <p>{t("Find product information and support for Anchor and laofu canvas.")}</p>
          </div>
          <div className="cta-actions">
            <LinkButton href="/support#anchor">{t("Anchor support")}</LinkButton>
            <a className="support-link" href={localHref("/support#laofu-canvas")}>{t("laofu canvas support")}<Arrow /></a>
          </div>
        </div>
      </section>
    </>
  );
}
export function Anchor() {
  const { localHref, t } = useLanguage();
  return (
    <>
      <section className="anchor-intro">
        <div className="container">
          <a className="breadcrumb" href={localHref("/products")}>{t("← Our software")}</a>
          <div className="anchor-grid">
            <div>
              <p className="eyebrow">{t("FUYERA ANCHOR")}{t(" ")}
                <span className="status-label">{t("On the App Store")}</span>
              </p>
              <h1>{t("Make each phone")}<br />{t("session intentional.")}</h1>
              <p className="lead">{t("Start with a purpose. Keep it in view. Return to what you meant to do.")}</p>
              <p>{t("Anchor helps you record your intention before using your phone, with reminders and a record you can return to.")}</p>
              <LinkButton href={localHref(site.appStore)}>{t("View on the App Store")}</LinkButton>
              <p className="small-note">{t("iPhone & iPad · iOS / iPadOS 17 or later")}<br />{t("This link opens the UK App Store. Check pricing and availability for your country or region before purchasing.")}</p>
            </div>
            <div className="anchor-hero-image">
              <img
                src="/images/anchor-3.jpg"
                alt={t("Anchor home screen with an active intention, elapsed time and a Record Intent button")}
                width="443"
                height="960"
                fetchPriority="high"
              />
              <span>{t("Actual App Store screenshot")}</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t("A SMALL MOMENT OF CLARITY")}</p>
              <h2>{t("Remember what")}<br />{t("you came to do.")}</h2>
            </div>
            <p>{t("Before you pick up your phone, take a moment to decide what you want to do.")}</p>
          </div>
          <div className="scenario-grid">
            <article>
              <span className="step-number">{t("01 / BEFORE")}</span>
              <h3>{t("Give your session a purpose.")}</h3>
              <p>{t("Type or dictate what you plan to do. Use tags to keep your intentions organised.")}</p>
              <img
                src="/images/anchor-2.jpg"
                alt={t("Anchor intent recording screen")}
                width="443"
                height="960"
                loading="lazy"
              />
            </article>
            <article>
              <span className="step-number">{t("02 / DURING")}</span>
              <h3>{t("Keep that purpose visible.")}</h3>
              <p>{t("See your active intention and receive reminders. Dynamic Island display is available on supported devices.")}</p>
              <img
                src="/images/anchor-1.jpg"
                alt={t("Anchor gentle reminder with Done and I need a bit more time actions")}
                width="443"
                height="960"
                loading="lazy"
              />
            </article>
            <article>
              <span className="step-number">{t("03 / AFTER")}</span>
              <h3>{t("Return to your intentions.")}</h3>
              <p>{t("Review your recorded intentions in history, and use widgets or Shortcuts to make the next entry easier.")}</p>
              <div className="quiet-quote">
                <span aria-hidden="true">↳</span>
                <p>{t("A little clarity.")}<br />{t("Before the next tap.")}</p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="section feature-section">
        <div className="container two-column">
          <div>
            <p className="eyebrow">{t("PRODUCT DETAILS")}</p>
            <h2>{t("A focused set")}<br />{t("of tools.")}</h2>
          </div>
          <div>
            <dl className="feature-list">
              <div>
                <dt>{t("Capture")}</dt>
                <dd>{t("Record an intention by typing or dictating.")}</dd>
              </div>
              <div>
                <dt>{t("Stay aware")}</dt>
                <dd>{t("Active intentions, reminders and Dynamic Island on supported devices.")}</dd>
              </div>
              <div>
                <dt>{t("Organise")}</dt>
                <dd>{t("Tags and intention history.")}</dd>
              </div>
              <div>
                <dt>{t("Quick access")}</dt>
                <dd>{t("Home-screen widgets and Shortcuts.")}</dd>
              </div>
            </dl>
            <p className="small-note">{t("Features and purchase options can vary by version. Check the current App Store listing for details.")}</p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container product-resources">
          <div>
            <p className="eyebrow">{t("DATA & SUPPORT")}</p>
            <h2>{t("Know your product.")}</h2>
            <p>{t("Review the product’s privacy information and the developer’s App Store privacy disclosure before use. These describe Anchor separately from this company website.")}</p>
            <div className="resource-links">
              <a href={localHref(site.anchorPrivacy)}>{t("Anchor privacy information")}<Arrow diagonal />
              </a>
              <a href={localHref(site.appStore)}>{t("App Store details & privacy disclosure")}<Arrow diagonal />
              </a>
              <a href={localHref("/support#anchor")}>{t("Help with Anchor")}<Arrow />
              </a>
            </div>
          </div>
          <aside>
            <h3>{t("Ready to try Anchor?")}</h3>
            <p>{t("See the current version, compatibility and purchase options on the App Store.")}</p>
            <LinkButton href={localHref(site.appStore)}>{t("View on the App Store")}</LinkButton>
          </aside>
        </div>
      </section>
    </>
  );
}
