/** @format */
"use client";

import { CldImage } from "next-cloudinary";
import { deleteMediaFromDatabase } from "@/lib/actions/media";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ConfirmDialog } from "@/shared/ui/custom/confirm-dialog";
import { toast } from "sonner";

interface MediaItem {
  id: number;
  publicId: string;
  url: string;
  format: string | null;
  width: number | null;
  height: number | null;
  alternativeText: string | null;
}

interface MediaGridProps {
  items: MediaItem[];
}

export function MediaGrid({ items }: MediaGridProps) {
  const router = useRouter();
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [itemToDelete, setItemToDelete] = useState<number | null>(null);

  const handleDelete = async () => {
    if (!itemToDelete) return;

    setDeletingId(itemToDelete);
    try {
      const result = await deleteMediaFromDatabase(itemToDelete);
      if (result.success) {
        toast.success("Media deleted successfully");
        router.refresh();
        setItemToDelete(null);
      } else {
        toast.error(result.error || "Failed to delete media");
      }
    } catch (error) {
      console.error(error);
      toast.error("An error occurred");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-7 xl:grid-cols-9 gap-3">
      <ConfirmDialog
        isOpen={!!itemToDelete}
        onOpenChange={(open) => !open && setItemToDelete(null)}
        title="Delete Media Asset"
        description="Are you sure you want to delete this asset? This will permanently remove it from Cloudinary and the database."
        onConfirm={handleDelete}
        isLoading={!!deletingId}
        confirmText="Delete Asset"
      />
      {items.map((item) => (
        <div
          key={item.id}
          className="group relative aspect-square rounded-none bg-white/5 overflow-hidden"
        >
          <CldImage
            src={item.publicId}
            width={400}
            height={400}
            alt={item.alternativeText || "Media asset"}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-3">
            <div className="flex flex-col gap-2">
              <div className="truncate">
                <p className="text-[9px] text-white/50 uppercase tracking-[0.15em] truncate">
                  {item.format} · {item.width}×{item.height}
                </p>
              </div>
              <div className="flex items-center gap-3 font-relink-neue text-[9px] uppercase tracking-[0.2em]">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 transition-colors hover:text-relink-amber"
                >
                  Open
                </a>
                <button
                  type="button"
                  onClick={() => setItemToDelete(item.id)}
                  disabled={deletingId === item.id}
                  className="text-white/70 transition-colors hover:text-red-400 disabled:opacity-50"
                >
                  {deletingId === item.id ? "Deleting" : "Delete"}
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
