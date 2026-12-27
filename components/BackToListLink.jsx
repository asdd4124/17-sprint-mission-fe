import Image from "next/image";
import Link from "next/link";
import "./BackToListLink.css";

// 목록으로 돌아가기 버튼
function BackToListLink() {
  return (
    <Link href="/community" className="btn-primary back-to-list-link">
      목록으로 돌아가기
      <Image src="/images/icons/ic_back.svg" alt="" width={24} height={24} />
    </Link>
  );
}

export default BackToListLink;
