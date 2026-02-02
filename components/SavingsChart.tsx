// components/SavingsChart.tsx

'use client';

import { AllSavings } from '@/lib/types';
import { formatCurrency } from '@/lib/formatters';

interface Props {
  savings: AllSavings;
}

export function SavingsChart({ savings }: Props) {
  const energyTotal = savings.energy.energyCostSavings + savings.energy.demandSavings;
  const laborTotal = savings.labor.laborCostSavings + savings.labor.overtimeSavings;
  const maintenanceTotal = savings.maintenance.maintenanceSavings;
  const total = energyTotal + laborTotal + maintenanceTotal;

  const items = [
    {
      name: 'Energy Savings',
      value: energyTotal,
      color: 'bg-burgundy',
      percent: total > 0 ? Math.round((energyTotal / total) * 100) : 0,
    },
    {
      name: 'Labor Savings',
      value: laborTotal,
      color: 'bg-gold',
      percent: total > 0 ? Math.round((laborTotal / total) * 100) : 0,
    },
    {
      name: 'Maintenance Savings',
      value: maintenanceTotal,
      color: 'bg-positive',
      percent: total > 0 ? Math.round((maintenanceTotal / total) * 100) : 0,
    },
  ].filter(item => item.value > 0);

  return (
    <div className="bg-white rounded-xl p-6 shadow-card border border-border-light">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-border-light">
        <h3 className="font-serif text-lg font-semibold text-charcoal">
          Savings Breakdown
        </h3>
        <button className="text-sm text-burgundy hover:text-burgundy-dark transition-colors flex items-center gap-1">
          View formulas →
        </button>
      </div>

      <div className="space-y-0">
        {items.map((item, index) => (
          <div
            key={item.name}
            className={`flex items-center py-4 ${
              index < items.length - 1 ? 'border-b border-border-light' : ''
            }`}
          >
            <span className={`w-3 h-3 rounded-full ${item.color} mr-4 flex-shrink-0`} />
            <span className="flex-1 text-charcoal">
              <span className="border-b border-dotted border-warm-gray-light cursor-help">
                {item.name}
              </span>
            </span>
            <span className="font-semibold text-charcoal tabular-nums">
              {formatCurrency(item.value)}
            </span>
            <span className="text-sm text-warm-gray ml-2 w-12 text-right">
              {item.percent}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
