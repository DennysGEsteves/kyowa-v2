export type OrderHistoryAction =
  | "create"
  | "update"
  | "step"
  | "observation"
  | "delete"
  | "sale";

export type OrderHistoryDataField =
  | "name"
  | "application"
  | "categoryId"
  | "clientId"
  | "storeId"
  | "sellerId"
  | "saleId"
  | "totalService"
  | "totalProduct";

export type OrderHistoryStoredValue = string | string[] | null;

export type OrderHistoryFieldChange = {
  field: OrderHistoryDataField;
  previous: OrderHistoryStoredValue;
  next: OrderHistoryStoredValue;
};

export type OrderHistoryData = {
  fromStep?: number;
  toStep?: number;
  fields?: OrderHistoryDataField[];
  changes?: OrderHistoryFieldChange[];
  observationStep?: number;
};

export type OrderHistoryItem = {
  action: OrderHistoryAction;
  createdAt: string;
  data?: OrderHistoryData;
};

export type OrderObsItem = {
  step: number;
  text: string;
  createdAt: string;
};

export type Order = {
  id: string;
  sequentialId: number | null;
  name: string;
  nameFilter: string;
  application: string[];
  categoryId: string;
  clientId: string;
  storeId: string;
  sellerId: string;
  saleId: string | null;
  step: number;
  totalService: string;
  totalProduct: string;
  createdAt: string;
  updatedAt: string;
  history: OrderHistoryItem[];
  obs: OrderObsItem[];
};

export const orderHistoryActionLabels: Record<OrderHistoryAction, string> = {
  create: "Criação",
  update: "Dados alterados",
  step: "Etapa alterada",
  observation: "Observação registrada",
  delete: "Exclusão",
  sale: "Venda vinculada",
};