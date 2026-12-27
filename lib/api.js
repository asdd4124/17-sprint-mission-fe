import { ORDER_BY } from "@/constants/article";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

// 공통 요청 (실패하면 화면에 보여 줄 문구로 에러 만들기)
async function request(path, errorMessage, options) {
  // 서버에 연결하지 못하면 fetch가 영어 문구로 에러를 내서 null로 바꾸기
  const res = await fetch(`${BASE_URL}${path}`, options).catch(() => null);
  if (!res?.ok) throw new Error(errorMessage);

  return res.status === 204 ? null : await res.json(); // 204(삭제)는 본문이 없음
}

// 보낼 값을 JSON 본문에 담은 요청 옵션
function jsonOptions(method, data) {
  return {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  };
}

// 게시글 목록 가져오기 (GET /articles?pageSize=10&orderBy=recent&keyword=검색어)
export async function getArticles({
  pageSize = 10,
  orderBy = ORDER_BY.RECENT,
  keyword = "",
} = {}) {
  const query = new URLSearchParams({ pageSize, orderBy, keyword });

  // { list, totalCount }
  return await request(
    `/articles?${query}`,
    "게시글 목록을 불러오지 못했어요.",
  );
}

// 게시글 한 개 가져오기 (GET /articles/:id)
// 없는 게시글(404)이나 숫자가 아닌 id(400)는 오류가 아니라 null
export async function getArticle(id) {
  const res = await fetch(`${BASE_URL}/articles/${id}`);
  if (res.status === 404 || res.status === 400) return null;
  if (!res.ok) throw new Error("게시글을 불러오지 못했어요.");

  return await res.json(); // { id, title, content, createdAt }
}

// 게시글 등록 (POST /articles) → 만들어진 게시글
export async function createArticle(data) {
  return await request(
    "/articles",
    "게시글을 등록하지 못했어요.",
    jsonOptions("POST", data),
  );
}

// 게시글 수정 (PATCH /articles/:id) → 수정된 게시글
export async function updateArticle(id, data) {
  return await request(
    `/articles/${id}`,
    "게시글을 수정하지 못했어요.",
    jsonOptions("PATCH", data),
  );
}

// 게시글 삭제 (DELETE /articles/:id)
export async function deleteArticle(id) {
  await request(`/articles/${id}`, "게시글을 삭제하지 못했어요.", {
    method: "DELETE",
  });
}

// 댓글 모두 가져오기 (GET /articles/:id/comments?limit=50&cursor=마지막으로 받은 id)
// 한 번에 50개까지 받을 수 있어서 nextCursor가 없을 때까지 이어서 요청
export async function getComments(articleId) {
  const comments = [];
  let cursor = null;

  do {
    const query = new URLSearchParams({ limit: 50 });
    if (cursor) query.set("cursor", cursor);

    const { list, nextCursor } = await request(
      `/articles/${articleId}/comments?${query}`,
      "댓글을 불러오지 못했어요.",
    );
    comments.push(...list);
    cursor = nextCursor;
  } while (cursor);

  return comments; // [{ id, content, createdAt }]
}

// 댓글 등록 (POST /articles/:id/comments)
export async function createComment(articleId, data) {
  return await request(
    `/articles/${articleId}/comments`,
    "댓글을 등록하지 못했어요.",
    jsonOptions("POST", data),
  );
}

// 댓글 수정 (PATCH /articles/:id/comments/:commentId)
export async function updateComment(articleId, commentId, data) {
  return await request(
    `/articles/${articleId}/comments/${commentId}`,
    "댓글을 수정하지 못했어요.",
    jsonOptions("PATCH", data),
  );
}

// 댓글 삭제 (DELETE /articles/:id/comments/:commentId)
export async function deleteComment(articleId, commentId) {
  await request(
    `/articles/${articleId}/comments/${commentId}`,
    "댓글을 삭제하지 못했어요.",
    { method: "DELETE" },
  );
}
