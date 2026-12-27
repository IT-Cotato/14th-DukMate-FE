import type { ExpenseCategory, ExpenseType, PaymentMethod } from './expense';

/** 티켓팅 | 관심 일정(굿즈 · 대면 행사 · 기타) | 구독 | 부대비용 */
export type PlannedExpenseKind =
  'TICKET' | 'GOODS' | 'EVENT' | 'ETC' | 'SUBSCRIPTION' | 'EXTRA_COST';

/**
 * 예정 지출. 실제 지출로 바뀐 항목은 이 목록에서 빠지고 Expense로 옮겨집니다.
 * 부대비용(EXTRA_COST)은 자동으로 바뀌지 않고, 당일에 실제 금액을 입력해야 기록됩니다.
 */
export interface PlannedExpense {
  id: number;
  /** 'YYYY-MM-DD'. 티켓은 관람일이 아니라 티켓팅 날짜(결제일) */
  date: string;
  name: string;
  type: ExpenseType;
  category: ExpenseCategory;
  amount: number;
  kind: PlannedExpenseKind;
  /** 티켓과 부대비용이 속한 행사(콘서트 · 대면 행사). 같은 행사의 돈은 번호가 같습니다. */
  eventId: number | null;
  /** 구독에서 만들어진 예정 지출이면 그 구독 */
  subscriptionId: number | null;
}

/** 공연 검색 결과 */
export interface ConcertSearchResult {
  id: number;
  name: string;
  place: string;
  posterUrl: string | null;
  /** 공연 기간 'YYYY-MM-DD' */
  startDate: string;
  endDate: string;
  /** 검색 화면의 카테고리 칩. 공연 API를 연결할 때 정해진 값으로 바꿉니다. */
  category: string;
  /** 티켓팅 날짜(결제일). 공연 API에 없으면 null이고 직접 입력합니다. */
  ticketingDate: string | null;
  /** 좌석을 고르면 가격을 자동으로 채웁니다. */
  seats: { name: string; price: number }[];
}

/** 공연 불러오기로 담은 콘서트. 관람일마다 달력에 '콘서트!'로 표시합니다. */
export interface Concert {
  id: number;
  kind: 'CONCERT';
  name: string;
  place: string;
  posterUrl: string | null;
  seat: string;
  /** 티켓 1장 가격 */
  ticketPrice: number;
  viewings: { date: string; ticketCount: number }[];
}

/** 관심 일정에 직접 적은 대면 행사 (팬미팅 · 생일카페 등) */
export interface OfflineEvent {
  id: number;
  kind: 'OFFLINE';
  name: string;
}

/** 부대비용을 함께 계산하는 행사. 콘서트와 대면 행사는 id가 겹치지 않습니다. */
export type FanEvent = Concert | OfflineEvent;

/** 매달 반복되는 지출 */
export interface Subscription {
  id: number;
  name: string;
  type: ExpenseType;
  amount: number;
  /** 매월 결제일(1~31). 그 날짜가 없는 달은 말일에 결제합니다. */
  dayOfMonth: number;
  /** 'YYYY-MM-DD'. 해지할 때까지 반복하면 null */
  endDate: string | null;
  /** 입력받지 않은 구독은 null */
  paymentMethod: PaymentMethod | null;
}
