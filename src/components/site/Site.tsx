import { useLanguage } from "../../i18n";
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { site, storeHref } from "../../content";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  const { t } = useLanguage();
  return (
    <span className="arrow" aria-hidden="true">
      {t(diagonal ? "↗" : "→")}
    </span>
  );
}
export function LinkButton({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  const { localHref } = useLanguage();
  return (
    <a className={secondary ? "text-link" : "button"} href={localHref(href)}>
      {children}
      <Arrow />
    </a>
  );
}
export function Header({ path }: { path: string }) {
  const { locale, localHref, t } = useLanguage();
  const menu = useRef<HTMLDetailsElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape" && menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector("summary")?.focus();
      }
    }
    function onPointer(event: PointerEvent) {
      const target = event.target;
      if (menu.current?.open && target instanceof Element &&
        (!header.current?.contains(target) || target.closest(".language-switcher"))) {
        menu.current.open = false;
      }
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, []);
  return (
    <header
      ref={header}
      className="site-header"
      onBlur={(event) => {
        if (menu.current?.open && event.relatedTarget && (!event.currentTarget.contains(event.relatedTarget) || event.relatedTarget.closest(".language-switcher"))) menu.current.open = false;
      }}
    >
      <div className="container header-inner">
        <a className="wordmark" href={localHref("/")} aria-label={t("Fuyera home")}><img src="/images/fuyera-reverse.svg" width="123" height="34" alt="Fuyera" />
        </a>
        <details className="mobile-menu" ref={menu} suppressHydrationWarning>
          <summary className="menu-toggle" aria-controls="main-navigation">
            <span className="menu-label">{t("Menu")}</span>
            <span className="close-label">{t("Close")}</span>
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.5">
              <path className="menu-label" d="M0 4h16M0 12h16" />
              <path className="close-label" d="M2 2l12 12M14 2L2 14" />
            </svg>
          </summary>
        </details>
        <nav
          id="main-navigation"
          className="main-navigation"
          aria-label={t("Main navigation")}
        >
          {[
            ["Solutions", "/solutions"],
            ["Custom engineering", "/services"],
            ["Hardware catalogue · Preview", storeHref("/", locale)],
            ["About", "/company"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={localHref(href)}
              aria-current={path.startsWith(href) ? "page" : undefined}
            >
              {t(label)}{href.startsWith("http") && <Arrow diagonal />}
            </a>
          ))}
          <a
            href={localHref("/contact")}
            className="nav-contact"
            aria-current={path === "/contact" ? "page" : undefined}
          >{t("Contact")}<Arrow diagonal />
          </a>
        </nav>
        <LanguageSwitcher path={path} />
      </div>
    </header>
  );
}
export function Footer() {
  const { locale, localHref, t } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <a className="wordmark" href={localHref("/")}><img src="/images/fuyera-reverse.svg" width="123" height="34" alt="Fuyera" />
            </a>
            <p>{t("Smart devices")}<br />{t("and AI systems.")}</p>
          </div>
          <div className="footer-group">
            <span>{t("Explore")}</span>
            <a href={localHref("/solutions")}>{t("Solutions")}</a>
            <a href={localHref("/solutions/connected-equipment")}>{t("Connected equipment")}</a>
            <a href={localHref("/services")}>{t("Custom engineering")}</a>
            <a href={storeHref("/", locale)}>{t("Hardware catalogue · Preview")}</a>
            <a href={localHref("/products")}>{t("Our software")}</a>
            <a href={localHref("/company")}>{t("About")}</a>
          </div>
          <div className="footer-group">
            <span>{t("Learn & connect")}</span>
            <a href={localHref("/technology")}>{t("Engineering capabilities")}</a>
            <a href={localHref("/support")}>{t("Product support")}</a>
            <a href={localHref("/contact")}>{t("Contact")}</a>
          </div>
          <div className="footer-contact">
            <span>{t("Start a conversation")}</span>
            <a href={localHref(`mailto:${site.email}`)}>
              {t(site.email)}
              <Arrow diagonal />
            </a>
            <a className="footer-whatsapp" href={site.whatsappHref}>
              {t("WhatsApp")} {site.whatsapp}
              <Arrow diagonal />
            </a>
            <div className="footer-social" role="group" aria-label={t("Social media")}>
              {site.social.map(({ name, href }) => <a key={name} href={href} rel="me noopener">{t(name)}</a>)}
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>{t("© 2026 Fuyera Intelligence Limited")}</p>
          <div>
            <a href={localHref("/legal/privacy")}>{t("Privacy")}</a>
            <a href={localHref("/legal/terms")}>{t("Terms")}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  const { t } = useLanguage();
  return (
    <section className="page-intro">
      <div className="container">
        <p className="eyebrow">{t(eyebrow)}</p>
        <h1>{t(title)}</h1>
        {children && <div className="lead intro-copy">{children}</div>}
      </div>
    </section>
  );
}
export function ProjectCTA({ topic }: { topic?: string } = {}) {
  const { t, localHref } = useLanguage();
  return (
    <section className="project-cta" id="contact">
      <div className="container">
        <div>
          <h2>{t("What should your equipment do next?")}</h2>
          <p>{t("Tell us about the device, the site or the job that takes too long.")}</p>
        </div>
        <div className="cta-actions">
          <LinkButton href={localHref(topic ? `/contact?topic=${encodeURIComponent(topic)}` : "/contact")}>{t("Tell us what you need")}</LinkButton>
          <a className="support-link" href={localHref("/support")}>{t("Looking for product support?")}<Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
