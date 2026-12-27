import Image from "next/image";
import ArticleMenu from "@/components/ArticleMenu";
import { getLikeCount, getNickname } from "@/utils/article";
import { formatDate } from "@/utils/formatDate";
import "./ArticleDetail.css";

// 게시글 상세 내용 (제목 · 작성자 · 날짜 · 좋아요 · 본문)
function ArticleDetail({ article }) {
  const { id, title, content, createdAt } = article;

  return (
    <article>
      <header className="article-detail-header">
        <div className="article-detail-top">
          <h1 className="article-detail-title">{title}</h1>
          <ArticleMenu articleId={id} />
        </div>
        <div className="article-detail-info">
          <Image
            src="/images/icons/ic_profile.svg"
            alt=""
            width={40}
            height={40}
          />
          <p className="article-detail-writer">
            <span className="article-detail-nickname">{getNickname(id)}</span>
            <time className="article-detail-date" dateTime={createdAt}>
              {formatDate(createdAt)}
            </time>
          </p>
          <span className="article-detail-like">
            <Image
              className="article-detail-like-icon"
              src="/images/icons/ic_heart_32.svg"
              alt="좋아요"
              width={32}
              height={32}
            />
            {getLikeCount(id)}
          </span>
        </div>
      </header>
      <p className="article-detail-content">{content}</p>
    </article>
  );
}

export default ArticleDetail;
