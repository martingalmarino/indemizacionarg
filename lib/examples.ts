import { calculateIndemnization } from './calc';
import type { CalculationInput } from './types';

export const EXAMPLE_SIN_CAUSA: CalculationInput = {
  startDate: '2020-01-15',
  endDate: '2026-02-15',
  bestMonthlySalary: 1_500_000,
  dismissalType: 'without_cause',
  preavisoGiven: false,
  includeVariableConcepts: true,
  applyReform2026: false,
};

export const EXAMPLE_SIN_CAUSA_REFORM: CalculationInput = {
  ...EXAMPLE_SIN_CAUSA,
  applyReform2026: true,
};

export const EXAMPLE_CORTA_ANTIGUEDAD: CalculationInput = {
  startDate: '2023-03-01',
  endDate: '2026-08-20',
  bestMonthlySalary: 800_000,
  dismissalType: 'without_cause',
  preavisoGiven: false,
  includeVariableConcepts: true,
  applyReform2026: false,
};

export const EXAMPLE_CON_PREAVISO: CalculationInput = {
  startDate: '2018-06-01',
  endDate: '2026-04-30',
  bestMonthlySalary: 1_200_000,
  dismissalType: 'without_cause',
  preavisoGiven: true,
  includeVariableConcepts: true,
  applyReform2026: false,
};

export const EXAMPLE_RENUNCIA: CalculationInput = {
  startDate: '2019-04-10',
  endDate: '2026-06-30',
  bestMonthlySalary: 950_000,
  dismissalType: 'resignation',
  preavisoGiven: false,
  includeVariableConcepts: true,
  applyReform2026: false,
};

export const EXAMPLE_CON_CAUSA: CalculationInput = {
  startDate: '2021-09-01',
  endDate: '2026-03-10',
  bestMonthlySalary: 1_100_000,
  dismissalType: 'with_cause',
  preavisoGiven: false,
  includeVariableConcepts: true,
  applyReform2026: false,
};

export function runExample(input: CalculationInput) {
  return calculateIndemnization(input);
}
