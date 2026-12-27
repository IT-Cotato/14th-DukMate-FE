import type { Expense, ExpenseCategory, ExpenseType } from '@/types/expense';

import { getFirstDate, getMonth } from './date';

export interface ExpenseTotals {
  living: number;
  fandom: number;
  total: number;
}

/** 생활비 · 덕질비 · 전체 합계. 실제 지출과 예정 지출에 모두 쓸 수 있습니다. */
export function sumByType(items: { type: ExpenseType; amount: number }[]): ExpenseTotals {
  const totals: ExpenseTotals = { living: 0, fandom: 0, total: 0 };
  for (const { type, amount } of items) {
    if (type === 'LIVING') totals.living += amount;
    else totals.fandom += amount;
    totals.total += amount;
  }
  return totals;
}

/** 그달 1일 ~ 말일 지출 합계 */
export function getMonthlyTotals(expenses: Expense[], month: string): ExpenseTotals {
  return sumByType(expenses.filter((expense) => getMonth(expense.date) === month));
}

/** 달력 칸에 표시할 날짜별 합계. 지출이 없는 날은 들어 있지 않습니다. */
export function getDailyTotals(
  expenses: Expense[],
  month: string,
): Partial<Record<string, ExpenseTotals>> {
  const expensesByDate: Record<string, Expense[]> = {};
  for (const expense of expenses) {
    if (getMonth(expense.date) !== month) continue;
    (expensesByDate[expense.date] ??= []).push(expense);
  }
  return Object.fromEntries(
    Object.entries(expensesByDate).map(([date, items]) => [date, sumByType(items)]),
  );
}

/** 날짜 상세의 누적 지출. 그달 1일부터 선택한 날짜까지 더합니다. */
export function getCumulativeTotals(expenses: Expense[], date: string): ExpenseTotals {
  const firstDate = getFirstDate(getMonth(date));
  return sumByType(expenses.filter((expense) => expense.date >= firstDate && expense.date <= date));
}

export interface CategoryTotal {
  type: ExpenseType;
  category: ExpenseCategory;
  amount: number;
  /** 넘겨받은 지출 전체에서 차지하는 비중(%) */
  ratio: number;
}

/** 소비 통계의 카테고리 비중. 금액이 큰 순서이고, 같은 카테고리라도 생활비와 덕질비는 나눕니다. */
export function getCategoryTotals(expenses: Expense[]): CategoryTotal[] {
  const { total } = sumByType(expenses);
  const totals: CategoryTotal[] = [];
  for (const { type, category, amount } of expenses) {
    const found = totals.find((item) => item.type === type && item.category === category);
    if (found) found.amount += amount;
    else totals.push({ type, category, amount, ratio: 0 });
  }
  return totals
    .map((item) => ({ ...item, ratio: total > 0 ? Math.round((item.amount / total) * 100) : 0 }))
    .sort((a, b) => b.amount - a.amount);
}
