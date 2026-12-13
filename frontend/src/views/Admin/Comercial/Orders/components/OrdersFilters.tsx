"use client";

import { ClientNameAutocomplete } from "@/components/Form/ClientNameAutocomplete";
import {
  FormDateInput,
  FormProductCategoryFilter,
  FormSalesUserSelect,
  FormStoreSelect,
} from "@/components/Form";
import { formInputClass } from "@/components/Form/FieldStyles";
import { ORDER_STEP_DEFINITIONS } from "@entities";
import { parseDateOnlyDdMmYyyyToIso } from "@/utils/date";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import {
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

export type OrdersListFilters = {
  sequentialId?: number;
  name?: string;
  createdAtFrom?: string;
  createdAtTo?: string;
  categoryId?: string;
  clientId?: string;
  storeId?: string;
  sellerId?: string;
  step?: number;
  hasActiveFilters: boolean;
};

type OrdersFiltersProps = {
  onChange: (filters: OrdersListFilters) => void;
};

type FilterGroupProps = {
  title: string;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
};

const filterLabelClass = "mb-0.5 block text-xs font-medium text-kyowa-ink";
const filtersPanelClass =
  "mb-6 rounded-sm border border-kyowa-border bg-white px-3 py-2 shadow-md sm:px-4 sm:py-2.5 [&_input]:border-kyowa-border/80 [&_input]:bg-kyowa-surface/70 [&_input]:px-2.5 [&_input]:py-1.5 [&_input]:text-sm [&_label]:mb-0.5 [&_label]:text-xs [&_select]:border-kyowa-border/80 [&_select]:bg-kyowa-surface/70 [&_select]:px-2.5 [&_select]:py-1.5 [&_select]:text-sm";

function FilterGroup({
  title,
  children,
  className = "",
  contentClassName = "grid gap-2 sm:grid-cols-2",
}: FilterGroupProps) {
  return (
    <div
      className={`rounded-sm border border-kyowa-border/70 bg-kyowa-surface/35 p-2 sm:p-2.5 ${className}`}
    >
      <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-kyowa-muted">
        {title}
      </p>
      <div className={contentClassName}>{children}</div>
    </div>
  );
}

export function OrdersFilters({ onChange }: OrdersFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [sequentialId, setSequentialId] = useState("");
  const [name, setName] = useState("");
  const [createdAtFrom, setCreatedAtFrom] = useState("");
  const [createdAtTo, setCreatedAtTo] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [clientId, setClientId] = useState("");
  const [clientSearch, setClientSearch] = useState("");
  const [storeId, setStoreId] = useState("");
  const [sellerId, setSellerId] = useState("");
  const [step, setStep] = useState("");

  const activeFilterCount = useMemo(
    () =>
      [
        sequentialId,
        name,
        createdAtFrom,
        createdAtTo,
        categoryId,
        clientId,
        storeId,
        sellerId,
        step,
      ].filter(Boolean).length,
    [
      sequentialId,
      name,
      createdAtFrom,
      createdAtTo,
      categoryId,
      clientId,
      storeId,
      sellerId,
      step,
    ],
  );

  const clearFilters = useCallback(() => {
    setSequentialId("");
    setName("");
    setCreatedAtFrom("");
    setCreatedAtTo("");
    setCategoryId("");
    setClientId("");
    setClientSearch("");
    setStoreId("");
    setSellerId("");
    setStep("");
  }, []);

  useEffect(() => {
    const parsedStep = step.trim() ? Number(step) : undefined;
    const stepFilter =
      parsedStep !== undefined && Number.isInteger(parsedStep)
        ? parsedStep
        : undefined;

    const parsedSequentialId = sequentialId.trim()
      ? Number(sequentialId.trim())
      : undefined;
    const sequentialIdFilter =
      parsedSequentialId !== undefined &&
      Number.isInteger(parsedSequentialId) &&
      parsedSequentialId > 0
        ? parsedSequentialId
        : undefined;

    onChange({
      sequentialId: sequentialIdFilter,
      name: name.trim() || undefined,
      createdAtFrom: parseDateOnlyDdMmYyyyToIso(createdAtFrom) || undefined,
      createdAtTo: parseDateOnlyDdMmYyyyToIso(createdAtTo) || undefined,
      categoryId: categoryId || undefined,
      clientId: clientId || undefined,
      storeId: storeId || undefined,
      sellerId: sellerId || undefined,
      step: stepFilter,
      hasActiveFilters: activeFilterCount > 0,
    });
  }, [
    sequentialId,
    name,
    createdAtFrom,
    createdAtTo,
    categoryId,
    clientId,
    storeId,
    sellerId,
    step,
    activeFilterCount,
    onChange,
  ]);

  return (
    <section className={filtersPanelClass} aria-label="Filtros de pedidos">
      <button
        type="button"
        className={`flex w-full items-center gap-2 text-left ${isOpen ? "mb-2 border-b border-kyowa-border/60 pb-2" : ""}`}
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
      >
        <SlidersHorizontal className="h-4 w-4 text-kyowa-muted" aria-hidden />
        <span className="text-sm font-semibold text-kyowa-ink">Filtros</span>
        {activeFilterCount > 0 ? (
          <span className="rounded-full bg-kyowa-maroon px-2 py-0.5 text-xs font-semibold text-white">
            {activeFilterCount}
          </span>
        ) : null}
        <ChevronDown
          className={`ml-auto h-4 w-4 text-kyowa-muted transition ${isOpen ? "rotate-180" : ""}`}
          aria-hidden
        />
      </button>

      {isOpen ? (
        <div className="grid gap-3 lg:grid-cols-12 lg:gap-4">
          <FilterGroup
            title="Pedido"
            className="lg:col-span-4"
            contentClassName="grid gap-2 sm:grid-cols-2 lg:grid-cols-3"
          >
            <div>
              <label
                className={filterLabelClass}
                htmlFor="orders-filter-sequential-id"
              >
                ID do pedido
              </label>
              <input
                id="orders-filter-sequential-id"
                type="number"
                min={1}
                step={1}
                inputMode="numeric"
                className={formInputClass}
                value={sequentialId}
                onChange={(event) => setSequentialId(event.target.value)}
                placeholder="Ex.: 42"
              />
            </div>
            <div>
              <label className={filterLabelClass} htmlFor="orders-filter-name">
                Produto
              </label>
              <input
                id="orders-filter-name"
                type="text"
                className={formInputClass}
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Buscar por produto"
              />
            </div>
            <div>
              <label className={filterLabelClass} htmlFor="orders-filter-step">
                Etapa
              </label>
              <select
                id="orders-filter-step"
                className={formInputClass}
                value={step}
                onChange={(event) => setStep(event.target.value)}
              >
                <option value="">Todas</option>
                {ORDER_STEP_DEFINITIONS.map((definition) => (
                  <option key={definition.step} value={String(definition.step)}>
                    {definition.step} — {definition.label}
                  </option>
                ))}
              </select>
            </div>
          </FilterGroup>

          <FilterGroup title="Período" className="lg:col-span-4">
            <div>
              <label
                htmlFor="orders-filter-created-from"
                className={filterLabelClass}
              >
                De
              </label>
              <FormDateInput
                id="orders-filter-created-from"
                value={createdAtFrom}
                onChange={setCreatedAtFrom}
                className={formInputClass}
              />
            </div>
            <div>
              <label
                htmlFor="orders-filter-created-to"
                className={filterLabelClass}
              >
                Até
              </label>
              <FormDateInput
                id="orders-filter-created-to"
                value={createdAtTo}
                onChange={setCreatedAtTo}
                className={formInputClass}
              />
            </div>
          </FilterGroup>

          <FilterGroup title="Relacionamentos" className="lg:col-span-4">
            <FormProductCategoryFilter
              id="orders-filter-category"
              value={categoryId}
              onChange={setCategoryId}
            />
            <FormStoreSelect
              id="orders-filter-store"
              label="Loja"
              value={storeId}
              onChange={setStoreId}
            />
            <FormSalesUserSelect
              id="orders-filter-seller"
              label="Vendedor"
              value={sellerId}
              onChange={setSellerId}
            />
            <ClientNameAutocomplete
              id="orders-filter-client"
              label="Cliente"
              placeholder="Buscar por nome"
              value={clientSearch}
              onChange={(next) => {
                setClientSearch(next);
                if (!next.trim()) {
                  setClientId("");
                  return;
                }
                setClientId("");
              }}
              onClientSelect={(suggestion) => {
                setClientSearch(suggestion.name);
                setClientId(suggestion.id);
              }}
            />
          </FilterGroup>

          <div className="flex justify-end lg:col-span-12">
            <button
              type="button"
              className="border border-kyowa-border bg-white px-4 py-2 text-sm font-medium text-kyowa-ink transition hover:bg-kyowa-surface"
              onClick={clearFilters}
              disabled={activeFilterCount === 0}
            >
              Limpar filtros
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}