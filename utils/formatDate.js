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

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

// 지난 시간으로 표시 ("방금 전" · "5분 전" · "1시간 전" · "3일 전", 7일부터는 날짜)
export function formatTimeAgo(date) {
  const diff = Date.now() - new Date(date).getTime();

  if (diff < MINUTE) return "방금 전";
  if (diff < HOUR) return `${Math.floor(diff / MINUTE)}분 전`;
  if (diff < DAY) return `${Math.floor(diff / HOUR)}시간 전`;
  if (diff < 7 * DAY) return `${Math.floor(diff / DAY)}일 전`;
  return formatDate(date);
}
