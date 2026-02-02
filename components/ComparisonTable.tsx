// app/components/ComparisonTable.tsx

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
      traditional: formatNumber(traditionalLaborHours) + ' hrs',
      airMixing: formatNumber(airMixingLaborHours) + ' hrs',
      savings: formatNumber(savings.labor.laborHoursSaved) + ' hrs',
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
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Traditional vs AirMixing</h3>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead>
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Metric
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Traditional
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                AirMixing
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-green-600 uppercase tracking-wider">
                Savings
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {rows.map((row, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                <td className="px-4 py-3 text-sm font-medium text-gray-900">
                  {row.metric}
                </td>
                <td className="px-4 py-3 text-sm text-gray-500 text-right">
                  {row.traditional}
                </td>
                <td className="px-4 py-3 text-sm text-gray-500 text-right">
                  {row.airMixing}
                </td>
                <td className="px-4 py-3 text-sm font-medium text-green-600 text-right">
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
