import type { ComponentType } from "react";

export type SculptureProps = { motion?: boolean; closeup?: boolean; choreography?: boolean };

function UnpreparedSculpture(): never {
  throw new Error("The sculpture module has not finished loading.");
}

export let PreparedSculpture: ComponentType<SculptureProps> = UnpreparedSculpture;
let prepared = false;
let pending: Promise<void> | undefined;
let status: "idle" | "loading" | "ready" | "failed" = "idle";
const listeners = new Set<() => void>();
export const sculptureModuleStatus = () => status;
export function subscribeSculptureModule(notify: () => void) {
  listeners.add(notify);
  return () => { listeners.delete(notify); };
}
function publish(next: typeof status) {
  status = next;
  listeners.forEach((notify) => notify());
}

// Route loaders and lazy page imports stay parallel. Poster entry does not fetch
// the renderer, even after entrance completion; widening loads it on demand.
export function prepareSculpture(poster: boolean): Promise<void> {
  if (poster || prepared) return Promise.resolve();
  if (!pending) {
    publish("loading");
    pending = import("./EngineeringSculptureScene").then((module) => {
      PreparedSculpture = module.default;
      prepared = true;
      publish("ready");
    }, (error: unknown) => { pending = undefined; publish("failed"); throw error; });
  }
  return pending;
}
