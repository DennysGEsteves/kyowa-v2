"use client";

import { AdminFormLayout } from "@/app/(layout)/AdminFormLayout";
import {
  FormActions,
  FormBody,
  FormClientAutocomplete,
  FormCurrencyInput,
  FormInput,
  FormSection,
  FormProductCategorySelect,
  FormSelect,
  FormTextTags,
  formFieldGrid2,
} from "@/components/Form";
import type { Order } from "@entities";
import { FormikProvider } from "formik";
import { useUpsertOrderLogic } from "../../UpsertOrder.logic";
import { OrderHistoryTimeline } from "../OrderHistoryTimeline";
import { OrderStepObservations } from "../OrderStepObservations";
import { OrderStepTimeline } from "../OrderStepTimeline";

type UpsertOrderFormProps = {
  order?: Order;
  listHref?: string;
};

type OrderStepSectionProps = {
  step: number;
  onStepChange: (step: number) => void | Promise<void>;
  disabled?: boolean;
};

function OrderStepSection({
  step,
  onStepChange,
  disabled = false,
}: OrderStepSectionProps) {
  return (
    <FormSection title="Etapas do pedido">
      <OrderStepTimeline
        step={step}
        disabled={disabled}
        onStepChange={(nextStep) => {
          void onStepChange(nextStep);
        }}
      />
      <p className="text-xs text-kyowa-muted">
        A mudança de etapa é gravada na hora, sem salvar o restante do pedido.
      </p>
    </FormSection>
  );
}

export function UpsertOrderForm({ order, listHref }: UpsertOrderFormProps) {
  const {
    formik,
    storeOptions,
    sellerOptions,
    clientDisplayValue,
    navigateBack,
    title,
    backLabel,
    listHref: backHref,
    order: persistedOrder,
    orderForDisplay,
    saveObservation,
    changeOrderStep,
    isSavingObservation,
    isSavingStep,
    historyLookups,
    historyItems,
  } = useUpsertOrderLogic({ order, listHref });

  const stepFlowBusy =
    formik.isSubmitting || isSavingObservation || isSavingStep;

  return (
    <AdminFormLayout backHref={backHref} backLabel={backLabel}>
      <div className="border-b border-kyowa-border px-5 py-4 sm:px-6">
        <h2 className="font-serif text-xl text-kyowa-ink sm:text-2xl">
          {title}
          {persistedOrder?.sequentialId != null ? (
            <span className="ml-2 text-base font-sans text-kyowa-muted">
              #{persistedOrder.sequentialId}
            </span>
          ) : null}
        </h2>
      </div>

      <FormikProvider value={formik}>
        <form
          onSubmit={formik.handleSubmit}
          className="flex flex-col"
          noValidate
        >
          <FormBody className="flex flex-col gap-5 sm:gap-6">
            <div
              className={
                orderForDisplay
                  ? "grid gap-6 lg:grid-cols-2 lg:items-start"
                  : undefined
              }
            >
              <div className="flex flex-col gap-5 sm:gap-6">
                {orderForDisplay ? (
                  <OrderStepSection
                    step={orderForDisplay.step}
                    onStepChange={changeOrderStep}
                    disabled={stepFlowBusy}
                  />
                ) : null}

                {orderForDisplay ? (
                  <FormSection title="Observações por etapa">
                    <OrderStepObservations
                      order={orderForDisplay}
                      onSaveObservation={saveObservation}
                      isSavingObservation={isSavingObservation}
                      formSubmitting={formik.isSubmitting || isSavingStep}
                    />
                  </FormSection>
                ) : null}

                <FormSection
                  title="Dados do pedido"
                  className={orderForDisplay ? "min-w-0" : undefined}
                >
                  <div className={formFieldGrid2}>
                    <FormInput
                      name="name"
                      label="Produto"
                      id="order-name"
                      placeholder="Nome ou descrição do produto"
                    />
                    <FormSelect
                      name="storeId"
                      label="Loja"
                      id="order-store"
                      options={storeOptions}
                    />
                    <FormSelect
                      name="sellerId"
                      label="Vendedor"
                      id="order-seller"
                      options={sellerOptions}
                    />
                    <FormClientAutocomplete
                      name="clientId"
                      label="Cliente"
                      id="order-client"
                      placeholder="Buscar cliente por nome"
                      initialDisplayValue={clientDisplayValue}
                    />
                    <FormProductCategorySelect
                      name="categoryId"
                      id="order-category"
                      allowEmpty={false}
                      emptyOptionLabel="Selecione a categoria"
                    />
                    <FormTextTags
                      name="application"
                      label="Aplicações"
                      id="order-application"
                      className="sm:col-span-2"
                    />
                    <FormCurrencyInput
                      name="totalProduct"
                      label="Total produtos"
                      id="order-total-product"
                    />
                    <FormCurrencyInput
                      name="totalService"
                      label="Total serviços"
                      id="order-total-service"
                    />
                  </div>
                </FormSection>
              </div>

              {orderForDisplay ? (
                <div className="min-w-0">
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-kyowa-muted sm:mb-4">
                    Histórico
                  </h3>
                  <OrderHistoryTimeline
                    items={historyItems}
                    lookups={historyLookups}
                  />
                </div>
              ) : null}
            </div>
          </FormBody>

          <FormActions
            onCancel={navigateBack}
            submitLabel={persistedOrder ? "Salvar" : "Adicionar"}
            submitDisabled={formik.isSubmitting}
          />
        </form>
      </FormikProvider>
    </AdminFormLayout>
  );
}