/** Campos do pedido rastreados em histórico de atualização. */
export const ORDER_HISTORY_DATA_FIELDS = [
  'name',
  'application',
  'categoryId',
  'clientId',
  'storeId',
  'sellerId',
  'saleId',
  'totalService',
  'totalProduct',
] as const;

export type OrderHistoryDataField = (typeof ORDER_HISTORY_DATA_FIELDS)[number];

export type OrderHistoryStoredValue = string | string[] | null;

export type OrderHistoryFieldChange = {
  field: OrderHistoryDataField;
  previous: OrderHistoryStoredValue;
  next: OrderHistoryStoredValue;
};

export type OrderHistoryData = {
  fromStep?: number;
  toStep?: number;
  /** @deprecated Prefer `changes`; mantido para registros antigos. */
  fields?: OrderHistoryDataField[];
  changes?: OrderHistoryFieldChange[];
  observationStep?: number;
};