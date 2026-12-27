/** 15000 → '15,000원' */
export function formatPrice(amount: number): string {
  const digits = String(Math.abs(amount)).replace(/\B(?=(\d{3})+$)/g, ',');
  return `${amount < 0 ? '-' : ''}${digits}원`;
}
