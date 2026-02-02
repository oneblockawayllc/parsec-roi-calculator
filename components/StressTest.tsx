// components/StressTest.tsx

'use client';

import { useState } from 'react';
import { FinancialSummary, AllInputs } from '@/lib/types';
import { calculateScenarios } from '@/lib/scenarios';
import { formatCurrency, formatYears, formatPercent } from '@/lib/formatters';

interface Props {
  financials: FinancialSummary;
  inputs: AllInputs;
}

const scenarioStyles = {
  conservative: {
    dot: 'bg-ruby',
    text: 'text-ruby',
    bg: 'bg-ruby/[0.08]',
    bgStrong: 'bg-ruby/[0.12]',
    border: 'border-ruby/30',
    borderSolid: 'border-ruby',
    buttonActive: 'bg-ruby/20 text-ruby-light border-ruby/40',
    glow: 'shadow-[0_0_20px_rgba(166,61,74,0.15)]',
  },
  expected: {
    dot: 'bg-amber',
    text: 'text-amber',
    bg: 'bg-amber/[0.08]',
    bgStrong: 'bg-amber/[0.12]',
    border: 'border-amber/30',
    borderSolid: 'border-amber',
    buttonActive: 'bg-amber/20 text-amber-light border-amber/40',
    glow: 'shadow-[0_0_20px_rgba(212,160,60,0.15)]',
  },
  optimistic: {
    dot: 'bg-emerald',
    text: 'text-emerald',
    bg: 'bg-emerald/[0.08]',
    bgStrong: 'bg-emerald/[0.12]',
    border: 'border-emerald/30',
    borderSolid: 'border-emerald',
    buttonActive: 'bg-emerald/20 text-emerald-light border-emerald/40',
    glow: 'shadow-[0_0_20px_rgba(61,139,110,0.15)]',
  },
};

export function StressTest({ financials, inputs }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedScenario, setSelectedScenario] = useState<'conservative' | 'expected' | 'optimistic'>('expected');

  const scenarios = calculateScenarios(financials, inputs);

  return (
    <div className="card-luxury rounded-lg overflow-hidden">
      {/* Collapsible Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-8 text-left hover:bg-burgundy/[0.02] transition-colors group"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full border border-amber/40 flex items-center justify-center">
            <svg className="w-4 h-4 text-amber" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div>
            <span className="text-amber text-xs tracking-[0.2em] uppercase font-medium block">Sensitivity Analysis</span>
            <span className="text-ivory/40 text-xs mt-1 block">Stress test your assumptions</span>
          </div>
        </div>
        <div className={`w-6 h-6 rounded-full border border-ivory/20 flex items-center justify-center transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          <svg className="w-3 h-3 text-ivory/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {isOpen && (
        <div className="px-8 pb-8 space-y-8 border-t border-ivory/[0.06]">
          {/* Scenario Selector */}
          <div className="pt-6 space-y-3">
            <p className="text-xs text-slate tracking-[0.15em] uppercase">Savings Confidence Level</p>
            <div className="flex items-center gap-2">
              {scenarios.map((scenario) => {
                const style = scenarioStyles[scenario.name];
                return (
                  <button
                    key={scenario.name}
                    onClick={() => setSelectedScenario(scenario.name)}
                    className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-300 border ${
                      selectedScenario === scenario.name
                        ? style.buttonActive
                        : 'bg-obsidian-lighter text-ivory/60 border-ivory/[0.08] hover:border-ivory/20 hover:text-ivory/80'
                    }`}
                  >
                    {scenario.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scenario Comparison Table */}
          <div className="bg-obsidian-lighter rounded-lg border border-ivory/[0.06] overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-ivory/[0.06]">
                  <th className="py-4 px-6 text-left text-[10px] font-medium uppercase tracking-[0.2em] text-slate">
                    Metric
                  </th>
                  {scenarios.map((scenario) => {
                    const style = scenarioStyles[scenario.name];
                    const isSelected = selectedScenario === scenario.name;
                    return (
                      <th
                        key={scenario.name}
                        className={`py-4 px-4 text-center text-[10px] font-medium uppercase tracking-[0.2em] transition-all duration-300 ${
                          isSelected
                            ? `${style.text} ${style.bgStrong} border-t-2 ${style.borderSolid} ${style.glow}`
                            : 'text-slate opacity-50'
                        }`}
                      >
                        <div className="flex flex-col items-center gap-1">
                          {isSelected && (
                            <div className={`w-2 h-2 rounded-full ${style.dot} animate-pulse`} />
                          )}
                          {scenario.label}
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-ivory/[0.04]">
                  <td className="py-4 px-6 text-sm text-ivory/70">Annual Savings</td>
                  {scenarios.map((scenario) => {
                    const style = scenarioStyles[scenario.name];
                    const isSelected = selectedScenario === scenario.name;
                    return (
                      <td
                        key={scenario.name}
                        className={`py-4 px-4 text-center text-sm font-serif tabular-nums transition-all duration-300 ${
                          isSelected
                            ? `${style.text} ${style.bgStrong} font-medium text-lg ${style.glow}`
                            : 'text-ivory/40'
                        }`}
                      >
                        {formatCurrency(scenario.annualSavings)}
                      </td>
                    );
                  })}
                </tr>
                <tr className="border-b border-ivory/[0.04]">
                  <td className="py-4 px-6 text-sm text-ivory/70">Payback Period</td>
                  {scenarios.map((scenario) => {
                    const style = scenarioStyles[scenario.name];
                    const isSelected = selectedScenario === scenario.name;
                    return (
                      <td
                        key={scenario.name}
                        className={`py-4 px-4 text-center text-sm font-serif tabular-nums transition-all duration-300 ${
                          isSelected
                            ? `${style.text} ${style.bgStrong} font-medium text-lg ${style.glow}`
                            : 'text-ivory/40'
                        }`}
                      >
                        {formatYears(scenario.paybackYears)}
                      </td>
                    );
                  })}
                </tr>
                <tr>
                  <td className="py-4 px-6 text-sm text-ivory/70">IRR</td>
                  {scenarios.map((scenario) => {
                    const style = scenarioStyles[scenario.name];
                    const isSelected = selectedScenario === scenario.name;
                    return (
                      <td
                        key={scenario.name}
                        className={`py-4 px-4 text-center text-sm font-serif tabular-nums transition-all duration-300 rounded-b-lg ${
                          isSelected
                            ? `${style.text} ${style.bgStrong} font-medium text-lg border-b-2 ${style.borderSolid} ${style.glow}`
                            : 'text-ivory/40'
                        }`}
                      >
                        {formatPercent(scenario.irr)}
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Scenario Descriptions */}
          <div className="space-y-3 pt-2">
            {scenarios.map((scenario) => {
              const style = scenarioStyles[scenario.name];
              return (
                <div
                  key={scenario.name}
                  className={`flex items-start gap-3 p-4 rounded-lg transition-all border ${
                    selectedScenario === scenario.name
                      ? `${style.bg} ${style.border}`
                      : 'border-transparent opacity-50'
                  }`}
                >
                  <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${style.dot}`} />
                  <div>
                    <span className={`text-sm font-medium ${selectedScenario === scenario.name ? style.text : 'text-ivory/80'}`}>
                      {scenario.label}
                    </span>
                    <p className="text-ivory/40 text-xs mt-1">{scenario.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
