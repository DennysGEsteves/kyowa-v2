import { useApi } from "@/api/api.hook";
import type { ListOrdersParams } from "./Orders.dto";
import { useQuery, useQueryClient } from "@tanstack/react-query";

export const ordersQueryKeys = {
  all: ["orders"] as const,
  paginated: (params: ListOrdersParams) =>
    [...ordersQueryKeys.all, "paginated", params] as const,
  detail: (id: string) => [...ordersQueryKeys.all, "detail", id] as const,
};

export function useOrdersPaginatedQuery(params: ListOrdersParams) {
  const { ordersApi } = useApi();

  return useQuery({
    queryKey: ordersQueryKeys.paginated(params),
    queryFn: () => ordersApi.getPaginated(params),
  });
}

export function useOrderDetailQuery(
  id: string | null,
  options?: { enabled?: boolean },
) {
  const { ordersApi } = useApi();

  return useQuery({
    queryKey: ordersQueryKeys.detail(id ?? ""),
    queryFn: () => ordersApi.getById(id!),
    enabled: Boolean(id) && (options?.enabled ?? true),
  });
}

export function useInvalidateOrdersQuery() {
  const queryClient = useQueryClient();

  return () =>
    queryClient.invalidateQueries({ queryKey: ordersQueryKeys.all });
}