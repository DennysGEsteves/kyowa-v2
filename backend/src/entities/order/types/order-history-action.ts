export enum OrderHistoryAction {
  Create = 'create',
  Update = 'update',
  Step = 'step',
  Observation = 'observation',
  Delete = 'delete',
  Sale = 'sale',
}

export const ORDER_HISTORY_ACTIONS = Object.values(OrderHistoryAction);