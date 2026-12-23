import Image from "next/image";
import Link from "next/link";
import { getLikeCount, getNickname } from "@/utils/article";
import { formatDate } from "@/utils/formatDate";
import "./ArticleItem.css";

// 게시글 한 개 (누르면 상세 페이지로 이동)
function ArticleItem({ article }) {
  const { id, title, createdAt } = article;

  return (
    <Link href={`/community/${id}`} className="article-item">
      <div className="article-item-top">
        <h3 className="article-item-title">{title}</h3>
        <Image
          className="article-item-img"
          src="/images/img-default.svg"
          alt=""
          width={72}
          height={72}
        />
      </div>
      <div className="article-item-info">
        <Image
          src="/images/icons/ic_profile.svg"
          alt=""
          width={24}
          height={24}
        />
        <span className="article-item-nickname">{getNickname(id)}</span>
        <time className="article-item-date" dateTime={createdAt}>
          {formatDate(createdAt)}
        </time>
        <span className="article-item-like">
          <Image
            src="/images/icons/ic_heart_24.svg"
            alt="좋아요"
            width={24}
            height={24}
          />
          {getLikeCount(id)}
        </span>
      </div>
    </Link>
  );
}

export default ArticleItem;
