export const ORDER_STEP_MIN = 1;
export const ORDER_STEP_MAX = 8;

export const ORDER_STEP_DEFINITIONS = [
  { step: 1, label: "Cadastrado" },
  { step: 2, label: "Verificado" },
  { step: 3, label: "Aferido" },
  { step: 4, label: "Pedido" },
  { step: 5, label: "Recebido" },
  { step: 6, label: "Agendado" },
  { step: 7, label: "Instalado" },
  { step: 8, label: "Finalizado" },
] as const;

export type OrderStepNumber = (typeof ORDER_STEP_DEFINITIONS)[number]["step"];

export function isOrderStep(step: number): step is OrderStepNumber {
  return (
    Number.isInteger(step) &&
    step >= ORDER_STEP_MIN &&
    step <= ORDER_STEP_MAX
  );
}

export function getOrderStepLabel(step: number): string {
  const definition = ORDER_STEP_DEFINITIONS.find((item) => item.step === step);
  return definition?.label ?? `Etapa ${step}`;
}

export function clampOrderStep(step: number): number {
  if (!Number.isFinite(step)) {
    return ORDER_STEP_MIN;
  }
  return Math.min(ORDER_STEP_MAX, Math.max(ORDER_STEP_MIN, Math.trunc(step)));
}