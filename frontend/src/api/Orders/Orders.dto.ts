import type { OrderObsItem } from "@entities";

export type ListOrdersParams = {
  page?: number;
  limit?: number;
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
};

export type CreateOrderDTO = {
  name: string;
  nameFilter?: string;
  application?: string[];
  categoryId: string;
  clientId: string;
  storeId: string;
  sellerId: string;
  saleId?: string | null;
  step: number;
  totalService: string;
  totalProduct: string;
  obs?: OrderObsItem[];
};

export type UpdateOrderDTO = {
  name?: string;
  nameFilter?: string;
  application?: string[];
  categoryId?: string;
  clientId?: string;
  storeId?: string;
  sellerId?: string;
  saleId?: string | null;
  step?: number;
  totalService?: string;
  totalProduct?: string;
  obs?: OrderObsItem[];
  appendObs?: OrderObsItem[];
};

export type AppendOrderObservationDTO = {
  text: string;
  step?: number;
};

export type UpdateOrderStepDTO = {
  step: number;
};