/** 친구에게 공유한 굿즈와 투표 결과 */
export interface FriendVote {
  id: number;
  shareUrl: string;
  /** 공유한 사람. '도연님이 굿즈를 고민 중이에요'에 씁니다. */
  ownerNickname: string;
  /** 참여 친구 수 */
  participantCount: number;
  options: {
    wishId: number;
    name: string;
    price: number;
    imageUrl: string | null;
    concern: string | null;
    voteCount: number;
  }[];
  /** 친구들이 남긴 한마디. 투표만 하고 남기지 않은 친구는 들어 있지 않습니다. */
  comments: {
    id: number;
    /** 이름을 남기지 않았으면 null이고 '익명 친구'로 표시합니다. */
    nickname: string | null;
    message: string;
    votedWishId: number;
  }[];
}
