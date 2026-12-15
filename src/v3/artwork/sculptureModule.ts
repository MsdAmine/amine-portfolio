import type { ComponentType } from "react";

export type SculptureProps = { motion?: boolean; closeup?: boolean; choreography?: boolean };

function UnpreparedSculpture(): never {
  throw new Error("The sculpture module has not finished loading.");
}

export let PreparedSculpture: ComponentType<SculptureProps> = UnpreparedSculpture;
let prepared = false;
let pending: Promise<void> | undefined;

// Static route loaders run alongside lazy page imports. Normal entry still waits
// for the real renderer module; explicit poster entry never requests Three.js.
export function prepareSculpture(poster: boolean): Promise<void> {
  if (poster || prepared) return Promise.resolve();
  pending ??= import("./EngineeringSculptureScene").then((module) => {
    PreparedSculpture = module.default;
    prepared = true;
  }, (error: unknown) => { pending = undefined; throw error; });
  return pending;
}

