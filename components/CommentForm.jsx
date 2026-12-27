"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createComment } from "@/lib/api";
import "./CommentForm.css";

// 댓글 등록 폼
function CommentForm({ articleId }) {
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter();

  const handleChange = (e) => {
    setContent(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    try {
      await createComment(articleId, { content: content.trim() });
      setContent("");
      router.refresh(); // 서버에서 댓글 목록을 다시 가져와 화면에 반영
    } catch (err) {
      setError(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <label className="comment-form-label" htmlFor="comment">
        댓글달기
      </label>
      <textarea
        className="comment-form-input"
        id="comment"
        value={content}
        onChange={handleChange}
        placeholder="댓글을 입력해주세요."
      />
      {error && (
        <p className="comment-form-error" role="alert">
          {error.message}
        </p>
      )}
      <button
        className="btn-primary comment-form-submit"
        type="submit"
        disabled={!content.trim() || isSubmitting}
      >
        등록
      </button>
    </form>
  );
}

export default CommentForm;
