/** @format */
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateContactStatus } from "@/lib/actions/contacts";
import { DeleteContactButton } from "@/app/(admin)/admin/contacts/delete-button";
import { headRowCls, labelCls } from "@/features/admin/ui/page-parts";
import type { Contact } from "@/lib/db/schema";

const cols = "grid-cols-[1fr_auto] md:grid-cols-[220px_1fr_110px_80px]";

const fmt = (d: Date | string) =>
  new Date(d).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export function ContactsList({ contacts }: { contacts: Contact[] }) {
  const router = useRouter();
  const [openId, setOpenId] = useState<number | null>(null);

  const toggle = async (c: Contact) => {
    const opening = openId !== c.id;
    setOpenId(opening ? c.id : null);
    if (opening && c.status === "new") {
      await updateContactStatus(c.id, "read");
      router.refresh();
    }
  };

  return (
    <div>
      <div className={`${headRowCls} ${cols}`}>
        <span>From</span>
        <span className="hidden md:block">Message</span>
        <span className="hidden md:block">Date</span>
        <span className="hidden md:block">&nbsp;</span>
      </div>

      <ul>
        {contacts.map((c) => {
          const isOpen = openId === c.id;
          return (
            <li key={c.id}>
              <div className={`grid items-start gap-x-8 py-6 ${cols}`}>
                <button
                  type="button"
                  onClick={() => toggle(c)}
                  aria-expanded={isOpen}
                  className={`col-span-1 grid cursor-pointer gap-x-8 gap-y-2 text-left md:col-span-3 md:grid-cols-[220px_1fr_110px] md:items-start`}
                >
                  <span className="min-w-0">
                    <span className="flex items-center gap-3 truncate font-relink-neue text-sm text-white">
                      {c.status === "new" && (
                        <span
                          aria-label="New"
                          className="size-1.5 shrink-0 rounded-full bg-relink-amber"
                        />
                      )}
                      {c.name}
                    </span>
                    <span className="mt-1.5 block truncate font-relink-neue text-xs text-white/40">
                      {c.email}
                    </span>
                  </span>
                  <span
                    className={`font-relink-neue text-sm leading-relaxed text-white/70 ${
                      isOpen ? "invisible line-clamp-1" : "line-clamp-2"
                    }`}
                  >
                    {c.message}
                  </span>
                  <span className="hidden font-relink-neue text-sm text-white/50 md:block">
                    {fmt(c.createdAt)}
                  </span>
                </button>
                <div className="flex justify-end">
                  <DeleteContactButton id={c.id} />
                </div>
              </div>

              {isOpen && (
                <div className="grid gap-x-8 gap-y-6 pb-10 md:grid-cols-[220px_1fr]">
                  <dl className="space-y-4">
                    {(
                      [
                        ["Email", c.email, `mailto:${c.email}`],
                        ["Phone", c.phone, c.phone && `tel:${c.phone}`],
                        ["Interested in", c.services, null],
                        ["Location", c.location, null],
                        ["Source", c.source, null],
                      ] as const
                    )
                      .filter(([, v]) => v)
                      .map(([k, v, href]) => (
                        <div key={k}>
                          <dt className={labelCls}>{k}</dt>
                          <dd className="mt-1.5 break-words font-relink-neue text-sm text-white/80">
                            {href ? (
                              <a
                                href={href}
                                className="transition-colors hover:text-relink-amber"
                              >
                                {v}
                              </a>
                            ) : (
                              v
                            )}
                          </dd>
                        </div>
                      ))}
                  </dl>
                  <div>
                    <p className={labelCls}>Message</p>
                    <p className="mt-1.5 max-w-2xl whitespace-pre-wrap font-relink-neue text-sm leading-7 text-white/80">
                      {c.message || "—"}
                    </p>
                    <a
                      href={`mailto:${c.email}`}
                      className="mt-8 inline-block font-relink-neue text-[10px] uppercase tracking-[0.2em] text-relink-amber"
                    >
                      Reply by email ↗
                    </a>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
