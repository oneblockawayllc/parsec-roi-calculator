// app/lib/constants.ts

import { BasicInputs, AdvancedInputs } from './types';

export const BENCHMARKS = {
  // Energy (from academic study - Giametta et al. 2024)
  traditionalEnergyPerHL: 0.44,    // kWh/hL
  airMixingEnergyPerHL: 0.23,      // kWh/hL

  // Labor (from VB Winery presentation)
  traditionalLaborHours: 18.5,    // hrs per tank
  airMixingLaborHours: 3,         // hrs per tank

  // Maintenance
  pumpHoursAvoidedPerFerment: 28,
  pumpMaintenanceRate: 40,        // $/hr
} as const;

export const DEFAULT_BASIC_INPUTS: BasicInputs = {
  tankCount: 5,
  tankCapacity: 1900,
  fillFraction: 1.0,
  fermentsPerTank: 5,
  electricityRate: 0.30,
  capexPerTank: 30000,
};

export const DEFAULT_ADVANCED_INPUTS: AdvancedInputs = {
  systemLife: 10,
  discountRate: 10,
  laborRate: 30,
  overtimeRate: 45,
  overtimeHoursSaved: 0,
  demandCharge: 0,
  annualMaintenance: 0,
  pumpMaintenanceRate: 40,
  pumpHoursAvoided: 28,
  useResearchBenchmarks: true,
  siteBaselineEnergy: 0.44,
  siteAirMixingEnergy: 0.23,
  siteBaselineLabor: 18.5,
  siteAirMixingLabor: 3,
};

export const INPUT_VALIDATION = {
  tankCount: { min: 1, max: 100 },
  tankCapacity: { min: 100, max: 10000 },
  fillFraction: { min: 0.5, max: 1.0 },
  fermentsPerTank: { min: 1, max: 20 },
  electricityRate: { min: 0.05, max: 1.00 },
  capexPerTank: { min: 10000, max: 100000 },
  systemLife: { min: 5, max: 20 },
  discountRate: { min: 5, max: 20 },
  laborRate: { min: 15, max: 100 },
  overtimeRate: { min: 20, max: 150 },
} as const;
