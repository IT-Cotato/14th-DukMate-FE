import type { Budget } from '@/types/budget';
import type { Expense } from '@/types/expense';
import type { PlannedExpense } from '@/types/planned-expense';

import { getMonth } from './date';
import { getMonthlyTotals, sumByType } from './expense';

export interface BudgetStatus {
  /** 기본 예산 + 이월한 금액 */
  budget: number;
  /** 실제 지출 */
  used: number;
  /** 예산 사용률(%). 예산을 넘기면 100보다 큽니다. */
  usageRate: number;
  /** 남은 금액 = 예산 − 실제 지출 */
  remaining: number;
  /** 예정 소비 = 오늘부터 말일까지 예정 지출 */
  planned: number;
  /** 월말 예상 잔액 = 예산 − 실제 지출 − 예정 소비. 음수면 '예산 부족 예상' */
  expectedBalance: number;
}

export interface BudgetSummary {
  living: BudgetStatus;
  fandom: BudgetStatus;
  total: BudgetStatus;
}

function getUsageRate(used: number, budget: number): number {
  // 예산은 0원도 입력할 수 있어서 0으로 나누지 않게 합니다.
  if (budget === 0) return used > 0 ? 101 : 0;
  const rate = Math.round((used / budget) * 100);
  // 100%는 딱 맞게 썼을 때만 나오게 합니다. 반올림 때문에 남았거나 넘긴 것이 100%로 보이지 않습니다.
  if (used < budget) return Math.min(rate, 99);
  if (used > budget) return Math.max(rate, 101);
  return rate;
}

function getStatus(budget: number, used: number, planned: number): BudgetStatus {
  const remaining = budget - used;
  return {
    budget,
    used,
    usageRate: getUsageRate(used, budget),
    remaining,
    planned,
    expectedBalance: remaining - planned,
  };
}

/**
 * 예산이 속한 달의 사용 현황을 계산합니다.
 * 지난달이면 예정 소비가 0이고, 다음 달이면 그달 1일부터의 예정 지출을 모두 더합니다.
 */
export function getBudgetSummary(
  budget: Budget,
  expenses: Expense[],
  plannedExpenses: PlannedExpense[],
  today: string,
): BudgetSummary {
  const used = getMonthlyTotals(expenses, budget.month);
  const planned = sumByType(
    plannedExpenses.filter(({ date }) => getMonth(date) === budget.month && date >= today),
  );

  const { carriedOver } = budget;
  return {
    living: getStatus(budget.living + carriedOver.living, used.living, planned.living),
    fandom: getStatus(budget.fandom + carriedOver.fandom, used.fandom, planned.fandom),
    total: getStatus(
      budget.total + carriedOver.living + carriedOver.fandom,
      used.total,
      planned.total,
    ),
  };
}
