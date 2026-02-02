// app/components/SavingsChart.tsx

'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { AllSavings } from '@/lib/types';
import { formatCurrency } from '@/lib/formatters';

interface Props {
  savings: AllSavings;
}

const COLORS = ['#dc2626', '#2563eb', '#16a34a', '#ca8a04'];

export function SavingsChart({ savings }: Props) {
  const data = [
    { name: 'Energy', value: savings.energy.energyCostSavings + savings.energy.demandSavings },
    { name: 'Labor', value: savings.labor.laborCostSavings + savings.labor.overtimeSavings },
    { name: 'Maintenance', value: savings.maintenance.maintenanceSavings },
  ].filter(item => item.value > 0);

  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Savings Breakdown</h3>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={2}
              dataKey="value"
              label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => formatCurrency(Number(value ?? 0))} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 text-center">
        <p className="text-sm text-gray-500">Total Annual Savings</p>
        <p className="text-2xl font-bold text-gray-900">{formatCurrency(total)}</p>
      </div>
    </div>
  );
}
