/** @format */

import Link from "next/link";
import { getProjects } from "@/lib/actions/projects";
import { getServices } from "@/lib/actions/services";
import { getArticles } from "@/lib/actions/articles";
import { getContacts } from "@/lib/actions/contacts";
import { getFeedbacks } from "@/lib/actions/feedbacks";
import { ProjectThumbnail } from "@/features/admin/ui/project-thumbnail";

const label =
  "font-relink-neue text-[10px] uppercase tracking-[0.2em] text-white/40";

const fmt = (d: Date | string) =>
  new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

function SectionHead({
  title,
  href,
  cta,
}: {
  title: string;
  href?: string;
  cta?: string;
}) {
  return (
    <div className="flex items-baseline justify-between border-b border-white/[0.04] pb-4">
      <h2 className="font-relink-headline text-2xl font-light">{title}</h2>
      {href && cta && (
        <Link
          href={href}
          className={`${label} transition-colors duration-300 hover:text-relink-amber`}
        >
          {cta}
        </Link>
      )}
    </div>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return (
    <p className="py-10 font-relink-neue text-sm text-white/30">{children}</p>
  );
}

export default async function AdminDashboard() {
  const [projectsRes, servicesRes, articlesRes, contactsRes, feedbacksRes] =
    await Promise.all([
      getProjects(),
      getServices(),
      getArticles(),
      getContacts(),
      getFeedbacks(),
    ]);

  const projects = projectsRes.data ?? [];
  const services = servicesRes.data ?? [];
  const articles = articlesRes.data ?? [];
  const contacts = contactsRes.data ?? [];
  const feedbacks = feedbacksRes.data ?? [];

  const newContacts = contacts.filter((c) => c.status === "new");
  const drafts = articles.filter((a) => a.postStatus === "draft");
  const pendingFeedback = feedbacks.filter((f) => f.status === "pending");

  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const stats = [
    {
      name: "Enquiries",
      href: "/admin/contacts",
      value: contacts.length,
      note: newContacts.length ? `${newContacts.length} new` : "All read",
      alert: newContacts.length > 0,
    },
    {
      name: "Projects",
      href: "/admin/projects",
      value: projects.length,
      note: `${projects.filter((p) => p.isFeatured).length} featured`,
    },
    {
      name: "Articles",
      href: "/admin/articles",
      value: articles.length,
      note: drafts.length ? `${drafts.length} draft` : "All published",
    },
    {
      name: "Services",
      href: "/admin/services",
      value: services.length,
      note: "Offered",
    },
    {
      name: "Feedback",
      href: "/admin/feedbacks",
      value: feedbacks.length,
      note: pendingFeedback.length
        ? `${pendingFeedback.length} pending`
        : "Nothing pending",
      alert: pendingFeedback.length > 0,
    },
  ];

  return (
    <div className="space-y-20">
      {/* Header */}
      <header className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className={label}>{today}</p>
          <h1 className="mt-4 font-relink-headline text-3xl font-light leading-none md:text-4xl">
            Overview
          </h1>
        </div>
        <Link
          href="/admin/projects/new"
          className="inline-flex w-fit items-center bg-relink-amber px-6 py-3.5 font-relink-neue text-xs font-bold uppercase tracking-[0.2em] text-relink-bg transition-colors hover:bg-white"
        >
          New project
        </Link>
      </header>

      {/* Stat strip */}
      <section
        aria-label="Totals"
        className="grid grid-cols-2 gap-y-4 md:grid-cols-5"
      >
        {stats.map((s, i) => (
          <Link
            key={s.name}
            href={s.href}
            className={`group py-6 transition-colors md:pr-6 ${i > 0 ? "md:pl-0" : ""}`}
          >
            <p className={label}>{s.name}</p>
            <p className="mt-4 font-relink-headline text-4xl font-light leading-none transition-colors group-hover:text-relink-amber">
              {s.value}
            </p>
            <p
              className={`mt-4 font-relink-neue text-xs ${
                s.alert ? "text-relink-amber" : "text-white/35"
              }`}
            >
              {s.alert && (
                <span
                  aria-hidden
                  className="mr-2 inline-block size-1.5 rounded-full bg-relink-amber align-middle"
                />
              )}
              {s.note}
            </p>
          </Link>
        ))}
      </section>

      {/* Inbox */}
      <section>
        <SectionHead title="Latest enquiries" />
        {contacts.length === 0 ? (
          <Empty>No enquiries yet.</Empty>
        ) : (
          <ul>
            {contacts.slice(0, 5).map((c) => (
              <li key={c.id}>
                <Link
                  href="/admin/contacts"
                  className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-5 md:grid-cols-[220px_1fr_auto]"
                >
                  <span className="flex items-center gap-3 font-relink-neue text-sm text-white transition-colors duration-300 group-hover:text-relink-amber">
                    {c.status === "new" && (
                      <span
                        aria-label="New"
                        className="size-1.5 shrink-0 rounded-full bg-relink-amber"
                      />
                    )}
                    {c.name}
                  </span>
                  <span className="order-3 col-span-2 truncate font-relink-neue text-sm text-white/40 md:order-none md:col-span-1">
                    {c.services || c.message || c.email}
                  </span>
                  <span className={label}>{fmt(c.createdAt)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div>
        {/* Projects */}
        <section>
          <SectionHead
            title="Recent work"
            href="/admin/projects"
            cta="All projects"
          />
          {projects.length === 0 ? (
            <Empty>No projects yet.</Empty>
          ) : (
            <ul>
              {projects.slice(0, 5).map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/admin/projects/${p.id}`}
                    className="group flex items-center gap-5 py-4"
                  >
                    <div className="opacity-60 transition-opacity duration-300 group-hover:opacity-100">
                      <ProjectThumbnail
                        publicId={p.thumbnail?.publicId}
                        title={p.title}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-relink-neue text-sm text-white transition-colors duration-300 group-hover:text-relink-amber">
                        {p.title}
                      </p>
                      <p className={`${label} mt-1.5 truncate`}>
                        {[p.clientName, p.year].filter(Boolean).join(" · ") ||
                          "—"}
                      </p>
                    </div>
                    <svg
                      aria-hidden
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1}
                      stroke="currentColor"
                      className="size-6 shrink-0 text-white/20 transition-colors duration-300 group-hover:text-relink-amber"
                    >
                      <path
                        strokeLinecap="square"
                        d="M3 12h18m0 0-6-6m6 6-6 6"
                      />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
