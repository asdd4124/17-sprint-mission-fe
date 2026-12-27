import { usePathname, useRouter, useSearchParams } from "next/navigation";

// 주소의 쿼리 값 하나만 바꾸기 (검색어를 바꿔도 정렬은 그대로 유지)
// 예: updateQuery("keyword", "택배") → /community?keyword=택배
function useUpdateQuery() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const updateQuery = (name, value) => {
    const params = new URLSearchParams(searchParams);

    if (value) params.set(name, value);
    else params.delete(name); // 빈 값이면 주소에서 빼기

    router.push(`${pathname}?${params}`);
  };

  return updateQuery;
}

export default useUpdateQuery;
