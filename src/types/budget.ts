/** 한 달 예산. 다음 달은 이월을 뺀 기본 예산과 같은 금액으로 시작합니다. */
export interface Budget {
  /** 'YYYY-MM' */
  month: string;
  /** 기본 예산 */
  total: number;
  living: number;
  fandom: number;
  /** 지난달에서 이월한 금액. 이월을 선택하지 않았으면 둘 다 0 */
  carriedOver: { living: number; fandom: number };
}
