import { useEffect, useRef } from "react";
import { locales, localeNames, localizedHref, useLanguage } from "../../i18n";
import { useBrowserLocation, useInitialLocation } from "../../browser-location";

export function LanguageSwitcher({ path }: { path: string }) {
  const { locale, t } = useLanguage();
  const details = useRef<HTMLDetailsElement>(null);
  const initial = useInitialLocation();
  const location = useBrowserLocation();
  const currentLocation = location || initial || path;
  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (details.current && !details.current.contains(event.target as Node)) {
        details.current.open = false;
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);
  const links = (href: string) => locales.map((language) => (
    <a key={language} href={localizedHref(href, language)} hrefLang={language}
      lang={language} aria-current={language === locale ? "true" : undefined}>
      {localeNames[language]}
    </a>
  ));
  return (
    <details className="language-switcher" ref={details} onKeyDown={(event) => {
      if (event.key === "Escape" && details.current) {
        details.current.open = false;
        details.current.querySelector("summary")?.focus();
      }
    }} onBlur={(event) => {
      // Safari does not focus tapped links: relatedTarget is null, and closing here
      // would remove the link before its click. Outside taps close via pointerdown.
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) {
        event.currentTarget.open = false;
      }
    }}>
      <summary aria-label={t("English, choose language")}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" /><ellipse cx="12" cy="12" rx="4.4" ry="9.5" /><path d="M3 12h18"/>
        </svg>
        {localeNames[locale]}
      </summary>
      <nav aria-label={t("Language")}>
        {/* A fragment never reaches the server. CSS :target selects the right
            links until the browser can supply its full location. */}
        {!location && path === "/contact" ? <>
          <span className="project-languages">{links(currentLocation)}</span>
          <span className="sales-languages">{links(currentLocation + "#hardware-enquiries")}</span>
        </> : links(currentLocation)}
      </nav>
    </details>
  );
}
