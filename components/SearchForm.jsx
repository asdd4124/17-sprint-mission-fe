"use client";

import Image from "next/image";
import { useState } from "react";
import useUpdateQuery from "@/hooks/useUpdateQuery";
import "./SearchForm.css";

// 검색창 (Enter를 누르면 주소의 keyword를 바꾸기)
function SearchForm({ initialValue }) {
  const [value, setValue] = useState(initialValue);
  const updateQuery = useUpdateQuery();

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateQuery("keyword", value.trim());
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <Image
        className="search-form-icon"
        src="/images/icons/ic_search.svg"
        alt=""
        width={24}
        height={24}
      />
      <input
        className="search-form-input"
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="검색할 상품을 입력해주세요"
        aria-label="게시글 검색"
      />
    </form>
  );
}

export default SearchForm;
