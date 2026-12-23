import { redirect } from "next/navigation";

// 첫 화면(/)으로 들어오면 자유게시판으로 이동
export default function Home() {
  redirect("/community");
}
