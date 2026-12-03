// front matter의 date 를 한국 시간 기준 YYYY-MM-DD 로 바꿉니다.
// "2023-09-15 01:59:00 +09:00" 같은 값을 UTC로 바꾸면 하루 전 날짜가 되는 문제를 막습니다.
export function formatDate(raw: unknown): string {
  if (!raw) return ''
  const d = raw instanceof Date ? raw : new Date(String(raw))
  if (Number.isNaN(d.getTime())) return String(raw)
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(d)
}
