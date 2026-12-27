import type { ExpenseCategory } from './expense';
import type { CollectionCategory } from './goods';

/** 월간 덕질 결산. 다음 달 1일에 열립니다. */
export interface MonthlyReport {
  /** 'YYYY-MM' */
  month: string;
  /** 만족도를 남긴 굿즈 수. 0이면 굿즈 만족도 항목을 숨깁니다. */
  ratedCount: number;
  /** 그중 '만족해요'를 고른 수 */
  satisfiedCount: number;
  /** 가장 많이 모은 굿즈 종류 */
  topCollectionCategory: CollectionCategory | null;
  /** 다녀온 콘서트 수 */
  concertCount: number;
  /** 가장 많이 쓴 덕질비 카테고리 */
  topExpenseCategory: ExpenseCategory | null;
  /** 이번 달 덕질비. '금액 표시'를 체크했을 때만 보여 줍니다. */
  fandomTotal: number;
  /** 지난달 대비 덕질비 증감(%). 12% 줄었으면 -12, 지난달 결산이 없으면 null */
  fandomChangeRate: number | null;
  /** 아직 열어 보지 않은 결산이면 true ('NEW' 표시) */
  isNew: boolean;
}
