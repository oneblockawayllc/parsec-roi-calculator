// app/page.tsx

'use client';

import { useState, useMemo } from 'react';
import { BasicInputs } from '@/components/BasicInputs';
import { HeroMetrics } from '@/components/HeroMetrics';
import { SavingsChart } from '@/components/SavingsChart';
import { ComparisonTable } from '@/components/ComparisonTable';
import { InvestmentSummary } from '@/components/InvestmentSummary';
import { StressTest } from '@/components/StressTest';
import { PDFReport } from '@/components/PDFReport';
import { pdf } from '@react-pdf/renderer';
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

  const handleExportPDF = async () => {
    const blob = await pdf(
      <PDFReport
        inputs={inputs}
        financials={results.financials}
        savings={results.savings}
      />
    ).toBlob();

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `parsec-roi-analysis-${new Date().toISOString().split('T')[0]}.pdf`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-screen">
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

      <div className="max-w-7xl mx-auto px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Inputs */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-card border border-border-light sticky top-8">
              <BasicInputs inputs={basicInputs} onChange={setBasicInputs} />
            </div>
          </div>

          {/* Right Column - Results */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hero Metrics */}
            <HeroMetrics financials={results.financials} />

            {/* Stress Test */}
            <StressTest financials={results.financials} inputs={inputs} />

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

            {/* Methodology Section */}
            <div className="bg-cream-dark rounded-xl p-6 border border-border-light">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-6 h-6 rounded-full bg-burgundy text-white text-xs font-bold flex items-center justify-center">
                  i
                </span>
                <h3 className="font-serif text-lg font-semibold text-charcoal">
                  Methodology & Sources
                </h3>
              </div>
              <p className="text-sm text-warm-gray leading-relaxed">
                Calculations grounded in peer-reviewed research from <strong className="text-charcoal">Ferrara et al. (2024)</strong> published in <em>Sustainability</em>. Energy benchmarks derived from lifecycle analysis: Traditional pump-over consumes 0.44 kWh/hL versus 0.23 kWh/hL for AirMixing (48% reduction). Labor benchmarks from Concha y Toro case study: 18.5 hrs/tank reduced to 3 hrs/tank (84% reduction).
              </p>
              <a
                href="https://doi.org/10.3390/su16114360"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-burgundy hover:text-burgundy-dark text-sm font-medium mt-4 transition-colors"
              >
                View original research paper →
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-border-light mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <p className="text-sm text-warm-gray">
              Estimates based on provided inputs. Actual results may vary.
            </p>
            <button
              onClick={handleExportPDF}
              className="bg-burgundy hover:bg-burgundy-dark text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="12" y1="18" x2="12" y2="12" />
                <line x1="9" y1="15" x2="15" y2="15" />
              </svg>
              Export PDF Report
            </button>
          </div>
        </div>
      </footer>
    </main>
  );
}
