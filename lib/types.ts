// app/lib/types.ts

export interface BasicInputs {
  tankCount: number;
  tankCapacity: number;
  fillFraction: number;
  fermentsPerTank: number;
  electricityRate: number;
  capexPerTank: number;
}

export interface AdvancedInputs {
  systemLife: number;
  discountRate: number;
  laborRate: number;
  overtimeRate: number;
  overtimeHoursSaved: number;
  demandCharge: number;
  annualMaintenance: number;
  pumpMaintenanceRate: number;
  pumpHoursAvoided: number;
  useResearchBenchmarks: boolean;
  siteBaselineEnergy: number;
  siteAirMixingEnergy: number;
  siteBaselineLabor: number;
  siteAirMixingLabor: number;
}

export interface AllInputs extends BasicInputs, AdvancedInputs {}

export interface Throughput {
  hlProcessed: number;
  totalFerments: number;
}

export interface EnergySavings {
  kwhSaved: number;
  energyCostSavings: number;
  demandSavings: number;
}

export interface LaborSavings {
  laborHoursSaved: number;
  laborCostSavings: number;
  overtimeSavings: number;
}

export interface MaintenanceSavings {
  pumpHoursAvoided: number;
  maintenanceSavings: number;
}

export interface FinancialSummary {
  totalAnnualSavings: number;
  totalCapex: number;
  annualCosts: number;
  netAnnualBenefit: number;
  simplePayback: number;
  npv: number;
  irr: number;
}

export interface AllSavings {
  energy: EnergySavings;
  labor: LaborSavings;
  maintenance: MaintenanceSavings;
}

export interface CalculationResults {
  throughput: Throughput;
  savings: AllSavings;
  financials: FinancialSummary;
}
