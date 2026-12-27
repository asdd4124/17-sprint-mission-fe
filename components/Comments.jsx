import Image from "next/image";
import CommentForm from "@/components/CommentForm";
import CommentItem from "@/components/CommentItem";
import { getComments } from "@/lib/api";
import { formatTimeAgo } from "@/utils/formatDate";
import "./Comments.css";

// 댓글 영역 (댓글 입력창 + 댓글 목록)
async function Comments({ articleId }) {
  const comments = await getComments(articleId);

  return (
    <section>
      <CommentForm articleId={articleId} />

      {comments.length === 0 && (
        <div className="comments-empty">
          <Image
            src="/images/img-reply-empty.svg"
            alt=""
            width={140}
            height={140}
          />
          <p>
            아직 댓글이 없어요,
            <br />
            지금 댓글을 달아보세요!
          </p>
        </div>
      )}

      {comments.length > 0 && (
        <ul className="comments-list">
          {comments.map((comment) => (
            <CommentItem
              key={comment.id}
              articleId={articleId}
              comment={comment}
              timeAgo={formatTimeAgo(comment.createdAt)}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

export default Comments;
