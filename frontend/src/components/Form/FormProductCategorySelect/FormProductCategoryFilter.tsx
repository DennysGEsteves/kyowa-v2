"use client";

import { useProductCategories } from "@/hooks/useProductCategories";
import { formInputClass } from "../FieldStyles";
import { FormField } from "../FormField";

type FormProductCategoryFilterProps = {
  id: string;
  value: string;
  onChange: (categoryId: string) => void;
  label?: string;
  emptyOptionLabel?: string;
  className?: string;
};

export function FormProductCategoryFilter({
  id,
  value,
  onChange,
  label = "Categoria",
  emptyOptionLabel = "Todas",
  className,
}: FormProductCategoryFilterProps) {
  const { categories, isLoading } = useProductCategories();

  return (
    <FormField label={label} htmlFor={id} className={className}>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={formInputClass}
        disabled={isLoading && categories.length === 0}
      >
        <option value="">
          {isLoading ? "Carregando…" : emptyOptionLabel}
        </option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>
    </FormField>
  );
}