import { site } from "./content";
import { enquiryDrafts } from "./enquiry-drafts";
import { translate, type Locale } from "./i18n";

export function emailDraft(locale: Locale, subject: string, paragraphs: string[], address = site.email) {
  const lines = [
    translate("Hello Fuyera,", locale),
    ...paragraphs.map(line => translate(line, locale)),
    translate("Kind regards,", locale) + "\r\n" + translate("[Your name]", locale),
  ];
  const body = lines.join("\r\n\r\n");
  return {
    address, subject, body, lines,
    text: `${translate("To:", locale)} ${address}\r\n${translate("Subject:", locale)} ${subject}\r\n\r\n${body}`,
    href: `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  };
}

export function projectDraft(locale: Locale, id: string, topic: string) {
  const enquiry = translate("Project enquiry", locale);
  const subject = id ? `${translate(topic, locale)} — ${enquiry}` : enquiry;
  return emailDraft(locale, subject, enquiryDrafts[id] ?? enquiryDrafts[""]);
}
