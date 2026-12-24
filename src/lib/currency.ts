export type Currency = 'PKR' | 'USD';

/** Visitors on Pakistan time start in rupees, everyone else in dollars. */
export function localCurrency(): Currency {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone === 'Asia/Karachi' ? 'PKR' : 'USD';
  } catch {
    return 'PKR';
  }
}
