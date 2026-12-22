import { renderToString } from "react-dom/server";
import App from "./App";
import { InitialLocation } from "./browser-location";
import { pages, resolvePath } from "./content";
import { localeFromPath, locales, localizedHref, translate } from "./i18n";
export { locales, localizedHref, translate };
export { pages };
export { services, site, softwareApplications } from "./content";
export { enquiryTopics } from "./enquiry-topics";
export { slides } from "./home-slides";
export function render(path: string, selection = "") {
  return renderToString(
    <InitialLocation.Provider value={selection}>
      <App path={resolvePath(path)} locale={localeFromPath(path)} />
    </InitialLocation.Provider>
  );
}
