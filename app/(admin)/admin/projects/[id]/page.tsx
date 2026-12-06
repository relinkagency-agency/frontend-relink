/** @format */

import { ProjectForm } from "@/features/admin/ui/project-form";
import { getProjectById } from "@/lib/actions/projects";
import { getServices } from "@/lib/actions/services";
import { notFound } from "next/navigation";

export default async function EditProjectPage({ params }: { params: { id: string } }) {
    const { id } = await params;

    const [projectRes, servicesRes] = await Promise.all([
        getProjectById(parseInt(id)),
        getServices()
    ]);

    if (!projectRes.success || !projectRes.data) {
        notFound();
    }

    const services = servicesRes.data || [];

    return (
        <div className="space-y-12 ">
            <div>
                <h1 className="font-relink-headline text-3xl font-light leading-none text-white md:text-4xl">
                    Edit Project
                </h1>
                <p className="text-white/40 font-[family-name:var(--font-relink-neue)] mt-2">
                    Modify the details of {projectRes.data.title}.
                </p>
            </div>

            <ProjectForm initialData={projectRes.data} availableServices={services} />
        </div>
    );
}
