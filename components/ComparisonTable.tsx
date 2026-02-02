// components/ComparisonTable.tsx

'use client';

import { AllInputs, Throughput, AllSavings } from '@/lib/types';
import { BENCHMARKS } from '@/lib/constants';
import { formatCurrency, formatNumber } from '@/lib/formatters';

interface Props {
  inputs: AllInputs;
  throughput: Throughput;
  savings: AllSavings;
}

export function ComparisonTable({ inputs, throughput, savings }: Props) {
  const baselineEnergy = inputs.useResearchBenchmarks
    ? BENCHMARKS.traditionalEnergyPerHL
    : inputs.siteBaselineEnergy;
  const airMixingEnergy = inputs.useResearchBenchmarks
    ? BENCHMARKS.airMixingEnergyPerHL
    : inputs.siteAirMixingEnergy;
  const baselineLabor = inputs.useResearchBenchmarks
    ? BENCHMARKS.traditionalLaborHours
    : inputs.siteBaselineLabor;
  const airMixingLabor = inputs.useResearchBenchmarks
    ? BENCHMARKS.airMixingLaborHours
    : inputs.siteAirMixingLabor;

  const traditionalEnergyCost = throughput.hlProcessed * baselineEnergy * inputs.electricityRate;
  const airMixingEnergyCost = throughput.hlProcessed * airMixingEnergy * inputs.electricityRate;
  const traditionalLaborHours = throughput.totalFerments * baselineLabor;
  const airMixingLaborHours = throughput.totalFerments * airMixingLabor;
  const traditionalPumpMaint = throughput.totalFerments * inputs.pumpHoursAvoided * inputs.pumpMaintenanceRate;

  const rows = [
    {
      metric: 'Energy Cost / Harvest',
      traditional: formatCurrency(traditionalEnergyCost),
      airMixing: formatCurrency(airMixingEnergyCost),
      savings: formatCurrency(savings.energy.energyCostSavings),
    },
    {
      metric: 'Labor Hours / Harvest',
      traditional: `${formatNumber(traditionalLaborHours)} hrs`,
      airMixing: `${formatNumber(airMixingLaborHours)} hrs`,
      savings: `${formatNumber(savings.labor.laborHoursSaved)} hrs`,
    },
    {
      metric: 'Labor Cost / Harvest',
      traditional: formatCurrency(traditionalLaborHours * inputs.laborRate),
      airMixing: formatCurrency(airMixingLaborHours * inputs.laborRate),
      savings: formatCurrency(savings.labor.laborCostSavings),
    },
    {
      metric: 'Pump Maintenance',
      traditional: formatCurrency(traditionalPumpMaint),
      airMixing: formatCurrency(0),
      savings: formatCurrency(savings.maintenance.maintenanceSavings),
    },
  ];

  return (
    <div className="bg-white rounded-xl p-6 shadow-card border border-border-light">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-border-light">
        <h3 className="font-serif text-lg font-semibold text-charcoal">
          Traditional vs AirMixing
        </h3>
        <button className="text-sm text-burgundy hover:text-burgundy-dark transition-colors">
          Customize benchmarks →
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              <th className="text-left text-xs font-semibold uppercase tracking-wider text-warm-gray py-3 px-4">
                Metric
              </th>
              <th className="text-right text-xs font-semibold uppercase tracking-wider text-warm-gray py-3 px-4">
                Traditional
              </th>
              <th className="text-right text-xs font-semibold uppercase tracking-wider text-warm-gray py-3 px-4">
                AirMixing
              </th>
              <th className="text-right text-xs font-semibold uppercase tracking-wider text-positive py-3 px-4">
                Savings
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index}>
                <td className="py-4 px-4 text-sm font-medium text-charcoal border-t border-border-light">
                  {row.metric}
                </td>
                <td className="py-4 px-4 text-sm text-warm-gray text-right border-t border-border-light tabular-nums">
                  {row.traditional}
                </td>
                <td className="py-4 px-4 text-sm text-warm-gray text-right border-t border-border-light tabular-nums">
                  {row.airMixing}
                </td>
                <td className="py-4 px-4 text-sm font-semibold text-positive text-right border-t border-border-light bg-positive-bg tabular-nums">
                  {row.savings}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
