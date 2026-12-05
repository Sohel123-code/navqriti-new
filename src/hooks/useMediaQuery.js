import { useSyncExternalStore } from "react";

// Share one MediaQueryList and change listener for each query across the page.
// Stable subscriptions avoid detach/reattach work on every carousel render.
const stores = new Map();
const serverSnapshot = () => false;
const serverStore = { subscribe: () => () => {}, getSnapshot: serverSnapshot };
function getStore(query) {
  if (typeof window === "undefined") return serverStore;
  if (!stores.has(query)) {
    const media = window.matchMedia(query);
    const subscribers = new Set();
    const changed = () => subscribers.forEach(callback => callback());
    stores.set(query, {
      getSnapshot: () => media.matches,
      subscribe(callback) {
        if (!subscribers.size) media.addEventListener("change", changed);
        subscribers.add(callback);
        return () => {
          subscribers.delete(callback);
          if (!subscribers.size) media.removeEventListener("change", changed);
        };
      },
    });
  }
  return stores.get(query);
}

export default function useMediaQuery(query) {
  const store = getStore(query);
  return useSyncExternalStore(store.subscribe, store.getSnapshot, serverSnapshot);
}
