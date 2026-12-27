import { ORDER_BY } from "@/constants/article";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

// 게시글 목록 가져오기 (GET /articles?orderBy=recent&keyword=검색어)
export async function getArticles({
  orderBy = ORDER_BY.RECENT,
  keyword = "",
} = {}) {
  const query = new URLSearchParams({ orderBy, keyword });

  const res = await fetch(`${BASE_URL}/articles?${query}`);
  if (!res.ok) throw new Error("게시글 목록을 불러오지 못했습니다.");

  return await res.json(); // { list, totalCount }
}
