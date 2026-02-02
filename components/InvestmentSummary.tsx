// app/components/InvestmentSummary.tsx

'use client';

import { FinancialSummary } from '@/lib/types';
import { formatCurrency, formatYears, formatPercent } from '@/lib/formatters';

interface Props {
  financials: FinancialSummary;
  systemLife: number;
}

export function InvestmentSummary({ financials, systemLife }: Props) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Investment Analysis</h3>

      <div className="space-y-3">
        <div className="flex justify-between items-center py-2 border-b border-gray-100">
          <span className="text-gray-600">Total CAPEX</span>
          <span className="font-semibold text-gray-900">{formatCurrency(financials.totalCapex)}</span>
        </div>

        <div className="flex justify-between items-center py-2 border-b border-gray-100">
          <span className="text-gray-600">Annual Operating Savings</span>
          <span className="font-semibold text-green-600">{formatCurrency(financials.totalAnnualSavings)}</span>
        </div>

        {financials.annualCosts > 0 && (
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-gray-600">Annual Maintenance Cost</span>
            <span className="font-semibold text-red-600">-{formatCurrency(financials.annualCosts)}</span>
          </div>
        )}

        <div className="flex justify-between items-center py-2 border-b border-gray-100">
          <span className="text-gray-600">Net Annual Benefit</span>
          <span className="font-semibold text-gray-900">{formatCurrency(financials.netAnnualBenefit)}</span>
        </div>

        <div className="flex justify-between items-center py-2 border-b border-gray-100">
          <span className="text-gray-600">Simple Payback</span>
          <span className="font-semibold text-gray-900">{formatYears(financials.simplePayback)}</span>
        </div>

        <div className="flex justify-between items-center py-2 border-b border-gray-100">
          <span className="text-gray-600">NPV ({systemLife} years)</span>
          <span className={`font-semibold ${financials.npv >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatCurrency(financials.npv)}
          </span>
        </div>

        <div className="flex justify-between items-center py-2">
          <span className="text-gray-600">Internal Rate of Return (IRR)</span>
          <span className="font-semibold text-gray-900">{formatPercent(financials.irr)}</span>
        </div>
      </div>
    </div>
  );
}
