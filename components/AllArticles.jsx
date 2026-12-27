import Link from "next/link";
import ArticleItem from "@/components/ArticleItem";
import SearchForm from "@/components/SearchForm";
import SortDropdown from "@/components/SortDropdown";
import { ARTICLE_LIST_SIZE } from "@/constants/article";
import { getArticles } from "@/lib/api";
import "./AllArticles.css";

// 게시글 목록 (서버에서 데이터를 가져와 화면까지 만들어 보내기)
async function AllArticles({ orderBy, keyword }) {
  const { list: articles } = await getArticles({
    pageSize: ARTICLE_LIST_SIZE,
    orderBy,
    keyword,
  });

  return (
    <section>
      <div className="all-articles-header">
        <h2 className="section-title">게시글</h2>
        <Link href="/community/new" className="btn-primary all-articles-write">
          글쓰기
        </Link>
      </div>

      <div className="all-articles-tools">
        {/* key가 바뀌면 입력창을 새로 만들기 (뒤로 가기를 눌러도 검색어가 맞게) */}
        <SearchForm key={keyword} initialValue={keyword} />
        <SortDropdown value={orderBy} />
      </div>

      {articles.length === 0 && (
        <p className="status-text">
          {keyword
            ? `"${keyword}"에 대한 검색 결과가 없어요.`
            : "등록된 게시글이 없어요."}
        </p>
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
