"use client";

import { deleteContact } from "@/lib/actions/contacts";
import { DeleteWithDialog } from "@/features/admin/ui/delete-with-dialog";

export function DeleteContactButton({ id }: { id: number }) {
    return <DeleteWithDialog entity="enquiry" onDelete={() => deleteContact(id)} />;
}
