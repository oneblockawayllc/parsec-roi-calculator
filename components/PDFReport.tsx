// components/PDFReport.tsx

'use client';

import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { AllInputs, FinancialSummary, AllSavings } from '@/lib/types';
import { calculateScenarios } from '@/lib/scenarios';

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
