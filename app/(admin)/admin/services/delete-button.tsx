"use client";

import { deleteService } from "@/lib/actions/services";
import { DeleteWithDialog } from "@/features/admin/ui/delete-with-dialog";

export function DeleteServiceButton({ id }: { id: number }) {
    return <DeleteWithDialog entity="service" onDelete={() => deleteService(id)} />;
}
