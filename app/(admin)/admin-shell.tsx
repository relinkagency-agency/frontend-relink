/** @format */

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

const navItems = [
  { name: "Dashboard", href: "/admin" },
  { name: "Projects", href: "/admin/projects" },
  { name: "Services", href: "/admin/services" },
  { name: "Articles", href: "/admin/articles" },
  { name: "Media", href: "/admin/media" },
  { name: "Contacts", href: "/admin/contacts" },
  { name: "Feedbacks", href: "/admin/feedbacks" },
];

export default function AdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            router.push("/login");
          },
          onError: () => {
            setLoading(false);
          },
        },
      });
    } catch (error) {
      setLoading(false);
    }
  };

  const segments = pathname.split("/").filter(Boolean).slice(1); // drop "admin"
  const crumbs = segments.map((seg, i) => ({
    href: `/admin/${segments.slice(0, i + 1).join("/")}`,
    label: /^\d+$/.test(seg)
      ? "Edit"
      : seg === "new"
        ? "New"
        : (navItems.find((n) => n.href === `/admin/${seg}`)?.name ??
          seg.replace(/-/g, " ")),
  }));

  return (
    <div className="min-h-screen bg-[#0B0D13] text-white selection:bg-amber-500/30 selection:text-amber-200">
      <header className="fixed top-6 left-0 right-0 z-50 px-6 md:px-12 lg:px-24">
        <nav className="mx-auto max-w-[1400px] w-full flex items-center justify-between bg-[#0B0D13]/80 backdrop-blur-xl rounded-none">
          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/admin" && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "relative px-4 py-2 rounded-none text-sm font-medium transition-all duration-300 group",
                    isActive
                      ? "text-[#0B0D13]"
                      : "text-white/40 hover:text-white/70",
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="nav-active"
                      className="absolute inset-0 bg-amber-50 rounded-none"
                      transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                    />
                  )}
                  <span className="font-relink-neue relative z-10">
                    {item.name}
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-1">
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white/40 hover:text-white transition-all duration-300 font-[family-name:var(--font-relink-neue)] group"
            >
              <span>Site ↗</span>
            </Link>

            <button
              onClick={handleLogout}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-relink-amber/70 hover:text-relink-amber transition-all duration-300 font-[family-name:var(--font-relink-neue)] group disabled:opacity-50"
            >
              <span>{loading ? "Signing out" : "Log out"}</span>
            </button>
          </div>
        </nav>
      </header>

      <main className="relative pt-32 pb-24 px-6 md:px-12 lg:px-24">
        <div className="mx-auto w-full max-w-[1400px]">
          {/* Breadcrumb */}
          {crumbs.length > 0 && (
            <nav
              aria-label="Breadcrumb"
              className="mb-8 flex items-center gap-3 font-relink-neue text-[10px] uppercase tracking-[0.2em] text-white/30"
            >
              <Link
                href="/admin"
                className="transition-colors hover:text-relink-amber"
              >
                Relink
              </Link>
              {crumbs.map((c, i) => (
                <span key={c.href} className="flex items-center gap-3">
                  <span aria-hidden>/</span>
                  {i === crumbs.length - 1 ? (
                    <span aria-current="page" className="text-white/60">
                      {c.label}
                    </span>
                  ) : (
                    <Link
                      href={c.href}
                      className="transition-colors hover:text-relink-amber"
                    >
                      {c.label}
                    </Link>
                  )}
                </span>
              ))}
            </nav>
          )}

          {children}
        </div>
      </main>

      <footer className="fixed bottom-6 right-8 z-40"></footer>
    </div>
  );
}
