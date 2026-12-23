// 배포 서버의 시간대와 상관없이 한국 날짜로 표시
const dateFormatter = new Intl.DateTimeFormat("ko-KR", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "Asia/Seoul",
});

// "2026-12-23T08:36:28.798Z" → "2026. 12. 23"
export function formatDate(date) {
  return dateFormatter.format(new Date(date)).slice(0, -1); // 맨 끝의 점 빼기
}
