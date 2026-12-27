"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ORDER_BY } from "@/constants/article";
import useUpdateQuery from "@/hooks/useUpdateQuery";
import "./SortDropdown.css";

const SORT_OPTIONS = [{ value: ORDER_BY.RECENT, label: "최신순" }];

// 정렬 메뉴 (고르면 주소의 orderBy를 바꾸기)
function SortDropdown({ value }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const updateQuery = useUpdateQuery();

  const selectedOption = SORT_OPTIONS.find((option) => option.value === value);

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

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  const handleSelect = (nextValue) => {
    updateQuery("orderBy", nextValue);
    setIsOpen(false);
  };

  return (
    <div className="sort-dropdown" ref={dropdownRef}>
      <button
        type="button"
        className="sort-dropdown-button"
        onClick={handleToggle}
        aria-label={`정렬: ${selectedOption.label}`}
      >
        <span className="sort-dropdown-label">{selectedOption.label}</span>
        <Image
          className="sort-dropdown-arrow"
          src="/images/icons/ic_arrow_down.svg"
          alt=""
          width={24}
          height={24}
        />
        <Image
          className="sort-dropdown-icon"
          src="/images/icons/ic_sort.svg"
          alt=""
          width={24}
          height={24}
        />
      </button>

      {isOpen && (
        <ul className="sort-dropdown-menu">
          {SORT_OPTIONS.map((option) => (
            <li key={option.value}>
              <button
                type="button"
                className="sort-dropdown-item"
                onClick={() => handleSelect(option.value)}
              >
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SortDropdown;
