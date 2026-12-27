"use client";

import Image from "next/image";
import { ORDER_BY } from "@/constants/article";
import useDropdown from "@/hooks/useDropdown";
import useUpdateQuery from "@/hooks/useUpdateQuery";
import "./SortDropdown.css";

const SORT_OPTIONS = [{ value: ORDER_BY.RECENT, label: "최신순" }];

// 정렬 메뉴 (고르면 주소의 orderBy를 바꾸기)
function SortDropdown({ value }) {
  const { isOpen, dropdownRef, toggle, close } = useDropdown();
  const updateQuery = useUpdateQuery();

  const selectedOption = SORT_OPTIONS.find((option) => option.value === value);

  const handleSelect = (nextValue) => {
    updateQuery("orderBy", nextValue);
    close();
  };

  return (
    <div className="sort-dropdown" ref={dropdownRef}>
      <button
        type="button"
        className="sort-dropdown-button"
        onClick={toggle}
        aria-label={`정렬: ${selectedOption.label}`}
        aria-expanded={isOpen}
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
