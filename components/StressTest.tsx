// components/StressTest.tsx

'use client';

import { useState } from 'react';
import { FinancialSummary, AllInputs } from '@/lib/types';
import { calculateScenarios, ScenarioResult } from '@/lib/scenarios';
import { formatCurrency, formatYears, formatPercent } from '@/lib/formatters';

interface Props {
  financials: FinancialSummary;
  inputs: AllInputs;
}

export function StressTest({ financials, inputs }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedScenario, setSelectedScenario] = useState<'conservative' | 'expected' | 'optimistic'>('expected');

  const scenarios = calculateScenarios(financials, inputs);

  return (
    <div className="bg-cream-dark rounded-xl border border-border-light overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-cream transition-colors"
      >
        <h3 className="font-serif text-lg font-semibold text-charcoal">
          Stress Test Your Assumptions
        </h3>
        <span className={`text-warm-gray transition-transform ${isOpen ? 'rotate-180' : ''}`}>
          ▾
        </span>
      </button>

      {isOpen && (
        <div className="px-6 pb-6 space-y-6">
          {/* Scenario Selector */}
          <div className="space-y-2">
            <p className="text-sm text-warm-gray">Savings Confidence</p>
            <div className="flex items-center gap-2">
              {scenarios.map((scenario) => (
                <button
                  key={scenario.name}
                  onClick={() => setSelectedScenario(scenario.name)}
                  className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                    selectedScenario === scenario.name
                      ? 'bg-burgundy text-white'
                      : 'bg-white text-charcoal border border-border-light hover:border-burgundy'
                  }`}
                >
                  {scenario.label}
                </button>
              ))}
            </div>
          </div>

          {/* Scenario Comparison Table */}
          <div className="bg-white rounded-lg border border-border-light overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border-light">
                  <th className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-wider text-warm-gray">
                    Metric
                  </th>
                  {scenarios.map((scenario) => (
                    <th
                      key={scenario.name}
                      className={`py-3 px-4 text-center text-xs font-semibold uppercase tracking-wider ${
                        selectedScenario === scenario.name ? 'text-burgundy bg-burgundy/5' : 'text-warm-gray'
                      }`}
                    >
                      {scenario.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border-light">
                  <td className="py-3 px-4 text-sm text-charcoal">Annual Savings</td>
                  {scenarios.map((scenario) => (
                    <td
                      key={scenario.name}
                      className={`py-3 px-4 text-center text-sm font-semibold tabular-nums ${
                        selectedScenario === scenario.name ? 'text-burgundy bg-burgundy/5' : 'text-charcoal'
                      }`}
                    >
                      {formatCurrency(scenario.annualSavings)}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-border-light">
                  <td className="py-3 px-4 text-sm text-charcoal">Payback</td>
                  {scenarios.map((scenario) => (
                    <td
                      key={scenario.name}
                      className={`py-3 px-4 text-center text-sm font-semibold tabular-nums ${
                        selectedScenario === scenario.name ? 'text-burgundy bg-burgundy/5' : 'text-charcoal'
                      }`}
                    >
                      {formatYears(scenario.paybackYears)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 text-sm text-charcoal">IRR</td>
                  {scenarios.map((scenario) => (
                    <td
                      key={scenario.name}
                      className={`py-3 px-4 text-center text-sm font-semibold tabular-nums ${
                        selectedScenario === scenario.name ? 'text-burgundy bg-burgundy/5' : 'text-charcoal'
                      }`}
                    >
                      {formatPercent(scenario.irr)}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Scenario Descriptions */}
          <div className="text-xs text-warm-gray space-y-1">
            {scenarios.map((scenario) => (
              <p key={scenario.name}>
                <strong className="text-charcoal">{scenario.label}:</strong> {scenario.description}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
