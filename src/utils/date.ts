/*
 * 날짜는 'YYYY-MM-DD', 월은 'YYYY-MM' 문자열로 다룹니다.
 * 문자열 그대로 크기를 비교할 수 있고, 시간대 때문에 하루가 밀리지 않습니다.
 */

const pad = (value: number) => String(value).padStart(2, '0');

const parseMonth = (month: string) => {
  const [year, monthNumber] = month.split('-').map(Number);
  return { year, monthNumber };
};

/** Date를 'YYYY-MM-DD'로 바꿉니다. (휴대폰 현지 시간 기준) */
export function toDateString(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** '2026-12-07' → '2026-12' */
export function getMonth(date: string): string {
  return date.slice(0, 7);
}

/** 월을 이동합니다. addMonths('2026-12', 1) → '2027-01' */
export function addMonths(month: string, count: number): string {
  const { year, monthNumber } = parseMonth(month);
  const moved = new Date(year, monthNumber - 1 + count, 1);
  return getMonth(toDateString(moved));
}

export function getDaysInMonth(month: string): number {
  const { year, monthNumber } = parseMonth(month);
  return new Date(year, monthNumber, 0).getDate();
}

export function getFirstDate(month: string): string {
  return `${month}-01`;
}

export function getLastDate(month: string): string {
  return `${month}-${pad(getDaysInMonth(month))}`;
}

/** 매달 반복되는 날짜. 그 날짜가 없는 달은 말일입니다. ('2027-02', 31) → '2027-02-28' */
export function getRepeatDate(month: string, dayOfMonth: number): string {
  return `${month}-${pad(Math.min(dayOfMonth, getDaysInMonth(month)))}`;
}

/** 달력 칸. 일요일부터 시작하고, 이번 달이 아닌 칸은 null입니다. 길이는 항상 7의 배수입니다. */
export function getCalendarCells(month: string): (string | null)[] {
  const { year, monthNumber } = parseMonth(month);
  const leadingBlanks = new Date(year, monthNumber - 1, 1).getDay();
  const cells: (string | null)[] = Array.from({ length: leadingBlanks }, () => null);
  for (let day = 1; day <= getDaysInMonth(month); day++) {
    cells.push(`${month}-${pad(day)}`);
  }
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}
