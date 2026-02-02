// components/InvestmentSummary.tsx

'use client';

import { FinancialSummary } from '@/lib/types';
import { formatCurrency, formatYears, formatPercent } from '@/lib/formatters';

interface Props {
  financials: FinancialSummary;
  systemLife: number;
}

export function InvestmentSummary({ financials, systemLife }: Props) {
  const rows = [
    { label: 'Total CAPEX', value: formatCurrency(financials.totalCapex), className: '' },
    { label: 'Annual Operating Savings', value: formatCurrency(financials.totalAnnualSavings), className: 'text-positive font-semibold' },
    ...(financials.annualCosts > 0 ? [{ label: 'Annual Maintenance Cost', value: `-${formatCurrency(financials.annualCosts)}`, className: 'text-burgundy' }] : []),
    { label: 'Net Annual Benefit', value: formatCurrency(financials.netAnnualBenefit), className: '' },
    { label: 'Simple Payback', value: formatYears(financials.simplePayback), className: '' },
    { label: `NPV (${systemLife} years)`, value: formatCurrency(financials.npv), className: financials.npv >= 0 ? 'text-positive font-semibold' : 'text-burgundy' },
    { label: 'IRR', value: formatPercent(financials.irr), className: '' },
  ];

  return (
    <div className="bg-white rounded-xl p-6 shadow-card border border-border-light">
      <div className="pb-4 mb-4 border-b border-border-light">
        <h3 className="font-serif text-lg font-semibold text-charcoal">
          Investment Analysis
        </h3>
      </div>

      <div className="space-y-0">
        {rows.map((row, index) => (
          <div
            key={row.label}
            className={`flex justify-between items-center py-3 ${
              index < rows.length - 1 ? 'border-b border-border-light' : ''
            }`}
          >
            <span className="text-warm-gray text-sm">{row.label}</span>
            <span className={`font-semibold tabular-nums ${row.className || 'text-charcoal'}`}>
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
