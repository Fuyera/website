import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../i18n";
import type { emailDraft } from "../../email";
import { LinkButton } from "./Site";

type Draft = ReturnType<typeof emailDraft>;
type CopyResult = "draft" | "address" | "manual-draft" | "manual-address" | "";

function CopyIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M15 8V4H4v11h4" />
    </svg>
  );
}

export function DraftActions({ draft, action }: { draft: Draft; action: string }) {
  const { t } = useLanguage();
  const [result, setResult] = useState<CopyResult>("");
  const fallback = useRef<HTMLDivElement>(null);
  const manual = result === "manual-draft" || result === "manual-address";

  useEffect(() => {
    if (!manual && result !== "address") return;
    const field = fallback.current?.querySelector("textarea");
    field?.focus({ preventScroll: true });
    field?.select();
    fallback.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [manual, result]);

  async function copy(item: "address" | "draft") {
    try {
      await navigator.clipboard.writeText(item === "address" ? draft.address : draft.text);
      setResult(item);
    } catch {
      setResult(item === "address" ? "manual-address" : "manual-draft");
    }
  }
  return (
    <div className="draft-actions">
      <LinkButton href={draft.href}>{t(action)}</LinkButton>
      <div className="inquiry-copy-actions">
        <span className="static-subject">{t("Subject:")} {draft.subject}</span>
        <button className="copy-button" type="button" onClick={() => copy("draft")}><CopyIcon />{t("Copy full email")}</button>
      </div>
      <div className="copy-feedback" ref={fallback}>
        <p className="copy-status" role="status">
          {manual ? t("Couldn’t copy automatically. Select and copy the text below.") :
            result === "draft" ? t("Email address, subject and message copied.") :
            result === "address" ? t("Email address copied.") : ""}
        </p>
        {manual && (
          <textarea readOnly rows={result === "manual-address" ? 1 : 6}
            aria-label={t(result === "manual-address" ? "Email address" : "Email address, subject and message")}
            value={result === "manual-address" ? draft.address : draft.text} />
        )}
      </div>
      <details className="draft-preview">
        <summary>{t("Preview email draft")}</summary>
        <p>{t("Replace the text in brackets in your email app. Delete any lines you don’t need.")}</p>
        <div>{t("To:")} {draft.address}</div>
        <button className="copy-button" type="button" onClick={() => copy("address")}><CopyIcon />{t("Copy email address only")}</button>
        <strong>{draft.subject}</strong>
        {draft.lines.map(line => (
          <p key={line} className="draft-text">{line.split("\r\n").map(part => <span key={part}>{part}</span>)}</p>
        ))}
      </details>
    </div>
  );
}
