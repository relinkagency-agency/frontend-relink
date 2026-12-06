"use client";

import { deleteFeedback } from "@/lib/actions/feedbacks";
import { DeleteWithDialog } from "@/features/admin/ui/delete-with-dialog";

export function DeleteFeedbackButton({ id }: { id: number }) {
    return <DeleteWithDialog entity="testimonial" onDelete={() => deleteFeedback(id)} />;
}
