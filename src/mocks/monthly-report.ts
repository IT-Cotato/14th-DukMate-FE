import type { MonthlyReport } from '@/types/monthly-report';

export const mockMonthlyReports: MonthlyReport[] = [
  {
    month: '2026-11',
    ratedCount: 2,
    satisfiedCount: 1,
    topCollectionCategory: 'ALBUM',
    concertCount: 0,
    topExpenseCategory: 'ALBUM',
    fandomTotal: 82000,
    fandomChangeRate: -12,
    isNew: true,
  },
  {
    month: '2026-10',
    ratedCount: 3,
    satisfiedCount: 2,
    topCollectionCategory: 'PHOTOCARD',
    concertCount: 1,
    topExpenseCategory: 'TICKET',
    fandomTotal: 93000,
    fandomChangeRate: null,
    isNew: false,
  },
];
