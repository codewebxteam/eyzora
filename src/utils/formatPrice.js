export const INR_PER_USD = 85;

let activeCurrency = 'INR';

export function setActiveCurrency(nextCurrency) {
  activeCurrency = nextCurrency === 'USD' ? 'USD' : 'INR';
}

export function getActiveCurrency() {
  return activeCurrency;
}

export function convertCurrency(amountInInr, currency = activeCurrency) {
  const num = Number(amountInInr || 0);
  if (!Number.isFinite(num) || num <= 0) return 0;
  if (currency === 'USD') {
    return Math.max(1, Math.round(num / INR_PER_USD));
  }
  return Math.round(num);
}

export function formatPrice(amountInInr, overrideCurrency) {
  const curr = overrideCurrency === 'USD' || overrideCurrency === 'INR' ? overrideCurrency : activeCurrency;
  const converted = convertCurrency(amountInInr, curr);
  if (curr === 'USD') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(converted);
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(converted);
}

export function formatUsdApprox(amountInInr) {
  const usd = convertCurrency(amountInInr, 'USD');
  return usd > 0 ? `$${usd}` : '$0';
}
