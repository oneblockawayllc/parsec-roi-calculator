// lib/scenarios.ts

import { FinancialSummary, AllInputs } from './types';
import { calculateIRR } from './calculations';

export interface ScenarioResult {
  name: 'conservative' | 'expected' | 'optimistic';
  label: string;
  annualSavings: number;
  paybackYears: number;
  irr: number;
  description: string;
}

export function calculateScenarios(
  financials: FinancialSummary,
  inputs: AllInputs
): ScenarioResult[] {
  const baseAnnual = financials.netAnnualBenefit;
  const capex = financials.totalCapex;
  const years = inputs.systemLife;

  // Conservative: 70% of savings (accounts for learning curve, inefficiencies)
  const conservativeAnnual = baseAnnual * 0.7;
  const conservativePayback = capex / conservativeAnnual;
  const conservativeIRR = calculateIRR(capex, conservativeAnnual, years);

  // Expected: 100% of calculated savings
  const expectedPayback = capex / baseAnnual;
  const expectedIRR = financials.irr;

  // Optimistic: 120% + potential demand charge savings
  const optimisticAnnual = baseAnnual * 1.2;
  const optimisticPayback = capex / optimisticAnnual;
  const optimisticIRR = calculateIRR(capex, optimisticAnnual, years);

  return [
    {
      name: 'conservative',
      label: 'Conservative',
      annualSavings: conservativeAnnual,
      paybackYears: conservativePayback,
      irr: conservativeIRR,
      description: '30% lower savings realization',
    },
    {
      name: 'expected',
      label: 'Expected',
      annualSavings: baseAnnual,
      paybackYears: expectedPayback,
      irr: expectedIRR,
      description: 'Research benchmark values',
    },
    {
      name: 'optimistic',
      label: 'Optimistic',
      annualSavings: optimisticAnnual,
      paybackYears: optimisticPayback,
      irr: optimisticIRR,
      description: '20% higher + demand savings',
    },
  ];
}
