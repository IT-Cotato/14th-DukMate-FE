import type { FriendVote } from '@/types/friend-vote';
import { getMonth } from '@/utils/date';

import {
  mockCollection,
  mockFavoriteOptions,
  mockFavorites,
  mockFriendVote,
  mockWishes,
} from './goods';
import {
  MOCK_TODAY,
  mockBudgets,
  mockEvents,
  mockConcertSearchResults,
  mockExpenses,
  mockPlannedExpenses,
  mockSubscriptions,
} from './ledger';
import { mockMonthlyReports } from './monthly-report';
import { mockRecognizedExpenses } from './recognized-expense';
import { mockUser } from './user';

export { mockFriendVoteWithoutVotes } from './goods';
export { MOCK_TODAY } from './ledger';

/** 기록이 있는 사용자 */
export const mockData = {
  user: mockUser,
  budgets: mockBudgets,
  expenses: mockExpenses,
  plannedExpenses: mockPlannedExpenses,
  events: mockEvents,
  concertSearchResults: mockConcertSearchResults,
  subscriptions: mockSubscriptions,
  favoriteOptions: mockFavoriteOptions,
  favorites: mockFavorites,
  wishes: mockWishes,
  collection: mockCollection,
  /** 친구에게 공유한 적이 없으면 null */
  friendVote: mockFriendVote as FriendVote | null,
  recognizedExpenses: mockRecognizedExpenses,
  monthlyReports: mockMonthlyReports,
};

/** 온보딩만 끝내고 기록이 하나도 없는 사용자. 빈 화면을 확인할 때 mockData 대신 씁니다. */
export const emptyMockData: typeof mockData = {
  user: mockUser,
  budgets: mockBudgets.filter(({ month }) => month === getMonth(MOCK_TODAY)),
  expenses: [],
  plannedExpenses: [],
  events: [],
  concertSearchResults: [],
  subscriptions: [],
  favoriteOptions: mockFavoriteOptions,
  favorites: [],
  wishes: [],
  collection: [],
  friendVote: null,
  recognizedExpenses: [],
  monthlyReports: [],
};
