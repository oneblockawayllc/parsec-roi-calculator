// app/components/HeroMetrics.tsx

'use client';

import { FinancialSummary } from '@/lib/types';
import { formatCurrency, formatYears, formatPercent } from '@/lib/formatters';

interface Props {
  financials: FinancialSummary;
}

export function HeroMetrics({ financials }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-xl p-6 text-white shadow-lg">
        <p className="text-red-100 text-sm font-medium">Annual Savings</p>
        <p className="text-3xl font-bold mt-1">
          {formatCurrency(financials.totalAnnualSavings)}
        </p>
      </div>

      <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl p-6 text-white shadow-lg">
        <p className="text-gray-300 text-sm font-medium">Payback Period</p>
        <p className="text-3xl font-bold mt-1">
          {formatYears(financials.simplePayback)}
        </p>
      </div>

      <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-6 text-white shadow-lg">
        <p className="text-green-100 text-sm font-medium">IRR</p>
        <p className="text-3xl font-bold mt-1">
          {formatPercent(financials.irr)}
        </p>
      </div>
    </div>
  );
}
