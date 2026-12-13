import {
  formatCurrencyBRLFromNumber,
  parseCurrencyBRL,
} from "@/utils/masks";

/** Valor salvo (string) → máscara do formulário. */
export function storedMoneyStringToFormValue(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) {
    return "";
  }

  const fromMask = parseCurrencyBRL(trimmed);
  if (fromMask !== undefined) {
    return formatCurrencyBRLFromNumber(fromMask);
  }

  const normalized = trimmed.replace(/\./g, "").replace(",", ".");
  const asNumber = Number(normalized);
  if (Number.isFinite(asNumber)) {
    return formatCurrencyBRLFromNumber(asNumber);
  }

  return trimmed;
}

/** Máscara do formulário → string canônica persistida (ex.: 1.234,56). */
export function formMoneyValueToStoredString(value: string): string {
  const trimmed = value.trim();
  const parsed = parseCurrencyBRL(trimmed);
  if (parsed === undefined) {
    return trimmed;
  }
  return formatCurrencyBRLFromNumber(parsed);
}

/** Exibição em tabelas e listagens. */
export function formatStoredMoneyString(
  value: string | null | undefined,
): string {
  if (!value?.trim()) {
    return "—";
  }

  const parsed = parseCurrencyBRL(value);
  if (parsed !== undefined) {
    return `R$ ${formatCurrencyBRLFromNumber(parsed)}`;
  }

  return value;
}