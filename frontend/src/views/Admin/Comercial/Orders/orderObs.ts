import type { OrderObsItem } from "@entities";
import { ORDER_STEP_DEFINITIONS } from "@entities";

export function sortOrderObsByCreatedAt(items: OrderObsItem[]): OrderObsItem[] {
  return [...items].sort(
    (a, b) =>
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
  );
}

export function getOrderObsForStep(
  obs: OrderObsItem[],
  step: number,
): OrderObsItem[] {
  return sortOrderObsByCreatedAt(obs.filter((entry) => entry.step === step));
}

export type OrderObsStepGroup = {
  step: number;
  label: string;
  entries: OrderObsItem[];
};

/** Histórico completo, uma seção por etapa do fluxo (1–8). */
export function buildOrderObsStepGroups(obs: OrderObsItem[]): OrderObsStepGroup[] {
  return ORDER_STEP_DEFINITIONS.map((definition) => ({
    step: definition.step,
    label: definition.label,
    entries: getOrderObsForStep(obs, definition.step),
  }));
}