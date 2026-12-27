import type { Budget } from '@/types/budget';
import type { Expense } from '@/types/expense';
import type {
  ConcertSearchResult,
  FanEvent,
  PlannedExpense,
  Subscription,
} from '@/types/planned-expense';

/** 목 데이터에서 '오늘'로 쓰는 날짜. 실제 날짜를 쓰면 달이 바뀔 때 화면이 비어 버립니다. */
export const MOCK_TODAY = '2026-12-10';

export const mockBudgets: Budget[] = [
  {
    month: '2026-10',
    total: 800000,
    living: 500000,
    fandom: 300000,
    carriedOver: { living: 0, fandom: 0 },
  },
  {
    month: '2026-11',
    total: 800000,
    living: 500000,
    fandom: 300000,
    carriedOver: { living: 0, fandom: 0 },
  },
  {
    month: '2026-12',
    total: 800000,
    living: 500000,
    fandom: 300000,
    carriedOver: { living: 0, fandom: 0 },
  },
];

// prettier-ignore
export const mockExpenses: Expense[] = [
  // 10월: 생활비 62,000원 + 덕질비 93,000원
  { id: 14, date: '2026-10-05', name: '별빛소녀 가을 콘서트 티켓', type: 'FANDOM', category: 'TICKET', amount: 60000, paymentMethod: null },
  { id: 15, date: '2026-10-08', name: '김치찌개', type: 'LIVING', category: 'FOOD', amount: 7000, paymentMethod: 'CARD' },
  { id: 16, date: '2026-10-10', name: '포토카드 1차', type: 'FANDOM', category: 'GOODS', amount: 12000, paymentMethod: null },
  { id: 17, date: '2026-10-17', name: '포토카드 2차', type: 'FANDOM', category: 'GOODS', amount: 9000, paymentMethod: null },
  { id: 18, date: '2026-10-25', name: '통신비', type: 'LIVING', category: 'SUBSCRIPTION', amount: 55000, paymentMethod: 'CARD' },
  { id: 19, date: '2026-10-28', name: '아크릴 키링', type: 'FANDOM', category: 'GOODS', amount: 12000, paymentMethod: null },
  // 11월: 생활비 64,000원 + 덕질비 82,000원
  { id: 1, date: '2026-11-06', name: '미니 앨범', type: 'FANDOM', category: 'ALBUM', amount: 42000, paymentMethod: 'CARD' },
  { id: 2, date: '2026-11-11', name: '분식', type: 'LIVING', category: 'FOOD', amount: 9000, paymentMethod: 'CASH' },
  { id: 3, date: '2026-11-15', name: '버블', type: 'FANDOM', category: 'SUBSCRIPTION', amount: 5000, paymentMethod: null },
  { id: 4, date: '2026-11-21', name: '인형 키링', type: 'FANDOM', category: 'GOODS', amount: 35000, paymentMethod: 'TRANSFER' },
  { id: 5, date: '2026-11-25', name: '통신비', type: 'LIVING', category: 'SUBSCRIPTION', amount: 55000, paymentMethod: 'CARD' },
  // 12월: 생활비 52,000원 + 덕질비 112,000원
  { id: 6, date: '2026-12-01', name: '김밥', type: 'LIVING', category: 'FOOD', amount: 8000, paymentMethod: 'CARD' },
  { id: 7, date: '2026-12-02', name: '생필품', type: 'LIVING', category: 'ETC', amount: 12000, paymentMethod: 'CARD' },
  { id: 8, date: '2026-12-03', name: '포토카드 세트', type: 'FANDOM', category: 'GOODS', amount: 48000, paymentMethod: 'TRANSFER' },
  { id: 9, date: '2026-12-04', name: '버스', type: 'LIVING', category: 'TRANSPORT', amount: 6000, paymentMethod: 'CARD' },
  { id: 10, date: '2026-12-05', name: '택시', type: 'LIVING', category: 'TRANSPORT', amount: 9000, paymentMethod: 'CARD' },
  { id: 11, date: '2026-12-07', name: '앨범 사전예약', type: 'FANDOM', category: 'ALBUM', amount: 64000, paymentMethod: 'CARD' },
  { id: 12, date: '2026-12-07', name: '학식 점심', type: 'LIVING', category: 'FOOD', amount: 4000, paymentMethod: 'CASH' },
  { id: 13, date: '2026-12-09', name: '저녁 약속', type: 'LIVING', category: 'FOOD', amount: 13000, paymentMethod: 'CARD' },
];

export const mockEvents: FanEvent[] = [
  {
    id: 1,
    kind: 'CONCERT',
    name: '별빛소녀 연말 콘서트',
    place: '올림픽홀',
    posterUrl: null,
    seat: '스탠딩석',
    ticketPrice: 154000,
    viewings: [{ date: '2026-12-26', ticketCount: 1 }],
  },
  {
    id: 2,
    kind: 'CONCERT',
    name: '별빛소녀 팬미팅',
    place: '블루스퀘어',
    posterUrl: null,
    seat: 'R석',
    ticketPrice: 99000,
    viewings: [
      { date: '2027-01-23', ticketCount: 1 },
      { date: '2027-01-24', ticketCount: 1 },
    ],
  },
  {
    id: 4,
    kind: 'CONCERT',
    name: '별빛소녀 가을 콘서트',
    place: '블루스퀘어',
    posterUrl: null,
    seat: '지정석',
    ticketPrice: 60000,
    viewings: [{ date: '2026-10-24', ticketCount: 1 }],
  },
  { id: 3, kind: 'OFFLINE', name: '별빛소녀 팬 사인회' },
];

export const mockConcertSearchResults: ConcertSearchResult[] = [
  {
    id: 1,
    name: '별빛소녀 연말 콘서트',
    place: '올림픽홀',
    posterUrl: null,
    startDate: '2026-12-25',
    endDate: '2026-12-27',
    category: '콘서트',
    ticketingDate: '2026-12-14',
    seats: [
      { name: '스탠딩석', price: 154000 },
      { name: '지정석', price: 132000 },
    ],
  },
  {
    id: 2,
    name: '별빛소녀 팬미팅',
    place: '블루스퀘어',
    posterUrl: null,
    startDate: '2027-01-23',
    endDate: '2027-01-24',
    category: '팬미팅',
    ticketingDate: null,
    seats: [{ name: 'R석', price: 99000 }],
  },
];

export const mockSubscriptions: Subscription[] = [
  {
    id: 1,
    name: '버블',
    type: 'FANDOM',
    amount: 5000,
    dayOfMonth: 15,
    endDate: null,
    paymentMethod: null,
  },
  {
    id: 2,
    name: '통신비',
    type: 'LIVING',
    amount: 55000,
    dayOfMonth: 25,
    endDate: null,
    paymentMethod: 'CARD',
  },
];

// prettier-ignore
export const mockPlannedExpenses: PlannedExpense[] = [
  // 12월: 생활비 55,000원 + 덕질비 259,000원
  { id: 1, date: '2026-12-14', name: '별빛소녀 연말 콘서트 티켓', type: 'FANDOM', category: 'TICKET', amount: 154000, kind: 'TICKET', eventId: 1, subscriptionId: null },
  { id: 2, date: '2026-12-15', name: '버블', type: 'FANDOM', category: 'SUBSCRIPTION', amount: 5000, kind: 'SUBSCRIPTION', eventId: null, subscriptionId: 1 },
  { id: 3, date: '2026-12-18', name: '응원봉 ver.2', type: 'FANDOM', category: 'GOODS', amount: 40000, kind: 'GOODS', eventId: null, subscriptionId: null },
  { id: 4, date: '2026-12-25', name: '통신비', type: 'LIVING', category: 'SUBSCRIPTION', amount: 55000, kind: 'SUBSCRIPTION', eventId: null, subscriptionId: 2 },
  { id: 5, date: '2026-12-26', name: '교통', type: 'FANDOM', category: 'TRANSPORT', amount: 15000, kind: 'EXTRA_COST', eventId: 1, subscriptionId: null },
  { id: 6, date: '2026-12-26', name: '식사', type: 'FANDOM', category: 'FOOD', amount: 25000, kind: 'EXTRA_COST', eventId: 1, subscriptionId: null },
  { id: 7, date: '2026-12-28', name: '포카', type: 'FANDOM', category: 'GOODS', amount: 20000, kind: 'GOODS', eventId: null, subscriptionId: null },
  // 1월: 생활비 55,000원 + 덕질비 453,000원 (팬 사인회 250,000원 포함)
  { id: 8, date: '2027-01-08', name: '별빛소녀 팬미팅 티켓', type: 'FANDOM', category: 'TICKET', amount: 198000, kind: 'TICKET', eventId: 2, subscriptionId: null },
  { id: 9, date: '2027-01-15', name: '버블', type: 'FANDOM', category: 'SUBSCRIPTION', amount: 5000, kind: 'SUBSCRIPTION', eventId: null, subscriptionId: 1 },
  { id: 11, date: '2027-01-16', name: '별빛소녀 팬 사인회', type: 'FANDOM', category: 'TICKET', amount: 150000, kind: 'EVENT', eventId: 3, subscriptionId: null },
  { id: 12, date: '2027-01-16', name: '교통', type: 'FANDOM', category: 'TRANSPORT', amount: 30000, kind: 'EXTRA_COST', eventId: 3, subscriptionId: null },
  { id: 13, date: '2027-01-16', name: '식사', type: 'FANDOM', category: 'FOOD', amount: 20000, kind: 'EXTRA_COST', eventId: 3, subscriptionId: null },
  { id: 14, date: '2027-01-16', name: '숙소', type: 'FANDOM', category: 'ETC', amount: 50000, kind: 'EXTRA_COST', eventId: 3, subscriptionId: null },
  { id: 10, date: '2027-01-25', name: '통신비', type: 'LIVING', category: 'SUBSCRIPTION', amount: 55000, kind: 'SUBSCRIPTION', eventId: null, subscriptionId: 2 },
];
