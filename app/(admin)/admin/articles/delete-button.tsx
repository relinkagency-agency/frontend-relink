"use client";

import { deleteArticle } from "@/lib/actions/articles";
import { DeleteWithDialog } from "@/features/admin/ui/delete-with-dialog";

export function DeleteArticleButton({ id }: { id: number }) {
    return <DeleteWithDialog entity="article" onDelete={() => deleteArticle(id)} />;
}
