// app/app/page.tsx

'use client';

import { useState, useMemo } from 'react';
import { BasicInputs } from '@/components/BasicInputs';
import { HeroMetrics } from '@/components/HeroMetrics';
import { SavingsChart } from '@/components/SavingsChart';
import { ComparisonTable } from '@/components/ComparisonTable';
import { InvestmentSummary } from '@/components/InvestmentSummary';
import { calculateAll } from '@/lib/calculations';
import { DEFAULT_BASIC_INPUTS, DEFAULT_ADVANCED_INPUTS } from '@/lib/constants';
import { BasicInputs as BasicInputsType, AllInputs } from '@/lib/types';

export default function Home() {
  const [basicInputs, setBasicInputs] = useState<BasicInputsType>(DEFAULT_BASIC_INPUTS);

  const inputs: AllInputs = useMemo(() => ({
    ...basicInputs,
    ...DEFAULT_ADVANCED_INPUTS,
  }), [basicInputs]);

  const results = useMemo(() => calculateAll(inputs), [inputs]);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-burgundy to-burgundy-dark border-b-[3px] border-gold">
        <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-serif text-2xl font-semibold text-white tracking-wide">
                AirMixing ROI Calculator
              </h1>
              <p className="mt-1 text-sm text-white/80">
                Quantify your savings with pneumatic cap management
              </p>
            </div>
            <div className="font-serif text-gold text-xl font-bold tracking-[0.15em]">
              PARSEC
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Inputs */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 sticky top-8">
              <BasicInputs inputs={basicInputs} onChange={setBasicInputs} />
            </div>
          </div>

          {/* Right Column - Results */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hero Metrics */}
            <HeroMetrics financials={results.financials} />

            {/* Charts Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <SavingsChart savings={results.savings} />
              <InvestmentSummary
                financials={results.financials}
                systemLife={inputs.systemLife}
              />
            </div>

            {/* Comparison Table */}
            <ComparisonTable
              inputs={inputs}
              throughput={results.throughput}
              savings={results.savings}
            />

            {/* Methodology Note */}
            <div className="bg-gray-100 rounded-xl p-4 text-sm text-gray-600">
              <p className="font-medium text-gray-700 mb-1">Methodology</p>
              <p>
                Calculations based on peer-reviewed research (Sustainability 2024,
                doi:10.3390/su16114360) and verified case studies from Concha y Toro
                and Olearia Vinicola Villese. Energy benchmarks: Traditional 0.44 kWh/hL,
                AirMixing 0.23 kWh/hL. Labor benchmarks: Traditional 18.5 hrs/tank,
                AirMixing 3 hrs/tank.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <p className="text-sm text-gray-500 text-center">
            Estimates based on provided inputs. Actual results may vary.
            Contact Parsec for a detailed analysis.
          </p>
        </div>
      </footer>
    </main>
  );
}
