// components/HeroMetrics.tsx

'use client';

import { FinancialSummary } from '@/lib/types';
import { formatCurrency, formatYears, formatPercent } from '@/lib/formatters';
import { useAnimatedNumber } from '@/lib/useAnimatedNumber';

interface Props {
  financials: FinancialSummary;
}

export function HeroMetrics({ financials }: Props) {
  const animatedSavings = useAnimatedNumber(financials.totalAnnualSavings);
  const animatedPayback = useAnimatedNumber(financials.simplePayback);
  const animatedIRR = useAnimatedNumber(financials.irr);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {/* Annual Savings */}
      <div className="relative bg-gradient-to-br from-[#FDF8F8] to-[#FCF4F4] rounded-xl p-6 border border-burgundy/15 shadow-card overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-burgundy to-burgundy-light" />
        <p className="text-xs uppercase tracking-[0.1em] text-warm-gray mb-2">
          Annual Savings
        </p>
        <p className="font-serif text-3xl font-semibold text-burgundy tabular-nums">
          {formatCurrency(animatedSavings)}
        </p>
        <p className="text-xs text-warm-gray-light mt-2">
          vs. traditional pump-over
        </p>
      </div>

      {/* Payback Period */}
      <div className="relative bg-gradient-to-br from-[#F8F8F8] to-[#F4F4F4] rounded-xl p-6 border border-charcoal/10 shadow-card overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#4A4A4A] to-warm-gray" />
        <p className="text-xs uppercase tracking-[0.1em] text-warm-gray mb-2">
          Payback Period
        </p>
        <p className="font-serif text-3xl font-semibold text-charcoal tabular-nums">
          {formatYears(animatedPayback)}
        </p>
        <p className="text-xs text-warm-gray-light mt-2">
          simple payback
        </p>
      </div>

      {/* IRR */}
      <div className="relative bg-gradient-to-br from-[#F5FAF7] to-[#EDF7F0] rounded-xl p-6 border border-positive/15 shadow-card overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-positive to-[#3D7A52]" />
        <p className="text-xs uppercase tracking-[0.1em] text-warm-gray mb-2">
          IRR
        </p>
        <p className="font-serif text-3xl font-semibold text-positive tabular-nums">
          {formatPercent(animatedIRR)}
        </p>
        <p className="text-xs text-warm-gray-light mt-2">
          over system life
        </p>
      </div>
    </div>
  );
}
