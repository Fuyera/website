import { createContext, useContext, useSyncExternalStore } from "react";

// The prerendered selection is available even before browser events work.
// Keep this separate from useBrowserLocation: a selected tab isn't interactive yet.
export const InitialLocation = createContext("");
export function useInitialLocation() {
  return useContext(InitialLocation);
}

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener("hashchange", onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener("hashchange", onChange);
  };
}

// The empty server snapshot also matches the first hydration render.
export function useBrowserLocation() {
  return useSyncExternalStore(
    subscribe,
    () => window.location.pathname + window.location.search + window.location.hash,
    () => "",
  );
}
