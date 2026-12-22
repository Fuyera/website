import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLanguage } from "../../i18n";
import { site, storeHref } from "../../content";
import { useBrowserLocation } from "../../browser-location";
import { ConsolePanel } from "./System";
import { LinkButton } from "./Site";

const slides = [
  { id: "controller", label: "Controllers", note: "Touchscreen controller · Product render", action: "Connect existing equipment", path: "/solutions/connected-equipment", ask: "Discuss your equipment", enquiry: "/contact?topic=connected-equipment" },
  { id: "monitoring", label: "Disinfection", note: "Sample data · Current console available in Chinese only", action: "How cycle tracking works", path: "/solutions/vehicle-disinfection", ask: "Discuss cycle tracking", enquiry: "/contact?topic=vehicle-disinfection" },
  { id: "review", label: "Alarm review", note: "Example workflow · Fictional records", action: "See how alarms are reviewed", path: "/services#alarm-review", ask: "Discuss alarm review", enquiry: "/contact?topic=alarm-review" },
  { id: "hardware", label: "Hardware", note: "Product renders · Catalogue preview only", action: "Browse the catalogue", path: "store", ask: "Ask about hardware", enquiry: "/contact#hardware-enquiries" },
] as const;

function AlarmReview() {
  const { t } = useLanguage();
  return (
    <div className="alarm-review">
      <div className="alarm-input">
        <strong>{t("Vehicle 05")}</strong>
        {[
          ["Mon 08:20", "Fluid low"],
          ["Wed 08:05", "Fluid low"],
          ["Thu 17:40", "Voice note: “Filled it again today.”"],
          ["Fri 08:11", "Fluid low"],
        ].map(([time, text]) => <p key={time}><span>{t(time)}</span>{t(text)}</p>)}
      </div>
      <div className="alarm-output">
        <strong>{t("AI draft")}</strong>
        <p>{t("Vehicle 05 triggered three low-fluid alerts this week.")}</p>
        <span>{t("Check the refill log and recent runs before deciding whether consumption has changed.")}</span>
      </div>
    </div>
  );
}

/** Keep the proposition and enquiry visible while the customer explores the examples. */
export function HomeCarousel() {
  const { locale, localHref, t } = useLanguage();
  const track = useRef<HTMLDivElement>(null);
  const currentLocation = useBrowserLocation();
  const example = currentLocation ? new URL(currentLocation, site.origin).searchParams.get("example") : null;
  const active = Math.max(0, slides.findIndex((item) => item.id === example));
  const ready = Boolean(currentLocation);
  const visibleIndex = useRef(-1);
  const trackWidth = useRef(0);
  const [playing, setPlaying] = useState(false);
  const slide = slides[active];
  function details(item: typeof slide) {
    return item.path === "store" ? storeHref("/", locale) : localHref(item.path);
  }

  function show(index: number, instant = false) {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: index * el.clientWidth, behavior: instant || reduce ? "instant" : "smooth" });
  }

  // Keep language links and browser history aligned with the visible example.
  // Replace the current entry so browsing slides does not fill the back stack.
  function remember(index: number) {
    visibleIndex.current = index;
    const url = new URL(window.location.href);
    if (index === 0) url.searchParams.delete("example");
    else url.searchParams.set("example", slides[index].id);
    if (url.href === window.location.href) return;
    window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }

  useLayoutEffect(() => {
    // A restored URL may select a different example. A scroll-originated change
    // is already in motion, so leave its native animation uninterrupted.
    if (!ready || visibleIndex.current === active) return;
    visibleIndex.current = active;
    show(active, true);
  }, [active, ready]);

  useEffect(() => {
    if (!playing) return;
    const tick = window.setInterval(() => {
      if (!document.hidden) show((active + 1) % slides.length, active === slides.length - 1);
    }, 7000);
    return () => window.clearInterval(tick);
  }, [playing, active]);

  useLayoutEffect(() => {
    const el = track.current;
    if (!el || !ready) return;
    trackWidth.current = el.clientWidth;
    const observer = new ResizeObserver(() => {
      if (trackWidth.current === el.clientWidth) return;
      trackWidth.current = el.clientWidth;
      show(visibleIndex.current, true);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ready]);

  return (
    <section className="home-carousel" aria-label={t("What Fuyera does")} aria-roledescription={t("carousel")}>
      <div className="container showcase">
        <div className="showcase-copy">
          <h1>{t("Controllers, cloud software and AI for connected equipment.")}</h1>
          <p>{t("We work with equipment manufacturers and system integrators on projects ranging from a single firmware change to a complete remote monitoring system.")}</p>
          <div className="home-actions" onFocus={() => setPlaying(false)}>
            <LinkButton href={slide.enquiry}>{t(slide.ask)}</LinkButton>
            <LinkButton href={details(slide)} secondary>{t(slide.action)}</LinkButton>
          </div>
        </div>
        <div className="slides" data-ready={ready || undefined} ref={track} id="equipment-examples" onPointerDown={() => setPlaying(false)}
          onWheel={(event) => { if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) setPlaying(false); }}
          onScroll={({ currentTarget: el }) => {
            // Let the resize observer align the old selection before reading
            // a scroll position measured against the new width.
            if (ready && el.clientWidth && el.clientWidth === trackWidth.current) {
              remember(Math.min(slides.length - 1, Math.max(0, Math.round(el.scrollLeft / el.clientWidth))));
            }
          }}>
          {slides.map((item, i) => (
            <figure className={`slide slide-${item.id}`} key={item.id} aria-hidden={active !== i} aria-label={t(item.label)}>
              <div className="slide-visual">
                {item.id === "controller" && <img src="/images/controller-angle.webp" alt={t("Touchscreen controller showing a pump and tank level")} width="1600" height="960" fetchPriority="high" />}
                {item.id === "monitoring" && <ConsolePanel />}
                {item.id === "review" && <AlarmReview />}
                {item.id === "hardware" && <img src="/images/hardware-kit.webp" alt={t("Controller, development boards, wireless modules and a camera module laid out together")} width="1100" height="462" loading="lazy" />}
              </div>
              <figcaption>
                {t(item.note)}
                <a href={details(item)} tabIndex={active === i ? 0 : -1}>{t(item.action)} <span aria-hidden="true">→</span></a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="container slide-controls">
        {slides.map((item, index) => ready ? (
          <button key={item.id} type="button" aria-controls="equipment-examples" aria-pressed={index === active} onClick={() => {
            setPlaying(false);
            // A direct choice must never expose the enquiry for an intermediate slide.
            show(index, true);
            remember(index);
          }}>
            {t(item.label)}
          </button>
        ) : (
          <a key={item.id} href={details(item)}>{t(item.label)}</a>
        ))}
        {ready && <button className="slide-pause" type="button" aria-label={t(playing ? "Pause slides" : "Play slides")} onClick={() => setPlaying(!playing)}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">{playing ? <path d="M3 2h4v12H3zM9 2h4v12H9z" /> : <path d="M4 2l10 6-10 6z" />}</svg>
        </button>}
      </div>
    </section>
  );
}
