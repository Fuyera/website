import { useLanguage } from "../../i18n";
import { aiWork } from "../../solutions";

const rows = [
  ["Vehicle 03", "Disinfecting", "6 min 33 s left", "run"],
  ["Vehicle 04", "Holding", "15 min left", "run"],
  ["Vehicle 05", "Standby", "Fluid low", "warn"],
  ["Vehicle 06", "Complete", "Today 14:11", "ok"],
];

export function ConsolePanel() {
  const { t } = useLanguage();
  return (
    <div className="scene-console">
      <div className="scene-menu">
        <strong>{t("Devices")}</strong>
        {["Overview", "Vehicles", "Run history", "Alarms", "Accounts"].map((label) => <span key={label}>{t(label)}</span>)}
      </div>
      <div className="scene-main">
        <div className="scene-heading">
          <strong>{t("Vehicles today")}</strong>
          <span>{t("Showing 4 of 8 devices")}</span>
        </div>
        <div className="scene-counts">
          {[["8", "devices"], ["7", "online"], ["1", "alarm"]].map(([n, label]) => <div key={label}><b>{n}</b><span>{t(label)}</span></div>)}
        </div>
        <div className="scene-rows">
          <div className="scene-row scene-row-head">{["Vehicle", "Status", "Details"].map((label) => <span key={label}>{t(label)}</span>)}</div>
          {rows.map(([vehicle, status, detail, tone]) => (
            <div className="scene-row" key={vehicle}><span>{t(vehicle)}</span><span className={`tone-${tone}`}>{t(status)}</span><span>{t(detail)}</span></div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ControllerScreen() {
  const { t } = useLanguage();
  return (
    <div className="scene-controller">
      <img src="/images/controller.webp" alt="" width="900" height="456" />
      <div className="scene-screen"><span>{t("Vehicle 03")}</span><span>{t("Disinfecting")}</span><b>06:33</b><em>{t("Do not enter")}</em></div>
    </div>
  );
}

/** One fictional device shown in the console, on its own screen and on a phone. */
export function SystemScene() {
  const { t } = useLanguage();
  return (
    <figure className="system-scene">
      <div className="scene-stage" aria-hidden="true">
        <div className="container scene-inner">
          <ConsolePanel />
          <ControllerScreen />
          <div className="scene-phone">
            <strong>{t("Vehicle 03")}</strong><b>{t("Disinfecting")}</b><span>{t("6 min 33 s left")}</span>
            <div><strong>{t("This run")}</strong><span>{t("Standard mode")}</span><span>{t("Started 14:42")}</span></div>
            <em>{t("Stop")}</em>
          </div>
        </div>
      </div>
      <figcaption className="container">{t("The console, controller and phone show the same cycle for Vehicle 03. The screens use fictional data. The controller is a product render.")}</figcaption>
    </figure>
  );
}

export function AiWork() {
  const { t } = useLanguage();
  return (
    <table className="ai-work">
      <thead><tr><th scope="col">{t("The job")}</th><th scope="col">{t("Current challenge")}</th><th scope="col">{t("Example deliverable")}</th></tr></thead>
      <tbody>
        {aiWork.map(([job, before, after]) => <tr key={job}><th scope="row">{t(job)}</th><td>{t(before)}</td><td>{t(after)}</td></tr>)}
      </tbody>
    </table>
  );
}
