/** 온보딩에서 다음에 할 단계. 끝내지 않은 회원은 홈 대신 이 단계로 보냅니다. */
export type OnboardingStep = 'PROFILE' | 'FAVORITE' | 'BUDGET' | 'DONE';

export interface User {
  id: number;
  /** 덕후 자기소개서를 쓰기 전이면 null */
  nickname: string | null;
  profileImageUrl: string | null;
  onboardingStep: OnboardingStep;
}
