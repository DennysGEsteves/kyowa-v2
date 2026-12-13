import { OrderEntity } from '../../entities/order';
import { OrderHistoryAction } from '../../entities/order/types/order-history-action';
import {
  ORDER_HISTORY_DATA_FIELDS,
  type OrderHistoryDataField,
  type OrderHistoryFieldChange,
  type OrderHistoryStoredValue,
} from '../../entities/order/types/order-history-data';
import type { OrderHistoryItem } from '../../entities/order/types/order-history-item';
import type { OrderObsItem } from '../../entities/order/types/order-obs-item';

function readOrderFieldValue(
  entity: OrderEntity,
  field: OrderHistoryDataField,
): OrderHistoryStoredValue {
  switch (field) {
    case 'application':
      return [...entity.application];
    case 'saleId':
      return entity.saleId;
    case 'name':
    case 'categoryId':
    case 'clientId':
    case 'storeId':
    case 'sellerId':
    case 'totalService':
    case 'totalProduct':
      return entity[field];
    default:
      return null;
  }
}

function valuesAreEqual(
  previous: OrderHistoryStoredValue,
  next: OrderHistoryStoredValue,
): boolean {
  if (Array.isArray(previous) || Array.isArray(next)) {
    return JSON.stringify(previous) === JSON.stringify(next);
  }
  return previous === next;
}

function collectFieldChanges(
  previous: OrderEntity,
  next: OrderEntity,
): OrderHistoryFieldChange[] {
  const changes: OrderHistoryFieldChange[] = [];

  for (const field of ORDER_HISTORY_DATA_FIELDS) {
    const prevValue = readOrderFieldValue(previous, field);
    const nextValue = readOrderFieldValue(next, field);

    if (!valuesAreEqual(prevValue, nextValue)) {
      changes.push({
        field,
        previous: prevValue,
        next: nextValue,
      });
    }
  }

  return changes;
}

export function buildOrderUpdateHistoryEntries(
  previous: OrderEntity,
  next: OrderEntity,
  appendObs: OrderObsItem[] = [],
): OrderHistoryItem[] {
  const createdAt = new Date();
  const entries: OrderHistoryItem[] = [];

  const changes = collectFieldChanges(previous, next);
  if (changes.length > 0) {
    entries.push({
      action: OrderHistoryAction.Update,
      createdAt,
      data: {
        fields: changes.map((change) => change.field),
        changes,
      },
    });
  }

  if (previous.step !== next.step) {
    entries.push({
      action: OrderHistoryAction.Step,
      createdAt,
      data: {
        fromStep: previous.step,
        toStep: next.step,
      },
    });
  }

  if (appendObs.length > 0) {
    entries.push({
      action: OrderHistoryAction.Observation,
      createdAt,
      data: {
        observationStep: appendObs[appendObs.length - 1]?.step,
      },
    });
  }

  const linkedSale =
    previous.saleId === null &&
    next.saleId !== null &&
    next.saleId !== previous.saleId;

  if (linkedSale) {
    entries.push({
      action: OrderHistoryAction.Sale,
      createdAt,
    });
  }

  return entries;
}