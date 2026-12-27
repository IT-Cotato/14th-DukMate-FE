/** 생활비 | 덕질비 */
export type ExpenseType = 'LIVING' | 'FANDOM';

/** 굿즈 · 앨범 · 티켓 · 교통 · 식비 · 구독 · 기타 */
export type ExpenseCategory =
  'GOODS' | 'ALBUM' | 'TICKET' | 'TRANSPORT' | 'FOOD' | 'SUBSCRIPTION' | 'ETC';

/** 현금 | 카드 | 계좌이체 */
export type PaymentMethod = 'CASH' | 'CARD' | 'TRANSFER';

/** 실제 지출 */
export interface Expense {
  id: number;
  /** 'YYYY-MM-DD' */
  date: string;
  /** 품명 */
  name: string;
  type: ExpenseType;
  category: ExpenseCategory;
  /** 원 단위 */
  amount: number;
  /** 예정 지출 자동 전환이나 구매 확정처럼 지출 방법을 입력받지 않은 지출은 null */
  paymentMethod: PaymentMethod | null;
}
