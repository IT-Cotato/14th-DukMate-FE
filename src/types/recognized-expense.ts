import type { ExpenseCategory, ExpenseType, PaymentMethod } from './expense';

/** 카드 내역 캡처나 카드 문자에서 읽은 내역 한 건. 저장하면 Expense가 됩니다. */
export interface RecognizedExpense {
  id: number;
  /** 'YYYY-MM-DD' */
  date: string;
  /** 품명. 처음에는 가맹점 이름이 들어갑니다. */
  name: string;
  amount: number;
  /** 자동 분류에 실패하면 type과 category가 null이고 '미분류 · 선택 필요'로 표시합니다. */
  type: ExpenseType | null;
  category: ExpenseCategory | null;
  paymentMethod: PaymentMethod;
  /** 이미 등록된 지출과 같아 보이면 true. 기본 체크를 해제합니다. */
  isDuplicate: boolean;
  /** 수정 화면에 함께 보여 주는, 처음 인식된 값 */
  original: { date: string; name: string; amount: number };
}
