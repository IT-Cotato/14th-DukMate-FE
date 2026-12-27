import type { RecognizedExpense } from '@/types/recognized-expense';

/** 캡처 한 장에서 읽은 내역. 자동 분류 2건, 미분류 1건, 중복 의심 1건. 중복 의심은 12월 7일 '학식 점심'과 겹칩니다. */
export const mockRecognizedExpenses: RecognizedExpense[] = [
  {
    id: 1,
    date: '2026-12-10',
    name: '굿즈샵',
    amount: 32000,
    type: 'FANDOM',
    category: 'GOODS',
    paymentMethod: 'CARD',
    isDuplicate: false,
    original: { date: '2026-12-10', name: '굿즈샵', amount: 32000 },
  },
  {
    id: 2,
    date: '2026-12-10',
    name: '커피 홍대점',
    amount: 2000,
    type: 'LIVING',
    category: 'FOOD',
    paymentMethod: 'CARD',
    isDuplicate: false,
    original: { date: '2026-12-10', name: '커피 홍대점', amount: 2000 },
  },
  {
    id: 3,
    date: '2026-12-09',
    name: '편의점 국민대점',
    amount: 4500,
    type: null,
    category: null,
    paymentMethod: 'CARD',
    isDuplicate: false,
    original: { date: '2026-12-09', name: '편의점 국민대점', amount: 4500 },
  },
  {
    id: 4,
    date: '2026-12-07',
    name: '학생식당',
    amount: 4000,
    type: 'LIVING',
    category: 'FOOD',
    paymentMethod: 'CARD',
    isDuplicate: true,
    original: { date: '2026-12-07', name: '학생식당', amount: 4000 },
  },
];
