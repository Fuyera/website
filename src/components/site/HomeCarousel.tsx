import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { useLanguage } from "../../i18n";
import { storeHref } from "../../content";
import { ConsolePanel, ControllerScreen } from "./System";
import { LinkButton } from "./Site";

const INTERVAL = 7000;

/** Four full-width slides in a native scroll-snap track, so swiping works and nothing is hidden without scripts. */
export function HomeCarousel() {
  const { locale, t } = useLanguage();
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const start = window.setTimeout(() => setPlaying(!motion.matches), 0);
    const stop = () => { if (motion.matches) setPlaying(false); };
    motion.addEventListener("change", stop);
    return () => { window.clearTimeout(start); motion.removeEventListener("change", stop); };
  }, []);

  function show(index: number) {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: index * el.clientWidth, behavior: reduce ? "instant" : "smooth" });
  }

  useEffect(() => {
    if (!playing || held) return;
    const timer = window.setTimeout(() => { if (!document.hidden) show((active + 1) % slides.length); }, INTERVAL);
    return () => window.clearTimeout(timer);
  }, [playing, held, active]);

  // Keep the current slide aligned when the window changes size.
  const current = useRef(0);
  useEffect(() => { current.current = active; }, [active]);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let width = el.clientWidth;
    const observer = new ResizeObserver(() => {
      if (el.clientWidth === width) return;
      width = el.clientWidth;
      el.scrollTo({ left: current.current * width, behavior: "instant" });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const visuals: Record<string, ReactNode> = {
    system: <div className="device-scene"><ConsolePanel /><ControllerScreen /></div>,
    ai: <AiExample />,
    custom: <img className="slide-photo" src="/images/controller-angle.webp" alt="" width="1600" height="960" loading="lazy" />,
    hardware: <img className="slide-kit" src="/images/hardware-kit.webp" alt="" width="1100" height="462" loading="lazy" />,
  };

  return (
    <section className="home-carousel" aria-roledescription={t("carousel")} aria-label={t("What Fuyera does")}
      onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setHeld(false); }}>
      <div className="slides" ref={track} onPointerDown={() => setPlaying(false)} onWheel={(event) => { if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) setPlaying(false); }}
        onScroll={(event) => setActive(Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth))}>
        {slides.map((slide, i) => {
          const Heading = i === 0 ? "h1" : "h2";
          return (
            <div className={`slide slide-${slide.id}`} key={slide.id} role="group" aria-roledescription={t("slide")} aria-label={t(slide.tab)}>
              <div className="container slide-inner">
                <div className="slide-copy">
                  <Heading>{i === 0 ? <><span>{t("We build smart devices")}</span>{locale === "en" ? " " : ""}<span>{t("and AI systems.")}</span></> : t(slide.title)}</Heading>
                  <p>{t(slide.body)}</p>
                  <LinkButton href={slide.href === "store" ? storeHref("/", locale) : slide.href}>{t(slide.action)}</LinkButton>
                  <small>{t(slide.note)}</small>
                </div>
                <div className="slide-visual" aria-hidden="true">{visuals[slide.id]}</div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="container slide-controls">
        {slides.map((slide, i) => (
          <button key={slide.id} type="button" aria-current={active === i ? "true" : undefined} onClick={() => { setPlaying(false); show(i); }}>{t(slide.tab)}</button>
        ))}
        <button className="slide-pause" type="button" aria-label={t(playing ? "Pause slides" : "Play slides")} onClick={() => setPlaying(!playing)}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">{playing ? <path d="M3 2h4v12H3zM9 2h4v12H9z" /> : <path d="M4 2l10 6-10 6z" />}</svg>
        </button>
      </div>
    </section>
  );
}

const slides = [
  { id: "system", tab: "One system", title: "We build smart devices and AI systems.", body: "The device, its web console and the mobile app are built together, so everyone sees the same status.", action: "See our solutions", href: "/solutions", note: "Illustrative interface with fictional data. The controller is a product render." },
  { id: "ai", tab: "AI workflows", title: "Let AI read the records. You decide.", body: "Alarms, recordings and documents become a short list of things to check, with the source beside each one.", action: "See AI & custom development", href: "/services", note: "An example of a custom workflow, with fictional data." },
  { id: "custom", tab: "Custom devices", title: "Your machine, with a screen and a connection.", body: "We design the control board, touchscreen, enclosure and firmware around the equipment you already make.", action: "Discuss your equipment", href: "/contact?topic=connected-equipment", note: "Product render, not a photo." },
  { id: "hardware", tab: "Hardware", title: "Need only the hardware? Start here.", body: "Modules, development boards, computers and complete parts lists, in small quantities or for a full build.", action: "Go to the hardware store", href: "store", note: "Product renders, not photos. Sizes are approximate." },
];

function AiExample() {
  const { t } = useLanguage();
  return (
    <div className="ai-scene">
      <div className="ai-records">
        <strong>{t("This week’s records")}</strong>
        {[["Mon 08:20", "Vehicle 05: fluid low"], ["Wed 08:05", "Vehicle 05: fluid low"], ["Thu 17:40", "Voice note: “Filled it again today.”"], ["Fri 08:11", "Vehicle 05: fluid low"]].map(([time, text]) => <p key={time}><span>{t(time)}</span>{t(text)}</p>)}
      </div>
      <div className="ai-draft">
        <span>{t("AI draft")}</span>
        <strong>{t("Vehicle 05 is using fluid faster than usual.")}</strong>
        <ol><li>{t("Check the tank and tubing for a leak.")}</li><li>{t("Compare the fill level before and after one run.")}</li></ol>
        <p>{t("Based on 3 alarms and 1 voice note")}</p>
        <div><b>{t("Confirm and assign")}</b><em>{t("Edit")}</em></div>
      </div>
    </div>
  );
}
