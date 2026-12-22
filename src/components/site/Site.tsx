import { useLanguage } from "../../i18n";
import { useEffect, useRef, useState } from "react";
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
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    }
    function onPointer(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);
  return (
    <header ref={header} className={`site-header ${open ? "menu-open" : ""}`}>
      <div className="container header-inner">
        <a className="wordmark" href={localHref("/")} aria-label={t("Fuyera home")}>{t("Fuyera")}<span className="brand-dot" />
        </a>
        <nav
          id="main-navigation"
          className="main-navigation"
          aria-label={t("Main navigation")}
        >
          {[
            ["Solutions", "/solutions"],
            ["AI & custom development", "/services"],
            ["Hardware store", storeHref("/", locale)],
            ["About", "/company"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={localHref(href)}
              aria-current={path.startsWith(href) ? "page" : undefined}
            >
              {t(label)}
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
        <button
          ref={button}
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(!open)}
        >
          {t(open ? "Close" : "Menu")}
          <span aria-hidden="true">{t(open ? "−" : "+")}</span>
        </button>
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
            <a className="wordmark" href={localHref("/")}>{t("Fuyera")}<span className="brand-dot" />
            </a>
            <p>{t("Smart devices")}<br />{t("and AI systems.")}</p>
          </div>
          <div className="footer-group">
            <span>{t("Explore")}</span>
            <a href={localHref("/solutions")}>{t("Solutions")}</a>
            <a href={localHref("/services")}>{t("AI & custom development")}</a>
            <a href={storeHref("/", locale)}>{t("Hardware store")}</a>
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
export function ProjectCTA() {
  const { t, localHref } = useLanguage();
  return (
    <section className="project-cta" id="contact">
      <div className="container">
        <div>
          <h2>{t("What should your equipment do next?")}</h2>
          <p>{t("Tell us about the device, the site or the job that takes too long.")}</p>
        </div>
        <div className="cta-actions">
          <LinkButton href={localHref("/contact")}>{t("Tell us what you need")}</LinkButton>
          <a className="support-link" href={localHref("/support")}>{t("Looking for product support?")}<Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
export function CopyEmail() {
  const { t } = useLanguage();
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setMessage("Email address copied.");
    } catch {
      setMessage("Select the email address above and copy it manually.");
    }
  }
  return (
    <div className="copy-control">
      <button className="copy-button" onClick={copy} type="button">{t("Copy email")}<svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <rect x="8" y="8" width="12" height="12" rx="2" />
          <path d="M15 8V4H4v11h4" />
        </svg>
      </button>
      <p className="copy-status" role="status">
        {t(message)}
      </p>
    </div>
  );
}
