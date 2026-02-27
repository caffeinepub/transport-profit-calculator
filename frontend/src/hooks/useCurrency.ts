import { useState, useCallback } from 'react';
import { getUserCurrency, setUserCurrency } from '@/lib/utils';
import { getCurrencyByCode, type Currency } from '@/lib/currencies';

interface UseCurrencyReturn {
  currencyCode: string;
  currencySymbol: string;
  currency: Currency | undefined;
  setCurrency: (code: string) => void;
}

export function useCurrency(): UseCurrencyReturn {
  const [currencyCode, setCurrencyCode] = useState<string>(() => getUserCurrency());

  const setCurrency = useCallback((code: string) => {
    setUserCurrency(code);
    setCurrencyCode(code);
  }, []);

  const currency = getCurrencyByCode(currencyCode);
  const currencySymbol = currency?.symbol ?? '$';

  return { currencyCode, currencySymbol, currency, setCurrency };
}
