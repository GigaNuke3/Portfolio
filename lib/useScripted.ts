import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** False in the server render (and so on a page without JS), true once the page runs scripts. */
export function useScripted() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
