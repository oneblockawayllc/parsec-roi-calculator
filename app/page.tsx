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
    <main className="min-h-screen relative">
      {/* Ambient glow at top */}
      <div className="absolute top-0 left-0 right-0 h-[600px] bg-radial-gold pointer-events-none" />

      {/* Header */}
      <header className="relative border-b border-gold/10">
        <div className="max-w-7xl mx-auto px-6 py-10 lg:px-8">
          <div className="flex items-end justify-between">
            <div className="space-y-3">
              {/* Brand mark */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-sm bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
                  <span className="font-serif text-obsidian text-xl font-bold">P</span>
                </div>
                <div className="h-8 w-px bg-gradient-to-b from-gold/40 to-transparent" />
                <span className="font-serif text-gold text-sm tracking-[0.3em] uppercase">Parsec</span>
              </div>
              {/* Title */}
              <h1 className="font-serif text-4xl lg:text-5xl font-light text-ivory tracking-tight">
                AirMixing ROI
                <span className="block text-gold/80 font-normal italic">Analysis</span>
              </h1>
            </div>

          </div>
        </div>

        {/* Decorative line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </header>

      {/* Main Content */}
      <div className="relative max-w-7xl mx-auto px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column - Inputs */}
          <div className="lg:col-span-4">
            <div className="sticky top-8">
              {/* Section label */}
              <div className="flex items-center gap-4 mb-8">
                <span className="text-burgundy-light text-xs tracking-[0.25em] uppercase font-medium">Parameters</span>
                <div className="flex-1 h-px bg-gradient-to-r from-burgundy/30 to-transparent" />
              </div>

              <div className="card-luxury rounded-lg p-8">
                <BasicInputs inputs={basicInputs} onChange={setBasicInputs} />
              </div>

              {/* Methodology note */}
              <div className="mt-8 p-6 border border-burgundy/15 rounded-lg bg-obsidian-light/50">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full border border-burgundy/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-burgundy-light text-xs">i</span>
                  </div>
                  <div>
                    <p className="text-ivory/60 text-sm leading-relaxed">
                      Calculations grounded in peer-reviewed research from{' '}
                      <span className="text-champagne">Ferrara et al. (2024)</span>
                    </p>
                    <a
                      href="https://doi.org/10.3390/su16114360"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-burgundy-light/80 hover:text-burgundy-light text-sm mt-3 transition-colors group"
                    >
                      <span>View research paper</span>
                      <svg className="w-3 h-3 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Results */}
          <div className="lg:col-span-8 space-y-12">
            {/* Section label */}
            <div className="flex items-center gap-4">
              <span className="text-emerald text-xs tracking-[0.25em] uppercase font-medium">Projection</span>
              <div className="flex-1 h-px bg-gradient-to-r from-emerald/30 to-transparent" />
            </div>

            {/* Hero Metrics */}
            <HeroMetrics financials={results.financials} />

            {/* Stress Test */}
            <StressTest financials={results.financials} inputs={inputs} />

            {/* Two column grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative border-t border-burgundy/15 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <span className="font-serif text-champagne/70 text-sm tracking-[0.2em] uppercase">Parsec S.r.l.</span>
              <div className="w-px h-4 bg-burgundy/30" />
              <span className="text-slate text-sm">Estimates may vary based on operating conditions</span>
            </div>

            <button
              onClick={handleExportPDF}
              className="btn-primary"
              aria-label="Export analysis as PDF"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="12" y1="18" x2="12" y2="12" />
                <line x1="9" y1="15" x2="15" y2="15" />
              </svg>
              Export Analysis
            </button>
          </div>
        </div>

        {/* Bottom decorative line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-burgundy/25 to-transparent" />
      </footer>
    </main>
  );
}
