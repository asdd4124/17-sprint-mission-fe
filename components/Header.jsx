"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./Header.css";

const NAV_LINKS = [
  { name: "자유게시판", href: "/community" },
  { name: "중고마켓", href: "/items" },
];

function Header() {
  const pathname = usePathname(); // 현재 주소 (예: /community/1)

  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-left">
          <Link href="/" className="logo">
            <Image
              src="/images/icons/logo-panda-face.svg"
              alt=""
              className="logo-icon"
              width={40}
              height={41}
            />
            <span className="logo-text">판다마켓</span>
          </Link>
          {/* 현재 주소에 해당하는 메뉴에 active 클래스 추가 (파란색) */}
          <nav className="header-nav">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={pathname.startsWith(link.href) ? "active" : ""}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
        <Link href="/login" className="btn-primary btn-login">
          로그인
        </Link>
      </div>
    </header>
  );
}

export default Header;
