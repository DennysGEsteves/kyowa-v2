import { OrderEntity } from '../../../entities/order';
import { OrderHistoryItem } from '../../../entities/order/types/order-history-item';
import { OrderObsItem } from '../../../entities/order/types/order-obs-item';
import { PaginatedResult } from '../../../shared/types/pagination';

export const ORDER_REPOSITORY = Symbol('ORDER_REPOSITORY');

export interface OrderListFilters {
  sequentialId?: number;
  name?: string;
  createdAtFrom?: string;
  createdAtTo?: string;
  categoryId?: string;
  clientId?: string;
  storeId?: string;
  sellerId?: string;
  saleId?: string;
  step?: number;
}

export interface OrderPaginationParams {
  page: number;
  limit: number;
}

export interface IOrderRepository {
  create(data: OrderEntity): Promise<OrderEntity>;
  findById(id: string): Promise<OrderEntity | null>;
  findPaginated(
    filters: OrderListFilters,
    pagination: OrderPaginationParams,
  ): Promise<PaginatedResult<OrderEntity>>;
  update(
    id: string,
    data: OrderEntity,
    historyEntries?: OrderHistoryItem[],
    appendObs?: OrderObsItem[],
  ): Promise<OrderEntity | null>;
  delete(id: string): Promise<boolean>;
}