"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Subscribes to a CSS media query and returns whether it currently matches.
 *
 * `assumedOnServer` is what the server render *and* the hydration render use,
 * so both passes agree on the markup. If the real viewport disagrees, React
 * re-renders right after hydration — before the browser paints — instead of
 * failing the hydration check. Pass `true` when the queried branch is the one
 * that should win on desktop.
 *
 * @param query - A media query string, e.g. `(min-width: 1280px)`.
 * @param assumedOnServer - Value used for SSR and the hydration render.
 */
export function useMediaQuery(query: string, assumedOnServer = false): boolean {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onStoreChange);
      return () => mql.removeEventListener("change", onStoreChange);
    },
    [query]
  );

  const getSnapshot = useCallback(
    () => window.matchMedia(query).matches,
    [query]
  );

  const getServerSnapshot = useCallback(
    () => assumedOnServer,
    [assumedOnServer]
  );

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
