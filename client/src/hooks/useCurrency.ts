import { useState, useEffect } from 'react';

export interface Currency {
  code: string;
  name: string;
  symbol: string;
  rate: number;
}

const CURRENCIES: Omit<Currency, 'rate'>[] = [
  { code: 'USD', name: 'US Dollar', symbol: '$' },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
  { code: 'EUR', name: 'Euro', symbol: '€' },
  { code: 'GBP', name: 'British Pound', symbol: '£' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥' },
  { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$' },
  { code: 'MXN', name: 'Mexican Peso', symbol: '$' }
];

// Fallback exchange rates (approximate) - these would be used if API fails
const FALLBACK_RATES: Record<string, number> = {
  USD: 1,
  INR: 83.12,
  EUR: 0.92,
  GBP: 0.79,
  CAD: 1.36,
  AUD: 1.52,
  JPY: 149.50,
  CNY: 7.24,
  SGD: 1.35,
  MXN: 17.12
};

export const useCurrency = () => {
  const [selectedCurrency, setSelectedCurrency] = useState<string>('USD');
  const [exchangeRates, setExchangeRates] = useState<Record<string, number>>(FALLBACK_RATES);
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  // Load saved currency preference from localStorage
  useEffect(() => {
    const savedCurrency = localStorage.getItem('preferred-currency');
    if (savedCurrency && CURRENCIES.find(c => c.code === savedCurrency)) {
      setSelectedCurrency(savedCurrency);
    } else {
      // Try to detect user's location-based currency
      const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (timezone.includes('Asia/Kolkata') || timezone.includes('Asia/Calcutta')) {
        setSelectedCurrency('INR');
      } else if (timezone.includes('Europe')) {
        setSelectedCurrency('EUR');
      } else if (timezone.includes('Asia/Tokyo')) {
        setSelectedCurrency('JPY');
      }
    }
  }, []);

  // Fetch exchange rates
  const fetchExchangeRates = async () => {
    setIsLoading(true);
    try {
      // Try using exchangerate-api.com (free tier)
      const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
      if (response.ok) {
        const data = await response.json();
        setExchangeRates({ USD: 1, ...data.rates });
        setLastUpdated(new Date());
      } else {
        // If API fails, use fallback rates
        console.warn('Exchange rate API failed, using fallback rates');
        setExchangeRates(FALLBACK_RATES);
        setLastUpdated(new Date());
      }
    } catch (error) {
      console.warn('Failed to fetch exchange rates, using fallback:', error);
      setExchangeRates(FALLBACK_RATES);
      setLastUpdated(new Date());
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch rates on mount and when needed
  useEffect(() => {
    // Check if rates are older than 1 hour
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    if (!lastUpdated || lastUpdated < oneHourAgo) {
      fetchExchangeRates();
    }
  }, [lastUpdated]);

  // Save currency preference
  const changeCurrency = (currencyCode: string) => {
    setSelectedCurrency(currencyCode);
    localStorage.setItem('preferred-currency', currencyCode);
  };

  // Convert price from USD to selected currency
  const convertPrice = (usdPrice: number): number => {
    const rate = exchangeRates[selectedCurrency] || 1;
    return usdPrice * rate;
  };

  // Format price with currency symbol
  const formatPrice = (usdPrice: number): string => {
    const currency = CURRENCIES.find(c => c.code === selectedCurrency);
    const convertedPrice = convertPrice(usdPrice);
    
    if (!currency) return `$${usdPrice}`;
    
    // Format based on currency
    if (selectedCurrency === 'JPY' || selectedCurrency === 'CNY') {
      // No decimal places for Yen and Yuan
      return `${currency.symbol}${Math.round(convertedPrice).toLocaleString()}`;
    } else if (selectedCurrency === 'INR') {
      // Indian formatting with commas
      return `${currency.symbol}${Math.round(convertedPrice).toLocaleString('en-IN')}`;
    } else {
      // Standard formatting with 2 decimal places
      return `${currency.symbol}${convertedPrice.toFixed(2)}`;
    }
  };

  // Get all available currencies with current rates
  const availableCurrencies: Currency[] = CURRENCIES.map(currency => ({
    ...currency,
    rate: exchangeRates[currency.code] || 1
  }));

  return {
    selectedCurrency,
    changeCurrency,
    convertPrice,
    formatPrice,
    availableCurrencies,
    isLoading,
    lastUpdated,
    refreshRates: fetchExchangeRates
  };
};