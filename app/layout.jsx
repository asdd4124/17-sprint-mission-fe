import "@/styles/reset.css";
import "@/styles/tokens.css";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

// 브라우저 탭에 보이는 제목·설명·아이콘
export const metadata = {
  title: "판다마켓",
  description: "판다마켓 자유게시판",
  icons: { icon: "/images/icons/logo-panda-face.svg" },
};

// 모든 페이지 공통 틀 (헤더 + 페이지 내용 + 푸터)
export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
