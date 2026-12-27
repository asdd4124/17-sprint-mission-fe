import Image from "next/image";
import Link from "next/link";
import { getLikeCount, getNickname } from "@/utils/article";
import { formatDate } from "@/utils/formatDate";
import "./BestArticleItem.css";

// 베스트 게시글 카드 한 개 (누르면 상세 페이지로 이동)
function BestArticleItem({ article }) {
  const { id, title, createdAt } = article;

  return (
    <Link href={`/community/${id}`} className="best-article-item">
      <span className="best-article-item-badge">
        <Image src="/images/icons/ic_medal.svg" alt="" width={16} height={16} />
        Best
      </span>
      <div className="best-article-item-top">
        <h3 className="best-article-item-title">{title}</h3>
        <Image
          className="best-article-item-img"
          src="/images/img-default.svg"
          alt=""
          width={72}
          height={72}
        />
      </div>
      <div className="best-article-item-info">
        <span className="best-article-item-nickname">{getNickname(id)}</span>
        <span className="best-article-item-like">
          <Image
            src="/images/icons/ic_heart_16.svg"
            alt="좋아요"
            width={16}
            height={16}
          />
          {getLikeCount(id)}
        </span>
        <time className="best-article-item-date" dateTime={createdAt}>
          {formatDate(createdAt)}
        </time>
      </div>
    </Link>
  );
}

export default BestArticleItem;
