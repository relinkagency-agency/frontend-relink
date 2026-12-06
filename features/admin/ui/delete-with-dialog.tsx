/** @format */
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ConfirmDialog } from "@/shared/ui/custom/confirm-dialog";
import { dangerCls } from "@/features/admin/ui/page-parts";

type Result = { success: boolean; error?: string };

interface Props {
  /** Singular noun shown in copy and toasts, e.g. "article". */
  entity: string;
  onDelete: () => Promise<Result>;
  /** Optional extra detail appended to the confirmation text. */
  detail?: string;
}

export function DeleteWithDialog({ entity, onDelete, detail }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  const confirm = async () => {
    setBusy(true);
    try {
      const result = await onDelete();
      if (result.success) {
        toast.success(`${cap(entity)} deleted`);
        setOpen(false);
        router.refresh();
      } else {
        toast.error(result.error || `Failed to delete ${entity}`);
      }
    } catch (error) {
      console.error(error);
      toast.error("An error occurred");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={dangerCls}>
        Delete
      </button>
      <ConfirmDialog
        isOpen={open}
        onOpenChange={(o) => !busy && setOpen(o)}
        title={`Delete this ${entity}?`}
        description={`This permanently removes the ${entity}. ${detail ?? "This can't be undone."}`}
        onConfirm={confirm}
        isLoading={busy}
        confirmText="Delete"
      />
    </>
  );
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
