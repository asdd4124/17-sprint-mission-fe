import Image from "next/image";
import { getNickname } from "@/utils/article";
import "./CommentItem.css";

// 댓글 한 개
function CommentItem({ comment, timeAgo }) {
  const { id, content, createdAt } = comment;

  return (
    <li className="comment-item">
      <p className="comment-item-content">{content}</p>
      <div className="comment-item-info">
        <Image
          src="/images/icons/ic_profile.svg"
          alt=""
          width={32}
          height={32}
        />
        <div>
          <p className="comment-item-nickname">{getNickname(id)}</p>
          <time className="comment-item-time" dateTime={createdAt}>
            {timeAgo}
          </time>
        </div>
      </div>
    </li>
  );
}

export default CommentItem;
