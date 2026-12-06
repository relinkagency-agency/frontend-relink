/** @format */

import Link from "next/link";
import { getProjects } from "@/lib/actions/projects";
import { ProjectThumbnail } from "@/features/admin/ui/project-thumbnail";
import { ProjectActions } from "@/features/admin/ui/project-actions";
import {
  Empty,
  PageHead,
  headRowCls,
  labelCls,
  rowCls,
} from "@/features/admin/ui/page-parts";

const cols = "grid-cols-[1fr_auto] md:grid-cols-[1fr_120px_200px]";

export default async function AdminProjectsPage() {
  const result = await getProjects();
  const projects = result.data || [];

  return (
    <div className="space-y-16">
      <PageHead
        title="Projects"
        intro="Case studies and portfolio work."
        cta={{ href: "/admin/projects/new", label: "New project" }}
      />

      {projects.length === 0 ? (
        <Empty>No projects yet.</Empty>
      ) : (
        <div>
          <div className={`${headRowCls} ${cols}`}>
            <span>Project</span>
            <span className="hidden md:block">Year</span>
            <span className="hidden text-right md:block">&nbsp;</span>
          </div>
          <ul>
            {projects.map((project: any) => (
              <li key={project.id} className={`${rowCls} ${cols}`}>
                <Link
                  href={`/admin/projects/${project.id}`}
                  className="flex min-w-0 items-center gap-5"
                >
                  <div className="opacity-60 transition-opacity duration-300 group-hover:opacity-100">
                    <ProjectThumbnail
                      publicId={project.thumbnail?.publicId}
                      title={project.title}
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-relink-neue text-sm text-white underline decoration-transparent decoration-1 underline-offset-[6px] transition-colors duration-300 group-hover:decoration-white/60">
                      {project.title}
                    </p>
                    <p className={`${labelCls} mt-1.5 truncate`}>
                      {[project.clientName, project.isFeatured && "Featured"]
                        .filter(Boolean)
                        .join(" · ") || "—"}
                    </p>
                  </div>
                </Link>
                <span className="hidden font-relink-neue text-sm text-white/50 md:block">
                  {project.year || "—"}
                </span>
                <ProjectActions id={project.id} liveUrl={project.liveUrl} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
