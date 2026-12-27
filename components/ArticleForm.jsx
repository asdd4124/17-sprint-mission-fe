"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import FormField from "@/components/FormField";
import useArticleValidation from "@/hooks/useArticleValidation";
import { createArticle } from "@/lib/api";
import "./ArticleForm.css";

const INITIAL_VALUES = {
  title: "",
  content: "",
};

// 게시글 등록 폼 (제목 · 내용)
function ArticleForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter();
  const { getError, markTouched, isValid } = useArticleValidation(values);

  // 입력칸의 name과 같은 이름의 값만 바꾸기
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid || isSubmitting) return;

    setIsSubmitting(true);
    setError(null);
    try {
      const article = await createArticle({
        title: values.title.trim(),
        content: values.content.trim(),
      });
      router.push(`/community/${article.id}`); // 등록 성공 → 상세 페이지
    } catch (err) {
      setError(err);
      setIsSubmitting(false); // 실패했을 때만 버튼 다시 켜기 (이동 중 중복 등록 방지)
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="article-form-header">
        <h1 className="section-title">게시글 쓰기</h1>
        <button
          className="btn-primary article-form-submit"
          type="submit"
          disabled={!isValid || isSubmitting}
        >
          등록
        </button>
      </div>

      {error && <p className="article-form-error">{error.message}</p>}

      <FormField
        label="*제목"
        name="title"
        type="text"
        value={values.title}
        error={getError("title")}
        onChange={handleChange}
        onBlur={markTouched}
        placeholder="제목을 입력해주세요"
      />
      <FormField
        as="textarea"
        label="*내용"
        name="content"
        value={values.content}
        error={getError("content")}
        onChange={handleChange}
        onBlur={markTouched}
        placeholder="내용을 입력해주세요"
      />
    </form>
  );
}

export default ArticleForm;
