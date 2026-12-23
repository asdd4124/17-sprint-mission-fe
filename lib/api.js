const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

// 게시글 목록 가져오기 (GET /articles)
export async function getArticles() {
  const res = await fetch(`${BASE_URL}/articles`);
  if (!res.ok) throw new Error("게시글 목록을 불러오지 못했습니다.");

  return await res.json(); // { list, totalCount }
}
