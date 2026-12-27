import { useEffect, useRef, useState } from "react";

// 드롭다운 열고 닫기 (정렬 메뉴 · 수정/삭제 메뉴 공통)
// dropdownRef는 드롭다운 전체를 감싼 태그에 연결
function useDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // 메뉴가 열려 있을 때 바깥을 누르면 닫기
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event) => {
      if (!dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const toggle = () => setIsOpen((prev) => !prev);
  const close = () => setIsOpen(false);

  return { isOpen, dropdownRef, toggle, close };
}

export default useDropdown;
