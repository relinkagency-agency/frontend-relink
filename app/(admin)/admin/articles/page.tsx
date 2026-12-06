/** @format */

import Link from "next/link";
import { getArticles } from "@/lib/actions/articles";
import { DeleteArticleButton } from "./delete-button";
import {
  Empty,
  PageHead,
  actionCls,
  labelCls,
  rowCls,
} from "@/features/admin/ui/page-parts";

const cols = "grid-cols-[1fr_auto] md:grid-cols-[1fr_110px_110px_130px]";

export default async function AdminArticlesPage() {
  const result = await getArticles();
  const articles = result.data || [];

  return (
    <div className="space-y-16">
      <PageHead
        title="Journal"
        intro="News, insight and stories from Relink."
        cta={{ href: "/admin/articles/new", label: "Write article" }}
      />

      {articles.length === 0 ? (
        <Empty>No articles yet.</Empty>
      ) : (
        <div>
          <div className={`grid gap-x-8 pb-4 ${labelCls} ${cols}`}>
            <span>Article</span>
            <span className="hidden md:block">Status</span>
            <span className="hidden md:block">Date</span>
            <span className="hidden md:block">&nbsp;</span>
          </div>
          <ul>
            {articles.map((article: any) => (
              <li key={article.id} className={`${rowCls} ${cols}`}>
                <div className="min-w-0">
                  <p className="truncate font-relink-neue text-sm text-white">
                    {article.title}
                  </p>
                  <p className={`${labelCls} mt-1.5 truncate`}>
                    {[article.category?.name, article.author?.name]
                      .filter(Boolean)
                      .join(" · ") || "—"}
                  </p>
                </div>
                <span
                  className={`hidden font-relink-neue text-[10px] uppercase tracking-[0.2em] md:block ${
                    article.postStatus === "published"
                      ? "text-white/40"
                      : "text-relink-amber"
                  }`}
                >
                  {article.postStatus}
                </span>
                <span className="hidden font-relink-neue text-sm text-white/50 md:block">
                  {new Date(article.createdAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
                <div className="flex items-center justify-end gap-6">
                  <Link
                    href={`/admin/articles/${article.id}`}
                    className={actionCls}
                  >
                    Edit
                  </Link>
                  <DeleteArticleButton id={article.id} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
