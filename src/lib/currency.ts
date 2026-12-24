import { useSyncExternalStore } from 'react';

export type Currency = 'PKR' | 'USD';

/** Visitors on Pakistan time start in rupees, everyone else in dollars. */
export function localCurrency(): Currency {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone === 'Asia/Karachi' ? 'PKR' : 'USD';
  } catch {
    return 'PKR';
  }
}

const never = () => () => {};

/** The prerendered page is in rupees. Visitors elsewhere switch to dollars as soon as the page is running. */
export const useLocalCurrency = () => useSyncExternalStore<Currency>(never, localCurrency, () => 'PKR');
