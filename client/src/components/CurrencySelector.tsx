import React from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCurrency } from "@/hooks/useCurrency";
import { RefreshCw, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

export const CurrencySelector = () => {
  const { selectedCurrency, changeCurrency, availableCurrencies, isLoading, refreshRates, lastUpdated } = useCurrency();

  return (
    <div className="flex items-center gap-2 p-2 bg-white/50 rounded-lg border">
      <Globe className="h-4 w-4 text-gray-600" />
      <Select value={selectedCurrency} onValueChange={changeCurrency}>
        <SelectTrigger className="w-32 border-0 bg-transparent">
          <SelectValue placeholder="Currency" />
        </SelectTrigger>
        <SelectContent>
          {availableCurrencies.map((currency) => (
            <SelectItem key={currency.code} value={currency.code}>
              <div className="flex items-center gap-2">
                <span className="font-mono">{currency.symbol}</span>
                <span>{currency.code}</span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      
      <Button
        variant="ghost"
        size="sm"
        className="h-6 w-6 p-0"
        onClick={refreshRates}
        disabled={isLoading}
        title="Refresh exchange rates"
      >
        <RefreshCw className={`h-3 w-3 ${isLoading ? 'animate-spin' : ''}`} />
      </Button>
      
      {lastUpdated && (
        <span className="text-xs text-gray-500 ml-1">
          Updated {lastUpdated.toLocaleTimeString()}
        </span>
      )}
    </div>
  );
};

export const CurrencyNote = () => {
  const { selectedCurrency } = useCurrency();
  
  if (selectedCurrency === 'USD') return null;
  
  return (
    <div className="text-xs text-gray-500 mt-2 flex items-center gap-1">
      <Globe className="h-3 w-3" />
      <span>Prices shown in {selectedCurrency}. Billing will be processed in USD.</span>
    </div>
  );
};