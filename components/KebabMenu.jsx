"use client";

import Image from "next/image";
import useDropdown from "@/hooks/useDropdown";
import "./KebabMenu.css";

// 점 3개 버튼 → 수정하기·삭제하기 메뉴 (게시글 · 댓글 공통)
function KebabMenu({ label, onEdit, onDelete }) {
  const { isOpen, dropdownRef, toggle, close } = useDropdown();

  // 메뉴를 닫고 고른 일 실행하기
  const handleSelect = (action) => {
    close();
    action();
  };

  return (
    <div className="kebab-menu" ref={dropdownRef}>
      <button
        type="button"
        className="kebab-menu-button"
        onClick={toggle}
        aria-label={label}
        aria-expanded={isOpen}
      >
        <Image src="/images/icons/ic_kebab.svg" alt="" width={24} height={24} />
      </button>

      {isOpen && (
        <ul className="kebab-menu-list">
          <li>
            <button
              type="button"
              className="kebab-menu-item"
              onClick={() => handleSelect(onEdit)}
            >
              수정하기
            </button>
          </li>
          <li>
            <button
              type="button"
              className="kebab-menu-item"
              onClick={() => handleSelect(onDelete)}
            >
              삭제하기
            </button>
          </li>
        </ul>
      )}
    </div>
  );
}

export default KebabMenu;
