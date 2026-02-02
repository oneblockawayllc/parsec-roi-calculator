# Luxury Redesign Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Transform the ROI calculator into a luxury-aesthetic tool with integrated credibility features for CFO-level trust.

**Architecture:** Layer-by-layer approach - first establish design tokens and global styles, then update components from foundation up (layout → inputs → results → new features → PDF). Each component is self-contained with its own styling.

**Tech Stack:** Next.js 16, Tailwind CSS 4, Recharts, @react-pdf/renderer, Playfair Display font (Google Fonts)

---

## Phase 1: Design Foundation

### Task 1: Add Playfair Display Font

**Files:**
- Modify: `app/layout.tsx`

**Step 1: Import Playfair Display alongside existing fonts**

In `app/layout.tsx`, add Playfair Display import:

```tsx
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});
```

**Step 2: Add font variable to body**

Update the body className:

```tsx
<body
  className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased`}
>
```

**Step 3: Verify dev server shows no errors**

Run: `npm run dev`
Expected: No font loading errors in console

**Step 4: Commit**

```bash
git add app/layout.tsx
git commit -m "feat: add Playfair Display font for luxury headings

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>"
```

---

### Task 2: Create Design Tokens

**Files:**
- Create: `lib/theme.ts`

**Step 1: Create theme constants file**

Create `lib/theme.ts`:

```ts
// lib/theme.ts - Luxury design tokens

export const colors = {
  // Primary
  burgundy: {
    DEFAULT: '#722F37',
    dark: '#5a252c',
    light: '#8a3a44',
  },
  // Accent
  gold: {
    DEFAULT: '#B8860B',
    light: '#D4A84B',
  },
  // Backgrounds
  cream: {
    DEFAULT: '#FAF8F5',
    dark: '#F5F0E8',
  },
  // Neutrals
  charcoal: '#2D2D2D',
  warmGray: {
    DEFAULT: '#6B6B6B',
    light: '#9A9A9A',
  },
  // Semantic
  positive: {
    DEFAULT: '#2D5A3D',
    bg: '#E8F5EC',
  },
  // Borders
  border: {
    light: '#E8E4DE',
  },
} as const;

export const shadows = {
  card: '0 1px 3px rgba(45, 45, 45, 0.04), 0 4px 12px rgba(45, 45, 45, 0.06)',
  cardHover: '0 2px 6px rgba(45, 45, 45, 0.06), 0 8px 20px rgba(45, 45, 45, 0.08)',
} as const;

export const transitions = {
  fast: '150ms ease',
  normal: '250ms ease',
  slow: '400ms ease-out',
} as const;
```

**Step 2: Commit**

```bash
git add lib/theme.ts
git commit -m "feat: add luxury design tokens (colors, shadows, transitions)

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>"
```

---

### Task 3: Update Tailwind Config with Theme

**Files:**
- Modify: `tailwind.config.ts`

**Step 1: Extend Tailwind with luxury colors**

Replace `tailwind.config.ts`:

```ts
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: '#722F37',
          dark: '#5a252c',
          light: '#8a3a44',
        },
        gold: {
          DEFAULT: '#B8860B',
          light: '#D4A84B',
        },
        cream: {
          DEFAULT: '#FAF8F5',
          dark: '#F5F0E8',
        },
        charcoal: '#2D2D2D',
        'warm-gray': {
          DEFAULT: '#6B6B6B',
          light: '#9A9A9A',
        },
        positive: {
          DEFAULT: '#2D5A3D',
          bg: '#E8F5EC',
        },
        'border-light': '#E8E4DE',
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 1px 3px rgba(45, 45, 45, 0.04), 0 4px 12px rgba(45, 45, 45, 0.06)',
        'card-hover': '0 2px 6px rgba(45, 45, 45, 0.06), 0 8px 20px rgba(45, 45, 45, 0.08)',
      },
    },
  },
  plugins: [],
};

export default config;
```

**Step 2: Commit**

```bash
git add tailwind.config.ts
git commit -m "feat: extend Tailwind with luxury color palette and fonts

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>"
```

---

### Task 4: Update Global Styles

**Files:**
- Modify: `app/globals.css`

**Step 1: Replace globals.css with luxury base styles**

```css
@import "tailwindcss";

/* Paper texture background */
body {
  background-color: #FAF8F5;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
}

/* Luxury input styling */
input[type="number"] {
  padding: 0.75rem 1rem;
  font-size: 1rem;
  border: 1px solid #E8E4DE;
  border-radius: 0.5rem;
  background-color: #FAF8F5;
  color: #2D2D2D;
  transition: all 200ms ease;
}

input[type="number"]:focus {
  outline: none;
  border-color: #722F37;
  background-color: #FFFFFF;
  box-shadow: 0 0 0 3px rgba(114, 47, 55, 0.1);
}

/* Smooth transitions for cards */
.card-transition {
  transition: transform 200ms ease, box-shadow 200ms ease;
}

.card-transition:hover {
  transform: translateY(-2px);
}

/* Number animation helper */
.tabular-nums {
  font-variant-numeric: tabular-nums;
}
```

**Step 2: Verify styles apply**

Run: `npm run dev`
Check: Background should show subtle cream color with texture

**Step 3: Commit**

```bash
git add app/globals.css
git commit -m "feat: add luxury global styles with paper texture background

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>"
```

---

## Phase 2: Component Updates

### Task 5: Redesign Header

**Files:**
- Modify: `app/page.tsx`

**Step 1: Update header section**

Find the header in `app/page.tsx` and replace:

```tsx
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
```

**Step 2: Verify header renders with burgundy gradient**

Run: `npm run dev`
Check: Header should show deep burgundy with gold accent and serif fonts

**Step 3: Commit**

```bash
git add app/page.tsx
git commit -m "feat: redesign header with luxury burgundy gradient

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>"
```

---

### Task 6: Redesign HeroMetrics Component

**Files:**
- Modify: `components/HeroMetrics.tsx`

**Step 1: Replace HeroMetrics with luxury design**

```tsx
// components/HeroMetrics.tsx

'use client';

import { FinancialSummary } from '@/lib/types';
import { formatCurrency, formatYears, formatPercent } from '@/lib/formatters';

interface Props {
  financials: FinancialSummary;
}

export function HeroMetrics({ financials }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {/* Annual Savings */}
      <div className="relative bg-gradient-to-br from-[#FDF8F8] to-[#FCF4F4] rounded-xl p-6 border border-burgundy/15 shadow-card overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-burgundy to-burgundy-light" />
        <p className="text-xs uppercase tracking-[0.1em] text-warm-gray mb-2">
          Annual Savings
        </p>
        <p className="font-serif text-3xl font-semibold text-burgundy tabular-nums">
          {formatCurrency(financials.totalAnnualSavings)}
        </p>
        <p className="text-xs text-warm-gray-light mt-2">
          vs. traditional pump-over
        </p>
      </div>

      {/* Payback Period */}
      <div className="relative bg-gradient-to-br from-[#F8F8F8] to-[#F4F4F4] rounded-xl p-6 border border-charcoal/10 shadow-card overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#4A4A4A] to-warm-gray" />
        <p className="text-xs uppercase tracking-[0.1em] text-warm-gray mb-2">
          Payback Period
        </p>
        <p className="font-serif text-3xl font-semibold text-charcoal tabular-nums">
          {formatYears(financials.simplePayback)}
        </p>
        <p className="text-xs text-warm-gray-light mt-2">
          simple payback
        </p>
      </div>

      {/* IRR */}
      <div className="relative bg-gradient-to-br from-[#F5FAF7] to-[#EDF7F0] rounded-xl p-6 border border-positive/15 shadow-card overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-positive to-[#3D7A52]" />
        <p className="text-xs uppercase tracking-[0.1em] text-warm-gray mb-2">
          IRR
        </p>
        <p className="font-serif text-3xl font-semibold text-positive tabular-nums">
          {formatPercent(financials.irr)}
        </p>
        <p className="text-xs text-warm-gray-light mt-2">
          over system life
        </p>
      </div>
    </div>
  );
}
```

**Step 2: Verify hero cards render with colored accents**

Run: `npm run dev`
Check: Three cards with subtle gradients and colored top bars

**Step 3: Commit**

```bash
git add components/HeroMetrics.tsx
git commit -m "feat: redesign hero metrics with luxury card styling

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>"
```

---

### Task 7: Redesign BasicInputs Component

**Files:**
- Modify: `components/BasicInputs.tsx`

**Step 1: Replace BasicInputs with luxury design**

```tsx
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
```

**Step 2: Commit**

```bash
git add components/BasicInputs.tsx
git commit -m "feat: redesign inputs with luxury styling and advanced toggle

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>"
```

---

### Task 8: Redesign SavingsChart as SavingsBreakdown

**Files:**
- Modify: `components/SavingsChart.tsx`

**Step 1: Replace pie chart with elegant list breakdown**

```tsx
// components/SavingsChart.tsx

'use client';

import { AllSavings } from '@/lib/types';
import { formatCurrency } from '@/lib/formatters';

interface Props {
  savings: AllSavings;
}

export function SavingsChart({ savings }: Props) {
  const energyTotal = savings.energy.energyCostSavings + savings.energy.demandSavings;
  const laborTotal = savings.labor.laborCostSavings + savings.labor.overtimeSavings;
  const maintenanceTotal = savings.maintenance.maintenanceSavings;
  const total = energyTotal + laborTotal + maintenanceTotal;

  const items = [
    {
      name: 'Energy Savings',
      value: energyTotal,
      color: 'bg-burgundy',
      percent: total > 0 ? Math.round((energyTotal / total) * 100) : 0,
    },
    {
      name: 'Labor Savings',
      value: laborTotal,
      color: 'bg-gold',
      percent: total > 0 ? Math.round((laborTotal / total) * 100) : 0,
    },
    {
      name: 'Maintenance Savings',
      value: maintenanceTotal,
      color: 'bg-positive',
      percent: total > 0 ? Math.round((maintenanceTotal / total) * 100) : 0,
    },
  ].filter(item => item.value > 0);

  return (
    <div className="bg-white rounded-xl p-6 shadow-card border border-border-light">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-border-light">
        <h3 className="font-serif text-lg font-semibold text-charcoal">
          Savings Breakdown
        </h3>
        <button className="text-sm text-burgundy hover:text-burgundy-dark transition-colors flex items-center gap-1">
          View formulas →
        </button>
      </div>

      <div className="space-y-0">
        {items.map((item, index) => (
          <div
            key={item.name}
            className={`flex items-center py-4 ${
              index < items.length - 1 ? 'border-b border-border-light' : ''
            }`}
          >
            <span className={`w-3 h-3 rounded-full ${item.color} mr-4 flex-shrink-0`} />
            <span className="flex-1 text-charcoal">
              <span className="border-b border-dotted border-warm-gray-light cursor-help">
                {item.name}
              </span>
            </span>
            <span className="font-semibold text-charcoal tabular-nums">
              {formatCurrency(item.value)}
            </span>
            <span className="text-sm text-warm-gray ml-2 w-12 text-right">
              {item.percent}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
```

**Step 2: Commit**

```bash
git add components/SavingsChart.tsx
git commit -m "feat: redesign savings as elegant list with formula trigger

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>"
```

---

### Task 9: Redesign InvestmentSummary Component

**Files:**
- Modify: `components/InvestmentSummary.tsx`

**Step 1: Update with luxury styling**

```tsx
// components/InvestmentSummary.tsx

'use client';

import { FinancialSummary } from '@/lib/types';
import { formatCurrency, formatYears, formatPercent } from '@/lib/formatters';

interface Props {
  financials: FinancialSummary;
  systemLife: number;
}

export function InvestmentSummary({ financials, systemLife }: Props) {
  const rows = [
    { label: 'Total CAPEX', value: formatCurrency(financials.totalCapex), className: '' },
    { label: 'Annual Operating Savings', value: formatCurrency(financials.totalAnnualSavings), className: 'text-positive font-semibold' },
    ...(financials.annualCosts > 0 ? [{ label: 'Annual Maintenance Cost', value: `-${formatCurrency(financials.annualCosts)}`, className: 'text-burgundy' }] : []),
    { label: 'Net Annual Benefit', value: formatCurrency(financials.netAnnualBenefit), className: '' },
    { label: 'Simple Payback', value: formatYears(financials.simplePayback), className: '' },
    { label: `NPV (${systemLife} years)`, value: formatCurrency(financials.npv), className: financials.npv >= 0 ? 'text-positive font-semibold' : 'text-burgundy' },
    { label: 'IRR', value: formatPercent(financials.irr), className: '' },
  ];

  return (
    <div className="bg-white rounded-xl p-6 shadow-card border border-border-light">
      <div className="pb-4 mb-4 border-b border-border-light">
        <h3 className="font-serif text-lg font-semibold text-charcoal">
          Investment Analysis
        </h3>
      </div>

      <div className="space-y-0">
        {rows.map((row, index) => (
          <div
            key={row.label}
            className={`flex justify-between items-center py-3 ${
              index < rows.length - 1 ? 'border-b border-border-light' : ''
            }`}
          >
            <span className="text-warm-gray text-sm">{row.label}</span>
            <span className={`font-semibold tabular-nums ${row.className || 'text-charcoal'}`}>
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
```

**Step 2: Commit**

```bash
git add components/InvestmentSummary.tsx
git commit -m "feat: redesign investment summary with luxury typography

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>"
```

---

### Task 10: Redesign ComparisonTable Component

**Files:**
- Modify: `components/ComparisonTable.tsx`

**Step 1: Update with luxury styling**

```tsx
// components/ComparisonTable.tsx

'use client';

import { AllInputs, Throughput, AllSavings } from '@/lib/types';
import { BENCHMARKS } from '@/lib/constants';
import { formatCurrency, formatNumber } from '@/lib/formatters';

interface Props {
  inputs: AllInputs;
  throughput: Throughput;
  savings: AllSavings;
}

export function ComparisonTable({ inputs, throughput, savings }: Props) {
  const baselineEnergy = inputs.useResearchBenchmarks
    ? BENCHMARKS.traditionalEnergyPerHL
    : inputs.siteBaselineEnergy;
  const airMixingEnergy = inputs.useResearchBenchmarks
    ? BENCHMARKS.airMixingEnergyPerHL
    : inputs.siteAirMixingEnergy;
  const baselineLabor = inputs.useResearchBenchmarks
    ? BENCHMARKS.traditionalLaborHours
    : inputs.siteBaselineLabor;
  const airMixingLabor = inputs.useResearchBenchmarks
    ? BENCHMARKS.airMixingLaborHours
    : inputs.siteAirMixingLabor;

  const traditionalEnergyCost = throughput.hlProcessed * baselineEnergy * inputs.electricityRate;
  const airMixingEnergyCost = throughput.hlProcessed * airMixingEnergy * inputs.electricityRate;
  const traditionalLaborHours = throughput.totalFerments * baselineLabor;
  const airMixingLaborHours = throughput.totalFerments * airMixingLabor;
  const traditionalPumpMaint = throughput.totalFerments * inputs.pumpHoursAvoided * inputs.pumpMaintenanceRate;

  const rows = [
    {
      metric: 'Energy Cost / Harvest',
      traditional: formatCurrency(traditionalEnergyCost),
      airMixing: formatCurrency(airMixingEnergyCost),
      savings: formatCurrency(savings.energy.energyCostSavings),
    },
    {
      metric: 'Labor Hours / Harvest',
      traditional: `${formatNumber(traditionalLaborHours)} hrs`,
      airMixing: `${formatNumber(airMixingLaborHours)} hrs`,
      savings: `${formatNumber(savings.labor.laborHoursSaved)} hrs`,
    },
    {
      metric: 'Labor Cost / Harvest',
      traditional: formatCurrency(traditionalLaborHours * inputs.laborRate),
      airMixing: formatCurrency(airMixingLaborHours * inputs.laborRate),
      savings: formatCurrency(savings.labor.laborCostSavings),
    },
    {
      metric: 'Pump Maintenance',
      traditional: formatCurrency(traditionalPumpMaint),
      airMixing: formatCurrency(0),
      savings: formatCurrency(savings.maintenance.maintenanceSavings),
    },
  ];

  return (
    <div className="bg-white rounded-xl p-6 shadow-card border border-border-light">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-border-light">
        <h3 className="font-serif text-lg font-semibold text-charcoal">
          Traditional vs AirMixing
        </h3>
        <button className="text-sm text-burgundy hover:text-burgundy-dark transition-colors">
          Customize benchmarks →
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              <th className="text-left text-xs font-semibold uppercase tracking-wider text-warm-gray py-3 px-4">
                Metric
              </th>
              <th className="text-right text-xs font-semibold uppercase tracking-wider text-warm-gray py-3 px-4">
                Traditional
              </th>
              <th className="text-right text-xs font-semibold uppercase tracking-wider text-warm-gray py-3 px-4">
                AirMixing
              </th>
              <th className="text-right text-xs font-semibold uppercase tracking-wider text-positive py-3 px-4">
                Savings
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index}>
                <td className="py-4 px-4 text-sm font-medium text-charcoal border-t border-border-light">
                  {row.metric}
                </td>
                <td className="py-4 px-4 text-sm text-warm-gray text-right border-t border-border-light tabular-nums">
                  {row.traditional}
                </td>
                <td className="py-4 px-4 text-sm text-warm-gray text-right border-t border-border-light tabular-nums">
                  {row.airMixing}
                </td>
                <td className="py-4 px-4 text-sm font-semibold text-positive text-right border-t border-border-light bg-positive-bg tabular-nums">
                  {row.savings}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
```

**Step 2: Commit**

```bash
git add components/ComparisonTable.tsx
git commit -m "feat: redesign comparison table with luxury styling

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>"
```

---

### Task 11: Update Main Page Layout

**Files:**
- Modify: `app/page.tsx`

**Step 1: Update page with luxury layout and methodology section**

```tsx
// app/page.tsx

'use client';

import { useState, useMemo } from 'react';
import { BasicInputs } from '@/components/BasicInputs';
import { HeroMetrics } from '@/components/HeroMetrics';
import { SavingsChart } from '@/components/SavingsChart';
import { ComparisonTable } from '@/components/ComparisonTable';
import { InvestmentSummary } from '@/components/InvestmentSummary';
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
            <button className="bg-burgundy hover:bg-burgundy-dark text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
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
```

**Step 2: Verify full page renders with luxury styling**

Run: `npm run dev`
Check: Full luxury redesign should be visible

**Step 3: Commit**

```bash
git add app/page.tsx
git commit -m "feat: complete page layout with methodology and PDF button

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>"
```

---

## Phase 3: Credibility Features

### Task 12: Add Scenario Calculations

**Files:**
- Create: `lib/scenarios.ts`

**Step 1: Create scenario calculation functions**

```ts
// lib/scenarios.ts

import { FinancialSummary, AllInputs, AllSavings } from './types';
import { calculateNPV, calculateIRR } from './calculations';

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
```

**Step 2: Commit**

```bash
git add lib/scenarios.ts
git commit -m "feat: add scenario calculations for stress testing

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>"
```

---

### Task 13: Create StressTest Component

**Files:**
- Create: `components/StressTest.tsx`

**Step 1: Create stress test panel component**

```tsx
// components/StressTest.tsx

'use client';

import { useState } from 'react';
import { FinancialSummary, AllInputs } from '@/lib/types';
import { calculateScenarios, ScenarioResult } from '@/lib/scenarios';
import { formatCurrency, formatYears, formatPercent } from '@/lib/formatters';

interface Props {
  financials: FinancialSummary;
  inputs: AllInputs;
}

export function StressTest({ financials, inputs }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedScenario, setSelectedScenario] = useState<'conservative' | 'expected' | 'optimistic'>('expected');

  const scenarios = calculateScenarios(financials, inputs);

  return (
    <div className="bg-cream-dark rounded-xl border border-border-light overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-cream transition-colors"
      >
        <h3 className="font-serif text-lg font-semibold text-charcoal">
          Stress Test Your Assumptions
        </h3>
        <span className={`text-warm-gray transition-transform ${isOpen ? 'rotate-180' : ''}`}>
          ▾
        </span>
      </button>

      {isOpen && (
        <div className="px-6 pb-6 space-y-6">
          {/* Scenario Selector */}
          <div className="space-y-2">
            <p className="text-sm text-warm-gray">Savings Confidence</p>
            <div className="flex items-center gap-2">
              {scenarios.map((scenario, index) => (
                <button
                  key={scenario.name}
                  onClick={() => setSelectedScenario(scenario.name)}
                  className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                    selectedScenario === scenario.name
                      ? 'bg-burgundy text-white'
                      : 'bg-white text-charcoal border border-border-light hover:border-burgundy'
                  }`}
                >
                  {scenario.label}
                </button>
              ))}
            </div>
          </div>

          {/* Scenario Comparison Table */}
          <div className="bg-white rounded-lg border border-border-light overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border-light">
                  <th className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-wider text-warm-gray">
                    Metric
                  </th>
                  {scenarios.map((scenario) => (
                    <th
                      key={scenario.name}
                      className={`py-3 px-4 text-center text-xs font-semibold uppercase tracking-wider ${
                        selectedScenario === scenario.name ? 'text-burgundy bg-burgundy/5' : 'text-warm-gray'
                      }`}
                    >
                      {scenario.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border-light">
                  <td className="py-3 px-4 text-sm text-charcoal">Annual Savings</td>
                  {scenarios.map((scenario) => (
                    <td
                      key={scenario.name}
                      className={`py-3 px-4 text-center text-sm font-semibold tabular-nums ${
                        selectedScenario === scenario.name ? 'text-burgundy bg-burgundy/5' : 'text-charcoal'
                      }`}
                    >
                      {formatCurrency(scenario.annualSavings)}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-border-light">
                  <td className="py-3 px-4 text-sm text-charcoal">Payback</td>
                  {scenarios.map((scenario) => (
                    <td
                      key={scenario.name}
                      className={`py-3 px-4 text-center text-sm font-semibold tabular-nums ${
                        selectedScenario === scenario.name ? 'text-burgundy bg-burgundy/5' : 'text-charcoal'
                      }`}
                    >
                      {formatYears(scenario.paybackYears)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 text-sm text-charcoal">IRR</td>
                  {scenarios.map((scenario) => (
                    <td
                      key={scenario.name}
                      className={`py-3 px-4 text-center text-sm font-semibold tabular-nums ${
                        selectedScenario === scenario.name ? 'text-burgundy bg-burgundy/5' : 'text-charcoal'
                      }`}
                    >
                      {formatPercent(scenario.irr)}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Scenario Descriptions */}
          <div className="text-xs text-warm-gray space-y-1">
            {scenarios.map((scenario) => (
              <p key={scenario.name}>
                <strong className="text-charcoal">{scenario.label}:</strong> {scenario.description}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
```

**Step 2: Export from components/index.ts**

Add to `components/index.ts`:

```ts
export { StressTest } from './StressTest';
```

**Step 3: Commit**

```bash
git add components/StressTest.tsx components/index.ts
git commit -m "feat: add stress test panel with scenario comparison

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>"
```

---

### Task 14: Integrate StressTest into Page

**Files:**
- Modify: `app/page.tsx`

**Step 1: Import and add StressTest component**

Add import:
```tsx
import { StressTest } from '@/components/StressTest';
```

Add component after HeroMetrics:
```tsx
{/* Hero Metrics */}
<HeroMetrics financials={results.financials} />

{/* Stress Test */}
<StressTest financials={results.financials} inputs={inputs} />
```

**Step 2: Verify stress test panel works**

Run: `npm run dev`
Check: Panel should expand/collapse and show three scenarios

**Step 3: Commit**

```bash
git add app/page.tsx
git commit -m "feat: integrate stress test panel into main page

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>"
```

---

## Phase 4: PDF Export

### Task 15: Create PDF Report Component

**Files:**
- Create: `components/PDFReport.tsx`

**Step 1: Create branded PDF document**

```tsx
// components/PDFReport.tsx

'use client';

import { Document, Page, Text, View, StyleSheet, Font } from '@react-pdf/renderer';
import { AllInputs, FinancialSummary, AllSavings } from '@/lib/types';
import { calculateScenarios } from '@/lib/scenarios';

// Register fonts (using system fonts for now)
Font.register({
  family: 'Helvetica',
  src: 'https://fonts.gstatic.com/s/helvetica/v1/helvetica.ttf',
});

const colors = {
  burgundy: '#722F37',
  gold: '#B8860B',
  cream: '#FAF8F5',
  charcoal: '#2D2D2D',
  warmGray: '#6B6B6B',
  positive: '#2D5A3D',
  border: '#E8E4DE',
};

const styles = StyleSheet.create({
  page: {
    backgroundColor: colors.cream,
    padding: 40,
    fontFamily: 'Helvetica',
  },
  header: {
    backgroundColor: colors.burgundy,
    margin: -40,
    marginBottom: 30,
    padding: 30,
    borderBottomWidth: 3,
    borderBottomColor: colors.gold,
  },
  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 10,
    marginTop: 4,
  },
  brand: {
    color: colors.gold,
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 3,
    position: 'absolute',
    right: 30,
    top: 30,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.charcoal,
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  label: {
    fontSize: 10,
    color: colors.warmGray,
  },
  value: {
    fontSize: 10,
    fontWeight: 'bold',
    color: colors.charcoal,
  },
  valuePositive: {
    fontSize: 10,
    fontWeight: 'bold',
    color: colors.positive,
  },
  heroValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.burgundy,
    textAlign: 'center',
    marginVertical: 10,
  },
  heroLabel: {
    fontSize: 9,
    color: colors.warmGray,
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  heroCard: {
    flex: 1,
    backgroundColor: 'white',
    padding: 15,
    marginHorizontal: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  heroRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  scenarioRow: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 6,
    padding: 10,
    marginBottom: 8,
  },
  scenarioLabel: {
    width: 80,
    fontSize: 9,
    fontWeight: 'bold',
    color: colors.charcoal,
  },
  scenarioValue: {
    flex: 1,
    fontSize: 9,
    color: colors.warmGray,
    textAlign: 'center',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.burgundy,
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  footerText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 8,
  },
  methodology: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  methodologyText: {
    fontSize: 9,
    color: colors.warmGray,
    lineHeight: 1.6,
  },
  inputGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  inputItem: {
    width: '50%',
    paddingVertical: 6,
  },
});

interface Props {
  inputs: AllInputs;
  financials: FinancialSummary;
  savings: AllSavings;
}

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);

const formatPercent = (value: number) => `${value.toFixed(1)}%`;
const formatYears = (value: number) => `${value.toFixed(1)} yrs`;

export function PDFReport({ inputs, financials, savings }: Props) {
  const scenarios = calculateScenarios(financials, inputs);
  const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>AirMixing ROI Analysis</Text>
          <Text style={styles.headerSubtitle}>Generated: {date}</Text>
          <Text style={styles.brand}>PARSEC</Text>
        </View>

        {/* Winery Profile */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Winery Profile</Text>
          <View style={styles.inputGrid}>
            <View style={styles.inputItem}>
              <Text style={styles.label}>{inputs.tankCount} Tanks</Text>
            </View>
            <View style={styles.inputItem}>
              <Text style={styles.label}>{inputs.tankCapacity} hL capacity</Text>
            </View>
            <View style={styles.inputItem}>
              <Text style={styles.label}>{inputs.fermentsPerTank} ferments/tank</Text>
            </View>
            <View style={styles.inputItem}>
              <Text style={styles.label}>${inputs.electricityRate}/kWh</Text>
            </View>
          </View>
        </View>

        {/* Hero Metrics */}
        <View style={styles.heroRow}>
          <View style={styles.heroCard}>
            <Text style={styles.heroLabel}>Annual Savings</Text>
            <Text style={styles.heroValue}>{formatCurrency(financials.totalAnnualSavings)}</Text>
          </View>
          <View style={styles.heroCard}>
            <Text style={styles.heroLabel}>Payback Period</Text>
            <Text style={[styles.heroValue, { color: colors.charcoal }]}>{formatYears(financials.simplePayback)}</Text>
          </View>
          <View style={styles.heroCard}>
            <Text style={styles.heroLabel}>IRR</Text>
            <Text style={[styles.heroValue, { color: colors.positive }]}>{formatPercent(financials.irr)}</Text>
          </View>
        </View>

        {/* Investment Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Investment Summary</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Total Investment</Text>
            <Text style={styles.value}>{formatCurrency(financials.totalCapex)}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Annual Savings</Text>
            <Text style={styles.valuePositive}>{formatCurrency(financials.totalAnnualSavings)}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>NPV ({inputs.systemLife} years)</Text>
            <Text style={styles.valuePositive}>{formatCurrency(financials.npv)}</Text>
          </View>
        </View>

        {/* Scenario Analysis */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Scenario Analysis</Text>
          {scenarios.map((scenario) => (
            <View key={scenario.name} style={styles.scenarioRow}>
              <Text style={styles.scenarioLabel}>{scenario.label}</Text>
              <Text style={styles.scenarioValue}>{formatCurrency(scenario.annualSavings)}/yr</Text>
              <Text style={styles.scenarioValue}>{formatYears(scenario.paybackYears)} payback</Text>
              <Text style={styles.scenarioValue}>{formatPercent(scenario.irr)} IRR</Text>
            </View>
          ))}
        </View>

        {/* Methodology */}
        <View style={styles.methodology}>
          <Text style={styles.sectionTitle}>Methodology</Text>
          <Text style={styles.methodologyText}>
            Calculations based on Ferrara et al. (2024), Sustainability.{'\n'}
            DOI: 10.3390/su16114360
          </Text>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Parsec S.r.l. | parsec.wine</Text>
          <Text style={styles.footerText}>Estimates may vary. Contact Parsec for detailed analysis.</Text>
        </View>
      </Page>
    </Document>
  );
}
```

**Step 2: Commit**

```bash
git add components/PDFReport.tsx
git commit -m "feat: create branded PDF report component

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>"
```

---

### Task 16: Add PDF Download Functionality

**Files:**
- Modify: `app/page.tsx`
- Update exports: `components/index.ts`

**Step 1: Add PDF download handler**

Add imports to `app/page.tsx`:
```tsx
import { pdf } from '@react-pdf/renderer';
import { PDFReport } from '@/components/PDFReport';
```

Add download handler before return statement:
```tsx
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
```

Update button:
```tsx
<button
  onClick={handleExportPDF}
  className="bg-burgundy hover:bg-burgundy-dark text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
>
```

**Step 2: Export PDFReport from components/index.ts**

```ts
export { PDFReport } from './PDFReport';
```

**Step 3: Verify PDF downloads**

Run: `npm run dev`
Check: Click export button, PDF should download

**Step 4: Commit**

```bash
git add app/page.tsx components/index.ts
git commit -m "feat: add PDF export functionality

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>"
```

---

## Phase 5: Final Polish

### Task 17: Add Number Animation Hook

**Files:**
- Create: `lib/useAnimatedNumber.ts`

**Step 1: Create animation hook**

```ts
// lib/useAnimatedNumber.ts

import { useState, useEffect, useRef } from 'react';

export function useAnimatedNumber(value: number, duration: number = 400): number {
  const [displayValue, setDisplayValue] = useState(value);
  const previousValue = useRef(value);
  const animationRef = useRef<number>();

  useEffect(() => {
    const startValue = previousValue.current;
    const endValue = value;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out curve
      const easeOut = 1 - Math.pow(1 - progress, 3);

      const currentValue = startValue + (endValue - startValue) * easeOut;
      setDisplayValue(currentValue);

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        previousValue.current = endValue;
      }
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [value, duration]);

  return displayValue;
}
```

**Step 2: Commit**

```bash
git add lib/useAnimatedNumber.ts
git commit -m "feat: add useAnimatedNumber hook for smooth transitions

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>"
```

---

### Task 18: Apply Animation to HeroMetrics

**Files:**
- Modify: `components/HeroMetrics.tsx`

**Step 1: Add animated numbers to hero cards**

Add import:
```tsx
import { useAnimatedNumber } from '@/lib/useAnimatedNumber';
```

Update component to use animated values:
```tsx
export function HeroMetrics({ financials }: Props) {
  const animatedSavings = useAnimatedNumber(financials.totalAnnualSavings);
  const animatedPayback = useAnimatedNumber(financials.simplePayback);
  const animatedIRR = useAnimatedNumber(financials.irr);

  return (
    // ... update to use animatedSavings, animatedPayback, animatedIRR
  );
}
```

**Step 2: Commit**

```bash
git add components/HeroMetrics.tsx
git commit -m "feat: add smooth number animations to hero metrics

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>"
```

---

### Task 19: Final Integration Test

**Step 1: Run full application test**

```bash
npm run dev
```

**Step 2: Manual verification checklist**

- [ ] Header shows burgundy gradient with gold accent
- [ ] Inputs have cream background, burgundy focus states
- [ ] Hero metrics animate when values change
- [ ] Stress test panel expands/collapses
- [ ] Methodology section shows research citation
- [ ] PDF downloads with correct formatting
- [ ] All text uses correct fonts (serif headings, sans body)
- [ ] Background has subtle paper texture

**Step 3: Final commit**

```bash
git add -A
git commit -m "feat: complete luxury redesign with credibility features

- Luxury visual system (burgundy, gold, cream, Playfair Display)
- Formula transparency hooks (View formulas buttons)
- Stress test panel with scenario comparison
- Branded PDF export
- Smooth number animations
- Paper texture background

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>"
```

---

## Summary

| Phase | Tasks | Description |
|-------|-------|-------------|
| 1 | 1-4 | Design foundation (fonts, tokens, Tailwind, globals) |
| 2 | 5-11 | Component redesigns (header, hero, inputs, charts, table) |
| 3 | 12-14 | Credibility features (scenarios, stress test) |
| 4 | 15-16 | PDF export |
| 5 | 17-19 | Polish and animation |

**Total: 19 tasks**

Each task is 2-5 minutes, testable independently, with atomic commits.
