export const formatCurrency = (amount: number, currency: string) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2
  }).format(amount);
};

/** ISO 4217 currency code → ISO 3166-1 alpha-2 country/region code for flag images (flagcdn.com) */
const CURRENCY_TO_FLAG_CODE: Record<string, string> = {
  NGN: 'ng', GHS: 'gh', KES: 'ke', ZAR: 'za', USD: 'us', EUR: 'eu', GBP: 'gb',
  UGX: 'ug', TZS: 'tz', RWF: 'rw', XOF: 'sn', XAF: 'cm', EGP: 'eg', MAD: 'ma', ETB: 'et',
  JPY: 'jp', CNY: 'cn', AUD: 'au', BRL: 'br', CAD: 'ca', CHF: 'ch', INR: 'in',
  MXN: 'mx', ZMW: 'zm',
};

/** Returns flag image URL for a currency code, or null to use emoji fallback. */
export function getCurrencyFlagUrl(currencyCode: string): string | null {
  const code = CURRENCY_TO_FLAG_CODE[currencyCode.toUpperCase()];
  if (!code) return null;
  return `https://flagcdn.com/w40/${code}.png`;
}
