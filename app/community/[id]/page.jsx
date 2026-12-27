import { notFound } from "next/navigation";
import ArticleDetail from "@/components/ArticleDetail";
import BackToListLink from "@/components/BackToListLink";
import { getArticle } from "@/lib/api";

// 게시글 상세 페이지 (/community/1)
export default async function ArticleDetailPage({ params }) {
  const { id } = await params;
  const article = await getArticle(id);

  if (!article) notFound(); // not-found.jsx 보여 주기

  return (
    <main className="page article-detail-page">
      <ArticleDetail article={article} />
      <BackToListLink />
    </main>
  );
}
