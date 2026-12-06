/** @format */

import Link from "next/link";

export const labelCls =
  "font-relink-neue text-[10px] uppercase tracking-[0.2em] text-white/40";

export const actionCls =
  "font-relink-neue text-[10px] uppercase tracking-[0.2em] text-white/40 transition-colors hover:text-relink-amber disabled:opacity-40";

export const dangerCls =
  "font-relink-neue text-[10px] uppercase tracking-[0.2em] text-white/40 transition-colors hover:text-red-400 disabled:opacity-40";

export function PageHead({
  title,
  intro,
  cta,
}: {
  title: string;
  intro?: string;
  cta?: { href: string; label: string };
}) {
  return (
    <header className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 className="font-relink-headline text-3xl font-light leading-none md:text-4xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-4 font-relink-neue text-sm text-white/40">{intro}</p>
        )}
      </div>
      {cta && (
        <Link
          href={cta.href}
          className="inline-flex w-fit items-center bg-relink-amber px-6 py-3.5 font-relink-neue text-xs font-bold uppercase tracking-[0.2em] text-relink-bg transition-colors hover:bg-white"
        >
          {cta.label}
        </Link>
      )}
    </header>
  );
}

export function Empty({ children }: { children: React.ReactNode }) {
  return (
    <p className="py-24 font-relink-neue text-sm text-white/30">{children}</p>
  );
}

export const rowCls = "group grid items-center gap-x-8 gap-y-2 py-6";

export const headRowCls = `grid gap-x-8 border-b border-white/[0.04] px-0 pb-4 ${labelCls}`;
