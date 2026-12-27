import BackToListLink from "@/components/BackToListLink";

// 없는 게시글일 때 (삭제되었거나 잘못된 주소)
export default function ArticleNotFound() {
  return (
    <main className="page">
      <p className="status-text">게시글을 찾을 수 없어요.</p>
      <BackToListLink />
    </main>
  );
}
