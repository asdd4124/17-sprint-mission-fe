"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { startTransition, useState } from "react";
import KebabMenu from "@/components/KebabMenu";
import { deleteComment, updateComment } from "@/lib/api";
import { getNickname } from "@/utils/article";
import "./CommentItem.css";

// 댓글 한 개 (수정하기를 누르면 내용이 입력창으로 바뀜)
function CommentItem({ articleId, comment, timeAgo }) {
  const { id, content, createdAt } = comment;
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(content);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  // 수정을 시작할 때마다 지금 댓글 내용으로 채우기
  const handleEdit = () => {
    setValue(content);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await updateComment(articleId, id, { content: value.trim() });
      // 새 내용이 도착할 때 입력창도 함께 닫기 (이전 내용이 잠깐 보이지 않게)
      startTransition(() => {
        router.refresh();
        setIsEditing(false);
      });
    } catch (err) {
      window.alert(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("댓글을 삭제할까요?")) return;

    try {
      await deleteComment(articleId, id);
      router.refresh();
    } catch (err) {
      window.alert(err.message);
    }
  };

  const writerInfo = (
    <div className="comment-item-writer">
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
  );

  if (isEditing) {
    return (
      <li className="comment-item">
        <form onSubmit={handleSubmit}>
          <textarea
            className="comment-item-input"
            value={value}
            onChange={handleChange}
            aria-label="댓글 수정"
          />
          <div className="comment-item-edit">
            {writerInfo}
            <button
              type="button"
              className="comment-item-cancel"
              onClick={handleCancel}
            >
              취소
            </button>
            <button
              type="submit"
              className="btn-primary comment-item-submit"
              disabled={!value.trim() || isSubmitting}
            >
              수정 완료
            </button>
          </div>
        </form>
      </li>
    );
  }

  return (
    <li className="comment-item">
      <div className="comment-item-top">
        <p className="comment-item-content">{content}</p>
        <KebabMenu
          label="댓글 메뉴"
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
      {writerInfo}
    </li>
  );
}

export default CommentItem;
