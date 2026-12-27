/** 위시 카테고리: 굿즈 | 앨범 | 티켓 | 의류 | 구독 | 기타 */
export type WishCategory = 'GOODS' | 'ALBUM' | 'TICKET' | 'CLOTHES' | 'SUBSCRIPTION' | 'ETC';

/** 위시 보석함에 담은 굿즈 */
export interface Wish {
  id: number;
  /** 1부터 시작하는 순위 */
  rank: number;
  name: string;
  price: number;
  category: WishCategory;
  imageUrl: string | null;
  productUrl: string | null;
  /** 구매 예정일 'YYYY-MM-DD'. 구독이면 이 날짜의 일(日)을 써서 '매월 17일 예정'으로 표시합니다. */
  plannedDate: string | null;
  /** 고민 이유. 친구에게 공유할 때 함께 보냅니다. */
  concern: string | null;
  favoriteId: number | null;
}

/** 도감 종류: 앨범 | 포토카드 | 응원봉 | 키링 | 의류 | 기타 */
export type CollectionCategory =
  'ALBUM' | 'PHOTOCARD' | 'LIGHTSTICK' | 'KEYRING' | 'CLOTHES' | 'ETC';

/** 만족해요 | 보통이에요 | 후회해요 */
export type Satisfaction = 'SATISFIED' | 'NORMAL' | 'REGRET';

/** 도감에 들어온 경로: 위시 구매 | 굿즈 월드컵 | 친구 의견 | 직접 등록(앱 사용 전 굿즈) */
export type CollectionSource = 'WISH' | 'WORLDCUP' | 'FRIEND_VOTE' | 'MANUAL';

/** 덕질 도감에 모은 굿즈 */
export interface CollectionItem {
  id: number;
  name: string;
  category: CollectionCategory;
  /** 여러 장 올릴 수 있고, 첫 번째 사진을 목록에 보여 줍니다. */
  imageUrls: string[];
  /** 구매 시기. 구매 확정이면 'YYYY-MM-DD', 직접 등록이면 'YYYY-MM' */
  purchasedDate: string | null;
  price: number | null;
  satisfaction: Satisfaction | null;
  memo: string | null;
  source: CollectionSource;
  favoriteId: number | null;
}
