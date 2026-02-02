// app/lib/calculations.ts

import { AllInputs, Throughput, EnergySavings, LaborSavings, MaintenanceSavings, AllSavings, FinancialSummary } from './types';
import { BENCHMARKS } from './constants';

export function calculateThroughput(inputs: AllInputs): Throughput {
  const hlProcessed = inputs.tankCount * inputs.tankCapacity * inputs.fillFraction * inputs.fermentsPerTank;
  const totalFerments = inputs.tankCount * inputs.fermentsPerTank;
  return { hlProcessed, totalFerments };
}

export function calculateEnergySavings(inputs: AllInputs, throughput: Throughput): EnergySavings {
  const baselineEnergy = inputs.useResearchBenchmarks
    ? BENCHMARKS.traditionalEnergyPerHL
    : inputs.siteBaselineEnergy;

  const airMixingEnergy = inputs.useResearchBenchmarks
    ? BENCHMARKS.airMixingEnergyPerHL
    : inputs.siteAirMixingEnergy;

  const kwhSaved = throughput.hlProcessed * (baselineEnergy - airMixingEnergy);
  const energyCostSavings = kwhSaved * inputs.electricityRate;
  const demandSavings = inputs.demandCharge > 0
    ? inputs.demandCharge * 3 // 3 peak months during harvest
    : 0;

  return { kwhSaved, energyCostSavings, demandSavings };
}

export function calculateLaborSavings(inputs: AllInputs, throughput: Throughput): LaborSavings {
  const baselineLabor = inputs.useResearchBenchmarks
    ? BENCHMARKS.traditionalLaborHours
    : inputs.siteBaselineLabor;

  const airMixingLabor = inputs.useResearchBenchmarks
    ? BENCHMARKS.airMixingLaborHours
    : inputs.siteAirMixingLabor;

  const laborHoursSaved = throughput.totalFerments * (baselineLabor - airMixingLabor);
  const laborCostSavings = laborHoursSaved * inputs.laborRate;
  const overtimeSavings = inputs.overtimeHoursSaved * inputs.overtimeRate;

  return { laborHoursSaved, laborCostSavings, overtimeSavings };
}

export function calculateMaintenanceSavings(inputs: AllInputs, throughput: Throughput): MaintenanceSavings {
  const pumpHoursAvoided = throughput.totalFerments * inputs.pumpHoursAvoided;
  const maintenanceSavings = pumpHoursAvoided * inputs.pumpMaintenanceRate;

  return { pumpHoursAvoided, maintenanceSavings };
}

export function calculateNPV(capex: number, annualBenefit: number, rate: number, years: number): number {
  let npv = -capex;
  for (let year = 1; year <= years; year++) {
    npv += annualBenefit / Math.pow(1 + rate / 100, year);
  }
  return npv;
}

export function calculateIRR(capex: number, annualBenefit: number, years: number): number {
  // Validate that a positive IRR exists (NPV at 0% must be positive)
  const npvAtZero = calculateNPV(capex, annualBenefit, 0, years);
  if (npvAtZero <= 0) {
    return 0; // No positive IRR possible
  }

  // Bisection method to find rate where NPV = 0
  let low = 0;
  let high = 200; // 200% max IRR

  while (high - low > 0.01) {
    const mid = (low + high) / 2;
    const npv = calculateNPV(capex, annualBenefit, mid, years);
    if (npv > 0) {
      low = mid;
    } else {
      high = mid;
    }
  }
  return (low + high) / 2;
}

export function calculateFinancials(inputs: AllInputs, savings: AllSavings): FinancialSummary {
  const totalAnnualSavings =
    savings.energy.energyCostSavings +
    savings.energy.demandSavings +
    savings.labor.laborCostSavings +
    savings.labor.overtimeSavings +
    savings.maintenance.maintenanceSavings;

  const totalCapex = inputs.tankCount * inputs.capexPerTank;
  const annualCosts = inputs.tankCount * inputs.annualMaintenance;
  const netAnnualBenefit = totalAnnualSavings - annualCosts;

  const simplePayback = netAnnualBenefit > 0 ? totalCapex / netAnnualBenefit : Infinity;
  const npv = calculateNPV(totalCapex, netAnnualBenefit, inputs.discountRate, inputs.systemLife);
  const irr = netAnnualBenefit > 0 ? calculateIRR(totalCapex, netAnnualBenefit, inputs.systemLife) : 0;

  return { totalAnnualSavings, totalCapex, annualCosts, netAnnualBenefit, simplePayback, npv, irr };
}

export function calculateAll(inputs: AllInputs) {
  const throughput = calculateThroughput(inputs);
  const energy = calculateEnergySavings(inputs, throughput);
  const labor = calculateLaborSavings(inputs, throughput);
  const maintenance = calculateMaintenanceSavings(inputs, throughput);
  const savings = { energy, labor, maintenance };
  const financials = calculateFinancials(inputs, savings);

  return { throughput, savings, financials };
}
