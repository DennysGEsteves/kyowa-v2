"use client";

import { ActionButton } from "@/components/Form/ActionButton";
import { FormTextarea } from "@/components/Form";
import { clampOrderStep, type Order, type OrderObsItem } from "@entities";
import { formatDateTimeShort } from "@/utils/date";
import { useFormikContext } from "formik";
import { buildOrderObsStepGroups } from "../../../orderObs";
import type { OrderFormSchema } from "../../UpsertOrder.schema";

type OrderStepObservationsProps = {
  order: Order;
  onSaveObservation: () => void | Promise<void>;
  isSavingObservation?: boolean;
  formSubmitting?: boolean;
};

function ObsEntryList({ entries }: { entries: OrderObsItem[] }) {
  if (entries.length === 0) {
    return (
      <p className="text-sm text-kyowa-muted">Nenhuma observação nesta etapa.</p>
    );
  }

  return (
    <ul className="space-y-3">
      {entries.map((entry, index) => (
        <li
          key={`${entry.step}-${entry.createdAt}-${index}`}
          className="border-l-2 border-kyowa-border pl-3"
        >
          <span className="text-xs font-medium text-kyowa-muted">
            {formatDateTimeShort(entry.createdAt)}
          </span>
          <p className="mt-0.5 whitespace-pre-wrap text-sm text-kyowa-ink">
            {entry.text}
          </p>
        </li>
      ))}
    </ul>
  );
}

export function OrderStepObservations({
  order,
  onSaveObservation,
  isSavingObservation = false,
  formSubmitting = false,
}: OrderStepObservationsProps) {
  const { values } = useFormikContext<OrderFormSchema>();
  const currentStep = clampOrderStep(order.step);
  const groups = buildOrderObsStepGroups(order.obs);
  const canSaveObservation =
    values.newObsText.trim().length > 0 &&
    !isSavingObservation &&
    !formSubmitting;

  return (
    <div className="space-y-4">
      {groups.map((group) => {
        const isCurrent = group.step === currentStep;
        const hasEntries = group.entries.length > 0;
        const isPastOrCurrent = group.step <= currentStep;
        const shouldShow = hasEntries || isPastOrCurrent;

        if (!shouldShow) {
          return null;
        }

        return (
          <div
            key={group.step}
            className={`rounded-sm border p-4 ${
              isCurrent
                ? "border-kyowa-maroon/50 bg-kyowa-maroon/[0.03]"
                : "border-kyowa-border bg-kyowa-surface/35"
            }`}
          >
            <div className="mb-3 flex flex-wrap items-baseline gap-2">
              <h3 className="text-sm font-semibold text-kyowa-ink">
                {group.step}. {group.label}
              </h3>
              {isCurrent ? (
                <span className="rounded-sm bg-kyowa-maroon/10 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-kyowa-maroon">
                  Etapa atual
                </span>
              ) : null}
            </div>

            <ObsEntryList entries={group.entries} />

            {isCurrent ? (
              <div className="mt-4 border-t border-kyowa-border/60 pt-4">
                <FormTextarea
                  name="newObsText"
                  label="Nova observação nesta etapa"
                  id="order-new-obs"
                  rows={3}
                  placeholder="Registro vinculado à etapa atual"
                />
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <ActionButton
                    type="button"
                    size="sm"
                    disabled={!canSaveObservation}
                    onClick={() => {
                      void onSaveObservation();
                    }}
                  >
                    {isSavingObservation
                      ? "Salvando observação…"
                      : "Salvar observação"}
                  </ActionButton>
                  <span className="text-xs text-kyowa-muted">
                    Não altera os demais campos do pedido.
                  </span>
                </div>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}