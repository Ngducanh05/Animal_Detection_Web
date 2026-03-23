export function formatPercent(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return "0.00%";
  return `${(Number(value) * 100).toFixed(2)}%`;
}

export function formatNumber(value) {
  return new Intl.NumberFormat("en-US").format(Number(value || 0));
}

export function formatDateTime(value) {
  if (!value) return "--";
  return new Date(value).toLocaleString();
}

export function classNames(...items) {
  return items.filter(Boolean).join(" ");
}