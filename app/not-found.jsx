import BackToListLink from "@/components/BackToListLink";

// 없는 주소로 들어왔을 때 (아직 만들지 않은 중고마켓·로그인 포함)
export default function NotFound() {
  return (
    <main className="page">
      <p className="status-text">페이지를 찾을 수 없어요.</p>
      <BackToListLink />
    </main>
  );
}
