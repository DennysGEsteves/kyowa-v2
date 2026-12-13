export const ORDER_STEP_MIN = 1;
export const ORDER_STEP_MAX = 8;

export const ORDER_INITIAL_STEP = ORDER_STEP_MIN;

export function clampOrderStep(step: number): number {
  return Math.min(ORDER_STEP_MAX, Math.max(ORDER_STEP_MIN, step));
}