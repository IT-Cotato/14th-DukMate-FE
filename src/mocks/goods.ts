import type { Favorite, FavoriteOption } from '@/types/favorite';
import type { FriendVote } from '@/types/friend-vote';
import type { CollectionItem, Wish } from '@/types/goods';

// 장르 칩마다 목록이 바뀌는지 볼 수 있게 장르별로 둡니다. '그 외'는 비어 있을 때를 확인하는 용도입니다.
export const mockFavoriteOptions: FavoriteOption[] = [
  { id: 1, name: '별빛소녀', genre: 'IDOL', imageUrl: null },
  { id: 2, name: '문라이트', genre: 'IDOL', imageUrl: null },
  { id: 3, name: '윤서하', genre: 'ACTOR', imageUrl: null },
  { id: 4, name: '한강 웨일즈', genre: 'ATHLETE', imageUrl: null },
  { id: 5, name: '몽글이', genre: 'CHARACTER', imageUrl: null },
  { id: 6, name: '달토끼 탐정단', genre: 'ANIME', imageUrl: null },
];

// prettier-ignore
export const mockFavorites: Favorite[] = [
  { id: 1, name: '별빛소녀', genre: 'IDOL', imageUrl: null, members: ['하린'], startDate: '2023-03-14', isMain: true },
  { id: 2, name: '달토끼 탐정단', genre: 'ANIME', imageUrl: null, members: [], startDate: null, isMain: false },
];

// 본진 5개(총 182,000원)와 본진 외 1개. 6개라서 월드컵 부전승(2개)도 확인할 수 있습니다.
// prettier-ignore
export const mockWishes: Wish[] = [
  { id: 1, rank: 1, name: '응원봉 ver.2', price: 40000, category: 'GOODS', imageUrl: null, productUrl: 'https://example.com/lightstick', plannedDate: '2026-12-18', concern: '콘서트 때 쓸 것 같은데 1년에 한두 번…', favoriteId: 1 },
  { id: 2, rank: 2, name: '포토카드 세트', price: 25000, category: 'GOODS', imageUrl: null, productUrl: null, plannedDate: '2026-12-28', concern: '최애 멤버 포카가 많아서 갖고 싶어', favoriteId: 1 },
  { id: 3, rank: 3, name: '인형 키링', price: 35000, category: 'GOODS', imageUrl: null, productUrl: 'https://example.com/keyring', plannedDate: '2027-01-14', concern: '너무 귀여운데 키링이 이미 있음', favoriteId: 1 },
  { id: 4, rank: 4, name: '후드티', price: 75000, category: 'CLOTHES', imageUrl: null, productUrl: null, plannedDate: '2027-01-14', concern: '예쁜데 너무 비싸다', favoriteId: 1 },
  { id: 5, rank: 5, name: '팬클럽 구독', price: 7000, category: 'SUBSCRIPTION', imageUrl: null, productUrl: null, plannedDate: '2027-01-17', concern: null, favoriteId: 1 },
  { id: 6, rank: 6, name: '탐정단 아크릴 스탠드', price: 18000, category: 'GOODS', imageUrl: null, productUrl: null, plannedDate: null, concern: null, favoriteId: 2 },
];

// prettier-ignore
export const mockCollection: CollectionItem[] = [
  { id: 1, name: '포토카드 세트', category: 'PHOTOCARD', imageUrls: [], purchasedDate: '2026-12-03', price: 48000, satisfaction: 'SATISFIED', memo: '하린 카드가 나왔다', source: 'WORLDCUP', favoriteId: 1 },
  { id: 2, name: '인형 키링', category: 'KEYRING', imageUrls: [], purchasedDate: '2026-11-21', price: 35000, satisfaction: 'REGRET', memo: null, source: 'WISH', favoriteId: 1 },
  { id: 3, name: '미니 앨범', category: 'ALBUM', imageUrls: [], purchasedDate: '2026-11-06', price: 42000, satisfaction: 'SATISFIED', memo: null, source: 'FRIEND_VOTE', favoriteId: 1 },
  { id: 6, name: '아크릴 키링', category: 'KEYRING', imageUrls: [], purchasedDate: '2026-10-28', price: 12000, satisfaction: 'NORMAL', memo: null, source: 'WISH', favoriteId: 1 },
  { id: 7, name: '포토카드 2차', category: 'PHOTOCARD', imageUrls: [], purchasedDate: '2026-10-17', price: 9000, satisfaction: 'SATISFIED', memo: null, source: 'WISH', favoriteId: 1 },
  { id: 8, name: '포토카드 1차', category: 'PHOTOCARD', imageUrls: [], purchasedDate: '2026-10-10', price: 12000, satisfaction: 'SATISFIED', memo: null, source: 'WISH', favoriteId: 1 },
  { id: 4, name: '콘서트 MD 티셔츠', category: 'CLOTHES', imageUrls: [], purchasedDate: '2024-08', price: null, satisfaction: null, memo: null, source: 'MANUAL', favoriteId: 1 },
  { id: 5, name: '탐정단 배지', category: 'ETC', imageUrls: [], purchasedDate: null, price: null, satisfaction: 'NORMAL', memo: null, source: 'MANUAL', favoriteId: 2 },
];

// 위시 상위 4개를 공유한 결과. 4명이 투표하고 3명이 한마디를 남겼습니다.
export const mockFriendVote: FriendVote = {
  id: 1,
  shareUrl: 'https://example.com/ask/abc123',
  ownerNickname: '하늘',
  participantCount: 4,
  options: mockWishes.slice(0, 4).map(({ id, name, price, imageUrl, concern }, index) => ({
    wishId: id,
    name,
    price,
    imageUrl,
    concern,
    voteCount: [0, 3, 1, 0][index],
  })),
  comments: [
    { id: 1, nickname: '지우', message: '후드티는 너무 비싸ㅠ 포카 추천!', votedWishId: 2 },
    { id: 2, nickname: '신영', message: '응원봉은 콘서트 잡히면 그때 사!', votedWishId: 2 },
    { id: 3, nickname: null, message: '포카 세트 무조건!', votedWishId: 2 },
  ],
};

/** 공유는 했지만 아직 아무도 투표하지 않은 상태 */
export const mockFriendVoteWithoutVotes: FriendVote = {
  ...mockFriendVote,
  participantCount: 0,
  options: mockFriendVote.options.map((option) => ({ ...option, voteCount: 0 })),
  comments: [],
};
