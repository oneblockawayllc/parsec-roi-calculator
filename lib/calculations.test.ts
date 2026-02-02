import { calculateThroughput, calculateEnergySavings, calculateLaborSavings, calculateMaintenanceSavings, calculateFinancials, calculateNPV, calculateIRR } from './calculations';
import { DEFAULT_BASIC_INPUTS, DEFAULT_ADVANCED_INPUTS, BENCHMARKS } from './constants';
import { AllInputs } from './types';

const defaultInputs: AllInputs = {
  ...DEFAULT_BASIC_INPUTS,
  ...DEFAULT_ADVANCED_INPUTS,
};

describe('calculateThroughput', () => {
  it('calculates hL processed correctly', () => {
    const result = calculateThroughput(defaultInputs);
    // 5 tanks * 1900 hL * 1.0 fill * 5 ferments = 47,500 hL
    expect(result.hlProcessed).toBe(47500);
  });

  it('calculates total ferments correctly', () => {
    const result = calculateThroughput(defaultInputs);
    // 5 tanks * 5 ferments = 25 ferments
    expect(result.totalFerments).toBe(25);
  });
});

describe('calculateEnergySavings', () => {
  it('calculates kWh saved using research benchmarks', () => {
    const throughput = calculateThroughput(defaultInputs);
    const result = calculateEnergySavings(defaultInputs, throughput);
    // 47,500 hL * (0.44 - 0.23) = 9,975 kWh
    expect(result.kwhSaved).toBe(9975);
  });

  it('calculates energy cost savings', () => {
    const throughput = calculateThroughput(defaultInputs);
    const result = calculateEnergySavings(defaultInputs, throughput);
    // 9,975 kWh * $0.30 = $2,992.50
    expect(result.energyCostSavings).toBe(2992.5);
  });
});

describe('calculateLaborSavings', () => {
  it('calculates labor hours saved', () => {
    const throughput = calculateThroughput(defaultInputs);
    const result = calculateLaborSavings(defaultInputs, throughput);
    // 25 ferments * (18.5 - 3) = 387.5 hours
    expect(result.laborHoursSaved).toBe(387.5);
  });

  it('calculates labor cost savings', () => {
    const throughput = calculateThroughput(defaultInputs);
    const result = calculateLaborSavings(defaultInputs, throughput);
    // 387.5 hours * $30 = $11,625
    expect(result.laborCostSavings).toBe(11625);
  });
});

describe('calculateMaintenanceSavings', () => {
  it('calculates pump hours avoided', () => {
    const throughput = calculateThroughput(defaultInputs);
    const result = calculateMaintenanceSavings(defaultInputs, throughput);
    // 25 ferments * 28 hours = 700 hours
    expect(result.pumpHoursAvoided).toBe(700);
  });

  it('calculates maintenance savings', () => {
    const throughput = calculateThroughput(defaultInputs);
    const result = calculateMaintenanceSavings(defaultInputs, throughput);
    // 700 hours * $40 = $28,000
    expect(result.maintenanceSavings).toBe(28000);
  });
});

describe('calculateFinancials', () => {
  it('calculates total annual savings', () => {
    const throughput = calculateThroughput(defaultInputs);
    const energy = calculateEnergySavings(defaultInputs, throughput);
    const labor = calculateLaborSavings(defaultInputs, throughput);
    const maintenance = calculateMaintenanceSavings(defaultInputs, throughput);
    const savings = { energy, labor, maintenance };

    const result = calculateFinancials(defaultInputs, savings);
    // $2,992.50 + $11,625 + $28,000 = $42,617.50
    expect(result.totalAnnualSavings).toBe(42617.5);
  });

  it('calculates total CAPEX', () => {
    const throughput = calculateThroughput(defaultInputs);
    const energy = calculateEnergySavings(defaultInputs, throughput);
    const labor = calculateLaborSavings(defaultInputs, throughput);
    const maintenance = calculateMaintenanceSavings(defaultInputs, throughput);
    const savings = { energy, labor, maintenance };

    const result = calculateFinancials(defaultInputs, savings);
    // 5 tanks * $30,000 = $150,000
    expect(result.totalCapex).toBe(150000);
  });

  it('calculates simple payback', () => {
    const throughput = calculateThroughput(defaultInputs);
    const energy = calculateEnergySavings(defaultInputs, throughput);
    const labor = calculateLaborSavings(defaultInputs, throughput);
    const maintenance = calculateMaintenanceSavings(defaultInputs, throughput);
    const savings = { energy, labor, maintenance };

    const result = calculateFinancials(defaultInputs, savings);
    // $150,000 / $42,617.50 ≈ 3.52 years
    expect(result.simplePayback).toBeCloseTo(3.52, 1);
  });
});

describe('calculateNPV', () => {
  it('calculates NPV correctly', () => {
    // $150,000 CAPEX, $42,617.50/year, 10% rate, 10 years
    const npv = calculateNPV(150000, 42617.5, 10, 10);
    // NPV should be positive (good investment)
    expect(npv).toBeGreaterThan(100000);
  });
});

describe('calculateIRR', () => {
  it('calculates IRR correctly', () => {
    // $150,000 CAPEX, $42,617.50/year, 10 years
    const irr = calculateIRR(150000, 42617.5, 10);
    // IRR should be around 25-30%
    expect(irr).toBeGreaterThan(20);
    expect(irr).toBeLessThan(35);
  });
});
