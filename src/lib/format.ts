const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/**
 * Formats an integer amount as Indian Rupees (e.g. ₹3,000).
 */
export function formatInr(amount: number): string {
  return inrFormatter.format(amount);
}

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

/**
 * Deterministically formats an ISO date string (YYYY-MM-DD) for SSR/client consistency.
 */
export function formatOfferEndDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return isoDate;
  const year = match[1];
  const monthIdx = Number(match[2]) - 1;
  const day = Number(match[3]);
  const monthLabel = MONTH_NAMES[monthIdx];
  if (!monthLabel || !Number.isFinite(day)) return isoDate;
  return `${day} ${monthLabel} ${year}`;
}
