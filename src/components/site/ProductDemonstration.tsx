import { useId, useState } from "react";
import { useBrowserLocation } from "../../browser-location";
import { useLanguage } from "../../i18n";

const missionEvents = [
  { time: "09:00", title: "Mission created", source: "Task entry", detail: "Training mission recorded with its source reference." },
  { time: "09:04", title: "Departure recorded", source: "Operator entry", detail: "A departure event is added to the same mission timeline." },
  { time: "09:06", title: "Departure corrected", source: "Review record", detail: "The operator corrects departure to 09:03. The original 09:04 record remains available." },
] as const;

export function ProductDemonstration({ kind }: { kind: "ambulance" | "operator" | "canvas" }) {
  const { t } = useLanguage();
  const interactive = Boolean(useBrowserLocation());
  // Keep the recorded and corrected values readable without JavaScript.
  const [selected, setSelected] = useState(kind === "ambulance" ? missionEvents.length - 1 : 0);
  const entranceConfirmed = !interactive || selected === 1;
  const panelId = useId();
  return (
    <div className={`product-demo demo-${kind}`}>
      <div className="demo-topline">
        <span className="demo-indicator" aria-hidden="true" />
        <strong>{t(kind === "ambulance" ? "Mission review" : kind === "operator" ? "Call workspace" : "Screen annotation")}</strong>
        <span>{t("Illustrative example")}</span>
      </div>
      {kind === "ambulance" ? (
        <>
          <div className="demo-heading"><span>{t("Training mission")}</span><strong>{t("One event. Its source. Every correction.")}</strong></div>
          <ol className="demo-timeline" aria-label={t(interactive ? "Select a mission event" : "Mission review")}>
            {missionEvents.map((event, index) => (
              <li key={event.time}>
                {interactive ? <button type="button" aria-pressed={index === selected} aria-controls={panelId} onClick={() => setSelected(index)}>
                  <time>{event.time}</time><span>{t(event.title)}</span><span aria-hidden="true">↗</span>
                </button> : <div><time>{event.time}</time><span>{t(event.title)}</span></div>}
              </li>
            ))}
          </ol>
          <div className="demo-result" id={panelId} aria-live="polite" aria-atomic="true">
            <span>{t("Source")}: {t(missionEvents[selected].source)}</span>
            <p>{t(missionEvents[selected].detail)}</p>
          </div>
          <p className="demo-note">{t("These events are fictional. This example shows the review process without using a live vehicle feed or the product interface.")}</p>
        </>
      ) : kind === "operator" ? (
        <>
          <div className="demo-transcript"><span>{t("Sample transcript")}</span><blockquote>{t("“We are at Training Site A, on the ground floor.”")}</blockquote></div>
          <dl className="demo-fields">
            <div><dt>{t("Location")}</dt><dd>{t("Training Site A")}</dd></div>
            <div><dt>{t("Floor")}</dt><dd>{t("Ground floor")}</dd></div>
            <div><dt>{t("Entrance")}</dt><dd className={entranceConfirmed ? "field-confirmed" : "field-missing"}>{t(entranceConfirmed ? "East entrance · added by the operator" : "Not stated · confirm with caller")}</dd></div>
          </dl>
          {interactive && <div className="demo-actions" role="group" aria-label={t("Explore operator review")}>
            <button type="button" aria-pressed={selected === 0} aria-controls={panelId} onClick={() => setSelected(0)}>{t("Extracted information")}</button>
            <button type="button" aria-pressed={selected === 1} aria-controls={panelId} onClick={() => setSelected(1)}>{t("Operator review")}</button>
          </div>}
          <p className="demo-result" id={panelId} aria-live="polite">{t(!interactive ? "After checking with the caller, the operator adds the east entrance to the record. The original transcript stays unchanged." : selected ? "The operator adds the entrance after checking with the caller. The original transcript stays unchanged." : "In this example, the caller gives the floor but leaves out the entrance. The operator needs to confirm which entrance to use.")}</p>
          <p className="demo-note">{t("This scripted example uses a sample transcript. It does not access your microphone, transcribe live audio or make clinical decisions.")}</p>
        </>
      ) : (
        <>
          <div className="demo-canvas" id={panelId}>
            <p>{t("Content underneath")}</p>
            <strong>{t("An idea worth explaining.")}</strong>
            <div className="demo-document-lines" aria-hidden="true"><i /><i /><i /></div>
            {selected !== 1 && <svg viewBox="0 0 440 210" aria-hidden="true" className="demo-ink"><path d="M27 91 Q180 40 382 81 Q418 146 54 138 Q12 131 27 91 M60 174 Q190 150 311 174 M320 164 L351 179 L322 189" /></svg>}
            <span className="demo-canvas-state" aria-live="polite">{t(selected === 1 ? "Ink hidden · use the app underneath" : selected === 2 ? "Example strokes restored" : "Your strokes · a separate layer")}</span>
          </div>
          {interactive && <div className="demo-actions" role="group" aria-label={t("Explore the annotation layer")}>
            {["Show ink", "Hide ink", "Restore example"].map((label, index) => <button key={label} type="button" aria-pressed={selected === index} aria-controls={panelId} onClick={() => setSelected(index)}>{t(label)}</button>)}
          </div>}
          <p className="demo-note">{t("This example illustrates screen annotation. Canvas draws over other apps without reading or analysing their content.")}</p>
        </>
      )}
    </div>
  );
}
