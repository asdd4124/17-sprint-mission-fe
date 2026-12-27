import BestArticleItem from "@/components/BestArticleItem";
import { getArticles } from "@/lib/api";
import "./BestArticles.css";

// 베스트 게시글 (최신 3개 · 태블릿 2개, 모바일 1개는 CSS에서 조절)
async function BestArticles() {
  const { list: articles } = await getArticles({ pageSize: 3 });

  if (articles.length === 0) return null;

  return (
    <section className="best-articles">
      <h2 className="section-title">베스트 게시글</h2>
      <ul className="best-articles-list">
        {articles.map((article) => (
          <li key={article.id}>
            <BestArticleItem article={article} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default BestArticles;
