import { useState } from "react";

// 유효성 검사 기준 (백엔드 CreateArticle 규칙과 같게)
const TITLE_MAX_LENGTH = 200;

// 제목: 1자 이상 200자 이내 (조건이 2개라 함수로 분리)
function getTitleError(title) {
  if (!title) return "제목을 입력해주세요";
  if (title.length > TITLE_MAX_LENGTH)
    return `${TITLE_MAX_LENGTH}자 이내로 입력해주세요`;
  return null;
}

// 입력값 → 입력칸별 에러 문구 (통과하면 null)
function getErrors(values) {
  const title = values.title.trim();
  const content = values.content.trim();

  return {
    title: getTitleError(title),
    content: content ? null : "내용을 입력해주세요",
  };
}

// 게시글 입력값 유효성 검사 (그릴 때마다 현재 값으로 다시 계산)
function useArticleValidation(values) {
  const [touched, setTouched] = useState({}); // 한 번이라도 벗어난 입력칸
  const errors = getErrors(values);

  // 입력칸을 벗어나면(blur) 그 칸의 name을 touched에 기록
  const markTouched = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  // 벗어난 적 있는 입력칸만 에러 문구 돌려주기 (처음부터 빨간색이 뜨지 않게)
  const getError = (name) => (touched[name] ? errors[name] : null);

  // 에러가 하나도 없으면 등록 가능
  const isValid = Object.values(errors).every((error) => error === null);

  return { getError, markTouched, isValid };
}

export default useArticleValidation;
