// components/BasicInputs.tsx

'use client';

import { BasicInputs as BasicInputsType } from '@/lib/types';
import { INPUT_VALIDATION } from '@/lib/constants';

interface Props {
  inputs: BasicInputsType;
  onChange: (inputs: BasicInputsType) => void;
}

export function BasicInputs({ inputs, onChange }: Props) {
  const handleChange = (field: keyof BasicInputsType, value: string) => {
    const numValue = parseFloat(value) || 0;
    onChange({ ...inputs, [field]: numValue });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-border-light">
        <h2 className="font-serif text-xl font-semibold text-charcoal">
          Winery Profile
        </h2>
        <button className="text-sm text-burgundy hover:text-burgundy-dark transition-colors">
          Advanced Options ▾
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-warm-gray">
            Number of Tanks
          </label>
          <input
            type="number"
            value={inputs.tankCount}
            onChange={(e) => handleChange('tankCount', e.target.value)}
            min={INPUT_VALIDATION.tankCount.min}
            max={INPUT_VALIDATION.tankCount.max}
            className="w-full"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-warm-gray">
            Tank Capacity (hL)
          </label>
          <input
            type="number"
            value={inputs.tankCapacity}
            onChange={(e) => handleChange('tankCapacity', e.target.value)}
            min={INPUT_VALIDATION.tankCapacity.min}
            max={INPUT_VALIDATION.tankCapacity.max}
            className="w-full"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-warm-gray">
            Fill Fraction
          </label>
          <input
            type="number"
            value={inputs.fillFraction}
            onChange={(e) => handleChange('fillFraction', e.target.value)}
            min={INPUT_VALIDATION.fillFraction.min}
            max={INPUT_VALIDATION.fillFraction.max}
            step={0.1}
            className="w-full"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-warm-gray">
            Ferments / Tank
          </label>
          <input
            type="number"
            value={inputs.fermentsPerTank}
            onChange={(e) => handleChange('fermentsPerTank', e.target.value)}
            min={INPUT_VALIDATION.fermentsPerTank.min}
            max={INPUT_VALIDATION.fermentsPerTank.max}
            className="w-full"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-warm-gray">
          Electricity Rate ($/kWh)
        </label>
        <input
          type="number"
          value={inputs.electricityRate}
          onChange={(e) => handleChange('electricityRate', e.target.value)}
          min={INPUT_VALIDATION.electricityRate.min}
          max={INPUT_VALIDATION.electricityRate.max}
          step={0.01}
          className="w-full"
        />
        <p className="text-xs text-warm-gray-light">US average: $0.12/kWh</p>
      </div>

      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-warm-gray">
          CAPEX per Tank ($)
        </label>
        <input
          type="number"
          value={inputs.capexPerTank}
          onChange={(e) => handleChange('capexPerTank', e.target.value)}
          min={INPUT_VALIDATION.capexPerTank.min}
          max={INPUT_VALIDATION.capexPerTank.max}
          step={1000}
          className="w-full"
        />
        <p className="text-xs text-warm-gray-light">Includes installation</p>
      </div>
    </div>
  );
}
