/** @format */

import { useId } from "react";
import { cn } from "@/lib/utils";

// Same field language as the login page: no box, a hairline underline that
// turns cream on focus, tiny tracked labels.
export const fieldCls =
    "w-full bg-transparent border-0 border-b border-white/20 px-0 py-3 font-relink-neue text-base text-white placeholder:text-white/25 focus:outline-none focus:border-relink-amber transition-colors";

export const fieldLabelCls =
    "block font-relink-neue text-[10px] uppercase tracking-[0.2em] text-white/50";

const errorCls = "border-red-400/60 focus:border-red-400";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export function AdminInput({ label, error, className, id, ...props }: InputProps) {
    const autoId = useId();
    const inputId = id ?? autoId;
    return (
        <div className="space-y-1 w-full">
            {label && (
                <label htmlFor={inputId} className={fieldLabelCls}>
                    {label}
                </label>
            )}
            <input
                id={inputId}
                className={cn(fieldCls, error && errorCls, className)}
                {...props}
            />
            {error && <p className="pt-1 font-relink-neue text-xs text-red-400">{error}</p>}
        </div>
    );
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
}

export function AdminTextarea({ label, error, className, id, ...props }: TextareaProps) {
    const autoId = useId();
    const inputId = id ?? autoId;
    return (
        <div className="space-y-1 w-full">
            {label && (
                <label htmlFor={inputId} className={fieldLabelCls}>
                    {label}
                </label>
            )}
            <textarea
                id={inputId}
                className={cn(fieldCls, "min-h-[96px] resize-none leading-7", error && errorCls, className)}
                {...props}
            />
            {error && <p className="pt-1 font-relink-neue text-xs text-red-400">{error}</p>}
        </div>
    );
}
