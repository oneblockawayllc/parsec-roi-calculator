// app/components/BasicInputs.tsx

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
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900">Winery Profile</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Number of Tanks
          </label>
          <input
            type="number"
            value={inputs.tankCount}
            onChange={(e) => handleChange('tankCount', e.target.value)}
            min={INPUT_VALIDATION.tankCount.min}
            max={INPUT_VALIDATION.tankCount.max}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Tank Capacity (hL)
          </label>
          <input
            type="number"
            value={inputs.tankCapacity}
            onChange={(e) => handleChange('tankCapacity', e.target.value)}
            min={INPUT_VALIDATION.tankCapacity.min}
            max={INPUT_VALIDATION.tankCapacity.max}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Fill Fraction
          </label>
          <input
            type="number"
            value={inputs.fillFraction}
            onChange={(e) => handleChange('fillFraction', e.target.value)}
            min={INPUT_VALIDATION.fillFraction.min}
            max={INPUT_VALIDATION.fillFraction.max}
            step={0.1}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Ferments per Tank per Harvest
          </label>
          <input
            type="number"
            value={inputs.fermentsPerTank}
            onChange={(e) => handleChange('fermentsPerTank', e.target.value)}
            min={INPUT_VALIDATION.fermentsPerTank.min}
            max={INPUT_VALIDATION.fermentsPerTank.max}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Electricity Rate ($/kWh)
          </label>
          <input
            type="number"
            value={inputs.electricityRate}
            onChange={(e) => handleChange('electricityRate', e.target.value)}
            min={INPUT_VALIDATION.electricityRate.min}
            max={INPUT_VALIDATION.electricityRate.max}
            step={0.01}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            CAPEX per Tank ($)
          </label>
          <input
            type="number"
            value={inputs.capexPerTank}
            onChange={(e) => handleChange('capexPerTank', e.target.value)}
            min={INPUT_VALIDATION.capexPerTank.min}
            max={INPUT_VALIDATION.capexPerTank.max}
            step={1000}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
          />
        </div>
      </div>
    </div>
  );
}
