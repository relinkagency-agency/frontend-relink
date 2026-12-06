/** @format */
"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/shared/ui/dialog";

interface ConfirmDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  onConfirm: () => void;
  confirmText?: string;
  cancelText?: string;
  variant?: "destructive" | "default";
  isLoading?: boolean;
}

export function ConfirmDialog({
  isOpen,
  onOpenChange,
  title,
  description,
  onConfirm,
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "destructive",
  isLoading = false,
}: ConfirmDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-w-md gap-0 rounded-none border-0 bg-relink-bg p-10 text-white shadow-2xl"
      >
        <DialogHeader className="gap-0 text-left">
          <DialogTitle className="font-relink-headline text-3xl font-light leading-none">
            {title}
          </DialogTitle>
          <DialogDescription className="pt-5 font-relink-neue text-sm leading-7 text-white/50">
            {description}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-10 flex flex-row items-center gap-8 sm:justify-start">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              onConfirm();
            }}
            disabled={isLoading}
            className={
              variant === "destructive"
                ? "bg-red-400 px-6 py-3.5 font-relink-neue text-xs font-bold uppercase tracking-[0.2em] text-relink-bg transition-colors hover:bg-red-300 disabled:opacity-50"
                : "bg-relink-amber px-6 py-3.5 font-relink-neue text-xs font-bold uppercase tracking-[0.2em] text-relink-bg transition-colors hover:bg-white disabled:opacity-50"
            }
          >
            {isLoading ? "Working" : confirmText}
          </button>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            disabled={isLoading}
            className="font-relink-neue text-[10px] uppercase tracking-[0.2em] text-white/40 transition-colors hover:text-white disabled:opacity-50"
          >
            {cancelText}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
