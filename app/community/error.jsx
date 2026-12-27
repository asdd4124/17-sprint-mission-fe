"use client";

// 자유게시판에서 데이터를 불러오지 못했을 때 (예: 백엔드 서버가 꺼져 있음)
export default function CommunityError({ retry }) {
  return (
    <main className="page">
      <p className="status-text">데이터를 불러오지 못했어요.</p>
      <button
        type="button"
        className="btn-primary error-retry"
        onClick={() => retry()}
      >
        다시 시도
      </button>
    </main>
  );
}
