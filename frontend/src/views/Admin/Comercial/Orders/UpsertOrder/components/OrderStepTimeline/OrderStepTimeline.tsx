"use client";

import {
  ORDER_STEP_DEFINITIONS,
  ORDER_STEP_MAX,
  ORDER_STEP_MIN,
  clampOrderStep,
  getOrderStepLabel,
} from "@entities";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback } from "react";

type OrderStepTimelineProps = {
  step: number;
  onStepChange: (step: number) => void | Promise<void>;
  disabled?: boolean;
};

const stepButtonClass =
  "inline-flex items-center justify-center gap-1 border border-kyowa-border bg-white px-3 py-2 text-sm font-medium text-kyowa-ink transition hover:bg-kyowa-surface disabled:cursor-not-allowed disabled:opacity-50";

export function OrderStepTimeline({
  step,
  onStepChange,
  disabled = false,
}: OrderStepTimelineProps) {
  const currentStep = clampOrderStep(step);
  const canGoBack = currentStep > ORDER_STEP_MIN;
  const canGoForward = currentStep < ORDER_STEP_MAX;

  const goBack = useCallback(() => {
    if (canGoBack) {
      onStepChange(currentStep - 1);
    }
  }, [canGoBack, currentStep, onStepChange]);

  const goForward = useCallback(() => {
    if (canGoForward) {
      onStepChange(currentStep + 1);
    }
  }, [canGoForward, currentStep, onStepChange]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-kyowa-muted">
          Etapa atual:{" "}
          <span className="font-semibold text-kyowa-ink">
            {getOrderStepLabel(currentStep)}
          </span>
          <span className="ml-1 tabular-nums text-kyowa-muted">
            ({currentStep}/{ORDER_STEP_MAX})
          </span>
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={stepButtonClass}
            onClick={goBack}
            disabled={disabled || !canGoBack}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden />
            Etapa anterior
          </button>
          <button
            type="button"
            className={stepButtonClass}
            onClick={goForward}
            disabled={disabled || !canGoForward}
          >
            Próxima etapa
            <ChevronRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>

      <ol
        className="grid gap-2 sm:grid-cols-4 lg:grid-cols-8"
        aria-label="Linha do tempo do pedido"
      >
        {ORDER_STEP_DEFINITIONS.map((definition) => {
          const isCurrent = definition.step === currentStep;
          const isComplete = definition.step < currentStep;

          return (
            <li
              key={definition.step}
              className={`relative rounded-sm border px-2 py-2 text-center text-xs transition sm:py-3 ${
                isCurrent
                  ? "border-kyowa-maroon bg-kyowa-maroon/5 font-semibold text-kyowa-maroon"
                  : isComplete
                    ? "border-kyowa-border bg-kyowa-surface/80 text-kyowa-ink"
                    : "border-kyowa-border/70 bg-white text-kyowa-muted"
              }`}
            >
              <span className="mb-0.5 block tabular-nums text-[10px] font-semibold uppercase tracking-wide opacity-70">
                {definition.step}
              </span>
              <span className="block leading-snug">{definition.label}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}