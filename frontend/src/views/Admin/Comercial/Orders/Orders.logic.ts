import { useOrdersPaginatedQuery } from "@/api/Orders/orders.query";
import { useUsersQuery } from "@/api/Users/users.query";
import { useClientStoreArchitectLookups } from "@/hooks/useClientStoreArchitectLookups";
import { useProductCategories } from "@/hooks/useProductCategories";
import { useCallback, useMemo, useState } from "react";
import { buildOrdersLookups } from "./Orders.lookups";
import { getOrdersTableColumns } from "./Orders.props";
import type { OrdersListFilters } from "./components/OrdersFilters";

const PAGE_SIZE = 10;

const EMPTY_META = {
  page: 1,
  limit: PAGE_SIZE,
  total: 0,
  totalPages: 0,
};

const INITIAL_LIST_FILTERS: OrdersListFilters = {
  hasActiveFilters: false,
};

export function OrdersLogic() {
  const [page, setPage] = useState(1);
  const [listFilters, setListFilters] =
    useState<OrdersListFilters>(INITIAL_LIST_FILTERS);

  const handleListFiltersChange = useCallback((next: OrdersListFilters) => {
    setListFilters(next);
    setPage(1);
  }, []);

  const queryParams = useMemo(
    () => ({
      page,
      limit: PAGE_SIZE,
      sequentialId: listFilters.sequentialId,
      name: listFilters.name,
      createdAtFrom: listFilters.createdAtFrom,
      createdAtTo: listFilters.createdAtTo,
      categoryId: listFilters.categoryId,
      clientId: listFilters.clientId,
      storeId: listFilters.storeId,
      sellerId: listFilters.sellerId,
      step: listFilters.step,
    }),
    [page, listFilters],
  );

  const {
    data: paginated,
    isLoading: isOrdersLoading,
    isFetching,
    isError: isOrdersError,
  } = useOrdersPaginatedQuery(queryParams);

  const { lookups: baseLookups, isLoading: isLookupsLoading } =
    useClientStoreArchitectLookups();
  const { data: users = [], isLoading: isUsersLoading } = useUsersQuery();
  const { categories, isLoading: isCategoriesLoading } = useProductCategories();

  const lookups = useMemo(
    () => buildOrdersLookups(baseLookups, users, categories),
    [baseLookups, users, categories],
  );

  const orders = paginated?.data ?? [];
  const meta = paginated?.meta ?? EMPTY_META;

  const columns = useMemo(() => getOrdersTableColumns(lookups), [lookups]);

  const isLoading =
    isOrdersLoading ||
    isLookupsLoading ||
    isUsersLoading ||
    isCategoriesLoading;

  return {
    data: {
      orders,
      columns,
      meta,
      isLoading,
      isFetching,
      isError: isOrdersError,
      hasActiveFilters: listFilters.hasActiveFilters,
    },
    methods: {
      onListFiltersChange: handleListFiltersChange,
      setPage,
    },
  };
}