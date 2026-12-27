import AllArticles from "@/components/AllArticles";
import BestArticles from "@/components/BestArticles";
import { ORDER_BY } from "@/constants/article";

// 자유게시판 목록 페이지 (/community?orderBy=recent&keyword=검색어)
export default async function CommunityPage({ searchParams }) {
  const { orderBy = ORDER_BY.RECENT, keyword = "" } = await searchParams;

  return (
    <main className="page">
      <BestArticles />
      <AllArticles orderBy={orderBy} keyword={keyword} />
    </main>
  );
}
