import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../i18n";
import type { emailDraft } from "../../email";
import { LinkButton } from "./Site";

type Draft = ReturnType<typeof emailDraft>;
type CopyItem = "draft" | "body" | "subject" | "address";
type CopyResult = { item: CopyItem; manual: boolean };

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
  const [result, setResult] = useState<CopyResult | null>(null);
  const fallback = useRef<HTMLDivElement>(null);
  const manual = result?.manual ?? false;
  const fieldCopy = result && result.item !== "draft";
  const values = { draft: draft.text, body: draft.body, subject: draft.subject, address: draft.address };
  const labels = {
    draft: "Email address, subject and message",
    body: "Email message",
    subject: "Email subject",
    address: "Email address",
  };
  const confirmations = {
    draft: "Email address, subject and message copied.",
    body: "Message copied. Paste it into the body of your email.",
    subject: "Subject copied.",
    address: "Email address copied.",
  };

  useEffect(() => {
    if (!result) return;
    const field = fallback.current?.querySelector("textarea");
    field?.focus({ preventScroll: true });
    field?.select();
    fallback.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [result]);

  async function copy(item: CopyItem) {
    try {
      await navigator.clipboard.writeText(values[item]);
      setResult({ item, manual: false });
    } catch {
      setResult({ item, manual: true });
    }
  }
  const feedback = (
    <div className="copy-feedback" ref={fallback}>
      <p className="copy-status" role="status">
        {manual ? t("Couldn’t copy automatically. Select and copy the text below.") :
          result ? t(confirmations[result.item]) : ""}
      </p>
      {manual && result && (
        <textarea readOnly rows={result.item === "address" || result.item === "subject" ? 2 : 6}
          aria-label={t(labels[result.item])} value={values[result.item]} />
      )}
    </div>
  );
  return (
    <div className="draft-actions">
      <LinkButton href={draft.href}>{t(action)}</LinkButton>
      <div className="inquiry-copy-actions">
        <span className="static-subject">{t("Subject:")} {draft.subject}</span>
        <button className="copy-button" type="button" onClick={() => copy("draft")}><CopyIcon />{t("Copy full email")}</button>
      </div>
      {!fieldCopy && feedback}
      <details className="draft-preview">
        <summary>{t("Preview email draft")}</summary>
        <p>{t("Replace the text in brackets in your email app. Delete any lines you don’t need.")}</p>
        <div className="draft-field-actions" role="group" aria-label={t("Copy individual email fields")}>
          <button className="copy-button copy-subject" type="button" onClick={() => copy("subject")}><CopyIcon />{t("Copy subject")}</button>
          <button className="copy-button copy-body" type="button" onClick={() => copy("body")}><CopyIcon />{t("Copy message")}</button>
          <button className="copy-button copy-address" type="button" onClick={() => copy("address")}><CopyIcon />{t("Copy email address only")}</button>
        </div>
        {fieldCopy && feedback}
        <div>{t("To:")} {draft.address}</div>
        <strong>{draft.subject}</strong>
        {draft.lines.map(line => (
          <p key={line} className="draft-text">{line.split("\r\n").map(part => <span key={part}>{part}</span>)}</p>
        ))}
      </details>
    </div>
  );
}
