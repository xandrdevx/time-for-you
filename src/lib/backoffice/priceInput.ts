const CENTS_PER_EURO = 100;
// Whole euros with an optional comma or point and one or two decimals, e.g. "125", "12,5", "12.50"
const EURO_AMOUNT_PATTERN = /^\d+([.,]\d{1,2})?$/;
const WHOLE_NUMBER_PATTERN = /^\d+$/;

/** Amount in cents as the text for a price input, e.g. 1250 -> "12,50" and 9000 -> "90". */
export function formatPriceInput(priceInCents: number): string {
  const euros = priceInCents / CENTS_PER_EURO;
  return Number.isInteger(euros) ? String(euros) : euros.toFixed(2).replace('.', ',');
}

/** Text of a price input as an amount in cents; undefined when it is not a valid amount. */
export function parsePriceInput(inputText: string): number | undefined {
  const trimmedText = inputText.trim();
  if (!EURO_AMOUNT_PATTERN.test(trimmedText)) {
    return undefined;
  }
  return Math.round(Number(trimmedText.replace(',', '.')) * CENTS_PER_EURO);
}

/** Text of a stock input: a whole number, null when left empty, undefined when invalid. */
export function parseStockInput(inputText: string): number | null | undefined {
  const trimmedText = inputText.trim();
  if (trimmedText === '') {
    return null;
  }
  return WHOLE_NUMBER_PATTERN.test(trimmedText) ? Number(trimmedText) : undefined;
}
