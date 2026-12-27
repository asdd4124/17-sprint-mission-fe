"use client";

import { useRouter } from "next/navigation";
import KebabMenu from "@/components/KebabMenu";
import { deleteArticle } from "@/lib/api";

// 게시글 수정·삭제 메뉴
function ArticleMenu({ articleId }) {
  const router = useRouter();

  const handleEdit = () => {
    router.push(`/community/${articleId}/edit`);
  };

  const handleDelete = async () => {
    if (!window.confirm("게시글을 삭제할까요?")) return;

    try {
      await deleteArticle(articleId);
      // 목록으로 이동 (push와 달리 뒤로 가기로 삭제된 글에 돌아오지 않음)
      router.replace("/community");
      router.refresh(); // 뒤로 가도 목록에 삭제된 글이 남지 않게
    } catch (err) {
      window.alert(err.message);
    }
  };

  return (
    <KebabMenu
      label="게시글 메뉴"
      onEdit={handleEdit}
      onDelete={handleDelete}
    />
  );
}

export default ArticleMenu;
