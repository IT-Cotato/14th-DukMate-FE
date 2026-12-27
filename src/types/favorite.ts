/** 아이돌 | 배우 | 스포츠 선수 | 캐릭터 | 애니 | 그 외 */
export type FavoriteGenre = 'IDOL' | 'ACTOR' | 'ATHLETE' | 'CHARACTER' | 'ANIME' | 'ETC';

/** 최애 선택 화면에 보여 줄 대표 선택지. 목록에 없으면 직접 추가합니다. */
export interface FavoriteOption {
  id: number;
  name: string;
  genre: FavoriteGenre;
  imageUrl: string | null;
}

/** 내가 고르거나 직접 추가한 최애 (그룹 · 작품 · 팀 · 캐릭터) */
export interface Favorite {
  id: number;
  name: string;
  genre: FavoriteGenre;
  imageUrl: string | null;
  /** 최애 멤버 · 캐릭터. 비어 있으면 전체가 최애 */
  members: string[];
  /** 덕질 시작일 'YYYY-MM-DD' */
  startDate: string | null;
  /** true면 본진, false면 본진 외 */
  isMain: boolean;
}
