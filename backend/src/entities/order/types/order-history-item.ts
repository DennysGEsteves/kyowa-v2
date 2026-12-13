import type { OrderHistoryAction } from './order-history-action';
import type { OrderHistoryData } from './order-history-data';

export type OrderHistoryItem = {
  action: OrderHistoryAction;
  createdAt: Date;
  data?: OrderHistoryData;
};