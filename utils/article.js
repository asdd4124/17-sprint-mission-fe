// 백엔드에 없는 닉네임·좋아요 수를 게시글 id로 만들기
// (Math.random()과 달리 같은 게시글은 목록·상세 어디서나 같은 값)
const NICKNAMES = [
  "총명한 판다",
  "든든한 판다",
  "다정한 판다",
  "씩씩한 판다",
  "느긋한 판다",
];

export function getNickname(id) {
  return NICKNAMES[id % NICKNAMES.length];
}

export function getLikeCount(id) {
  return (id * 37) % 200;
}
