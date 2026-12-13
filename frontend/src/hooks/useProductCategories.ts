import { useProductLookupQuery } from "@/api/ProductLookups/product-lookups.query";
import type { ProductLookup } from "@entities";
import { useMemo } from "react";

export function sortProductCategories(
  categories: ProductLookup[],
): ProductLookup[] {
  return [...categories].sort((a, b) =>
    a.name.localeCompare(b.name, "pt-BR"),
  );
}

export function useProductCategories() {
  const { data: categories = [], isLoading, isError } =
    useProductLookupQuery("categories");

  const sortedCategories = useMemo(
    () => sortProductCategories(categories),
    [categories],
  );

  const categoryOptions = useMemo(
    () =>
      sortedCategories.map((category) => ({
        value: category.id,
        label: category.name,
      })),
    [sortedCategories],
  );

  return {
    categories: sortedCategories,
    categoryOptions,
    isLoading,
    isError,
  };
}