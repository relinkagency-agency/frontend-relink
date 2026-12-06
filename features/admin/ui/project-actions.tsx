/** @format */
'use client';

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { deleteProject } from "@/lib/actions/projects";
import { ConfirmDialog } from "@/shared/ui/custom/confirm-dialog";
import { toast } from "sonner";
import { actionCls, dangerCls } from "@/features/admin/ui/page-parts";

interface ProjectActionsProps {
    id: number;
    liveUrl?: string | null;
}

export function ProjectActions({ id, liveUrl }: ProjectActionsProps) {
    const router = useRouter();
    const [isDeleting, setIsDeleting] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const handleDelete = async () => {
        setIsDeleting(true);
        try {
            const result = await deleteProject(id);
            if (result.success) {
                toast.success("Project deleted successfully");
                router.refresh();
                setShowConfirm(false);
            } else {
                toast.error(result.error || "Failed to delete project");
            }
        } catch (error) {
            console.error(error);
            toast.error("An error occurred");
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <div className="flex items-center justify-end gap-6 text-right">
            <ConfirmDialog
                isOpen={showConfirm}
                onOpenChange={setShowConfirm}
                title="Delete Project"
                description="Are you sure? This will permanently remove the project and its media from Cloudinary."
                onConfirm={handleDelete}
                isLoading={isDeleting}
                confirmText="Delete Project"
            />
            <Link href={`/admin/projects/${id}`} className={actionCls}>
                Edit
            </Link>
            {liveUrl && (
                <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={actionCls}
                >
                    Live ↗
                </a>
            )}
            <button
                type="button"
                onClick={() => setShowConfirm(true)}
                disabled={isDeleting}
                className={dangerCls}
            >
                {isDeleting ? "Deleting" : "Delete"}
            </button>
        </div>
    );
}
