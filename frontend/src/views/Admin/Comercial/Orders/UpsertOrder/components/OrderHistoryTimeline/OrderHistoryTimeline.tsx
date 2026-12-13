import type { OrderHistoryItem } from "@entities";
import { formatDateTimeShort } from "@/utils/date";
import type { OrdersTableLookups } from "../../../Orders.lookups";
import {
  formatOrderHistoryDetails,
  getOrderHistoryTitle,
} from "./formatOrderHistory";

type OrderHistoryTimelineProps = {
  items: OrderHistoryItem[];
  lookups: OrdersTableLookups;
};

export function OrderHistoryTimeline({
  items,
  lookups,
}: OrderHistoryTimelineProps) {
  if (items.length === 0) {
    return (
      <p className="text-sm text-kyowa-muted">Nenhum evento no histórico.</p>
    );
  }

  return (
    <ol className="relative border-l border-kyowa-border pl-5">
      {items.map((item, index) => {
        const details = formatOrderHistoryDetails(item, lookups);
        const title = getOrderHistoryTitle(item);

        return (
          <li key={`${item.createdAt}-${index}`} className="mb-6 last:mb-0">
            <span
              className="absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full border border-kyowa-border bg-kyowa-maroon"
              aria-hidden
            />
            <p className="text-xs text-kyowa-muted">
              {formatDateTimeShort(item.createdAt)}
            </p>
            <p className="mt-1 text-sm font-medium text-kyowa-ink">{title}</p>
            {details.length > 0 ? (
              <ul className="mt-1 space-y-0.5 text-sm text-kyowa-muted">
                {details.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-1 text-sm text-kyowa-muted">
                Alteração registrada
              </p>
            )}
          </li>
        );
      })}
    </ol>
  );
}