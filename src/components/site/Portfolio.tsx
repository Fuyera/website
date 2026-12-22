import { useLanguage } from "../../i18n";
import { engineeringCases } from "../../portfolio";
import type { EngineeringCase } from "../../portfolio";
import { Arrow, LinkButton } from "./Site";
import { site } from "../../content";


export function SystemDiagram({
  item,
  compact = false,
}: {
  item: EngineeringCase;
  compact?: boolean;
}) {
  const { t } = useLanguage();
  return (
    <div
      className={`system-diagram diagram-${item.id} ${compact ? "diagram-compact" : ""}`}
    >
      <p className="diagram-label">{t("CAPABILITY MAP ")}<span>{t("Illustrative workflow")}</span>
      </p>
      <div className="system-flow">
        <ul className="signal-list">
          {item.inputs.map((s) => (
            <li key={s}>
              <span aria-hidden="true" />
              {t(s)}
            </li>
          ))}
        </ul>
        <div className="system-core">
          <span className="core-symbol" aria-hidden="true">
            {t(item.id === "canvas" ? "↗" : item.id === "operator" ? "≈" : "⋮")}
          </span>
          <strong>{t(item.core)}</strong>
          <span>{t(item.id === "canvas" ? "Draw · hide · restore" : "Capture · structure · review")}</span>
        </div>
        <ul className="output-list">
          {item.outputs.map((s) => (
            <li key={s}>
              <span aria-hidden="true">↳</span>
              {t(s)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}


export function ProfessionalProducts() {
  const { t, localHref } = useLanguage();
  return (
    <div className="professional-products">
      {engineeringCases.slice(0, 2).map((item) => (
        <article
          className={`professional-product product-${item.id}`}
          key={item.id}
        >
          <div className="professional-copy">
            <p className="eyebrow">{t(item.purpose)}</p>
            <span className="portfolio-status">
              {t("Engineering prototype")}
            </span>
            <h3>{t(item.product)}</h3>
            <p>
              {t(item.description)}
            </p>
            <p className="small-note">{t(item.audience)}</p>
            <p className="small-note">{t(item.evidence)}</p>
            <ul className="product-tags">
              {(item.id === "ambulance"
                ? ["Mission timeline", "Local event store", "Evidence review"]
                : ["Streaming speech", "Structured facts", "Human decisions"]
              ).map((tag) => (
                <li key={tag}>{t(tag)}</li>
              ))}
            </ul>
            <LinkButton href={localHref(item.href)} secondary>{t("Explore the system")}</LinkButton>
            <a className="text-link section-link" href={localHref(`/contact?topic=${item.id === "ambulance" ? "ambulance-ai" : "intelligent-operator"}`)}>{t(item.action)}<Arrow /></a>
          </div>
        </article>
      ))}
    </div>
  );
}

export function DesktopProducts() {
  const { localHref, t } = useLanguage();
  return (
    <div className="desktop-products">
      <article className="desktop-product canvas-product">
        <a
          className="desktop-visual canvas-visual"
          href={localHref("/products/laofu-canvas")}
          aria-label={t("Explore laofu canvas")}
        >
          <img
            src="/images/laofu-canvas-scenes.webp"
            alt={t("laofu canvas illustration showing annotations over videos, slides, PDFs and web pages")}
            width="1586"
            height="992"
            loading="lazy"
          />
        </a>
        <div className="desktop-copy">
          <p className="eyebrow">{t("MACOS · SCREEN ANNOTATION")}</p>
          <h3>{t("laofu canvas")}</h3>
          <span className="portfolio-status">{t("On the Mac App Store")}</span>
          <p>{t(engineeringCases[2].description)}</p>
          <LinkButton href={localHref("/products/laofu-canvas")} secondary>{t("Explore laofu canvas")}</LinkButton>
          <a className="text-link section-link" href={site.macAppStore}>{t("View on the Mac App Store")}<Arrow /></a>
        </div>
      </article>
      <article className="desktop-product anchor-product">
        <a
          className="desktop-visual anchor-visual"
          href={localHref("/products/anchor")}
          aria-label={t("Explore Anchor")}
        >
          <img
            src="/images/anchor-3.jpg"
            alt={t("Anchor app with an active intention")}
            width="443"
            height="960"
            loading="lazy"
          />
          <div>
            <span>{t("INTENTION FIRST")}</span>
            <p>{t("A little clarity.")}<br />{t("Before the next tap.")}</p>
          </div>
        </a>
        <div className="desktop-copy">
          <p className="eyebrow">{t("IPHONE & IPAD · PERSONAL FOCUS")}</p>
          <h3>{t("Anchor")}</h3>
          <span className="portfolio-status">{t("On the App Store")}</span>
          <p>{t("Record what you opened your phone to do. Keep that intention visible and review it afterwards.")}</p>
          <LinkButton href={localHref("/products/anchor")} secondary>{t("Explore Anchor")}</LinkButton>
          <a className="text-link section-link" href={site.appStore}>{t("View on the App Store")}<Arrow /></a>
        </div>
      </article>
    </div>
  );
}

