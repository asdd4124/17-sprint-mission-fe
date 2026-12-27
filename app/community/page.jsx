import AllArticles from "@/components/AllArticles";
import BestArticles from "@/components/BestArticles";
import { ORDER_BY } from "@/constants/article";

// 자유게시판 목록 페이지 (/community?orderBy=recent&keyword=검색어)
export default async function CommunityPage({ searchParams }) {
  const query = await searchParams;

  // 주소에 없는 정렬 값을 직접 입력해도 최신순으로 보여 주기
  const orderBy = Object.values(ORDER_BY).includes(query.orderBy)
    ? query.orderBy
    : ORDER_BY.RECENT;
  const keyword = query.keyword ? String(query.keyword) : "";

  return (
    <main className="page">
      <BestArticles />
      <AllArticles orderBy={orderBy} keyword={keyword} />
    </main>
  );
}
