import { notFound } from "next/navigation";
import ArticleForm from "@/components/ArticleForm";
import { getArticle } from "@/lib/api";

// 게시글 수정 페이지 (/community/1/edit)
export default async function ArticleEditPage({ params }) {
  const { id } = await params;
  const article = await getArticle(id);

  if (!article) notFound();

  return (
    <main className="page">
      <ArticleForm article={article} />
    </main>
  );
}
