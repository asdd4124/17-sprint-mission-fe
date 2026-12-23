import Link from "next/link";
import ArticleItem from "@/components/ArticleItem";
import { getArticles } from "@/lib/api";
import "./AllArticles.css";

// 게시글 목록 (서버에서 데이터를 가져와 화면까지 만들어 보내기)
async function AllArticles() {
  const { list: articles } = await getArticles();

  return (
    <section>
      <div className="all-articles-header">
        <h2 className="section-title">게시글</h2>
        <Link href="/community/new" className="btn-primary all-articles-write">
          글쓰기
        </Link>
      </div>

      {articles.length === 0 && (
        <p className="status-text">등록된 게시글이 없어요.</p>
      )}

      <ul className="all-articles-list">
        {articles.map((article) => (
          <li key={article.id}>
            <ArticleItem article={article} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default AllArticles;
