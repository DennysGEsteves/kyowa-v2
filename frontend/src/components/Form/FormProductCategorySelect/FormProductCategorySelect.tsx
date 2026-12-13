"use client";

import { useProductCategories } from "@/hooks/useProductCategories";
import { useFormikContext } from "formik";
import { getFormikFieldError, getFormikFieldValue } from "../formikField";
import { FormField } from "../FormField";
import { getFieldClassName } from "../FieldStyles";
import { FORM_SELECT_EMPTY_VALUE } from "../FormSelect";

type FormProductCategorySelectProps = {
  name: string;
  label?: string;
  id: string;
  className?: string;
  allowEmpty?: boolean;
  emptyOptionLabel?: string;
};

export function FormProductCategorySelect({
  name,
  label = "Categoria",
  id,
  className,
  allowEmpty = true,
  emptyOptionLabel = "Selecione",
}: FormProductCategorySelectProps) {
  const { values, errors, touched, submitCount, handleChange, handleBlur } =
    useFormikContext<Record<string, unknown>>();

  const { categories, isLoading } = useProductCategories();
  const errorMessage = getFormikFieldError(
    touched,
    errors,
    name,
    submitCount,
  );
  const fieldError = Boolean(errorMessage);
  const rawValue = getFormikFieldValue(values, name);
  const selectValue =
    rawValue === null || rawValue === undefined
      ? FORM_SELECT_EMPTY_VALUE
      : String(rawValue);

  return (
    <FormField
      label={label}
      htmlFor={id}
      error={errorMessage}
      className={className}
    >
      <select
        id={id}
        name={name}
        value={selectValue}
        onChange={handleChange}
        onBlur={handleBlur}
        disabled={isLoading && categories.length === 0}
        className={getFieldClassName(fieldError)}
      >
        {allowEmpty ? (
          <option value={FORM_SELECT_EMPTY_VALUE}>
            {isLoading ? "Carregando categorias…" : emptyOptionLabel}
          </option>
        ) : null}
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>
    </FormField>
  );
}