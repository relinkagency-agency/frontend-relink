/** @format */

import Link from "next/link";
import { getServices } from "@/lib/actions/services";
import { DeleteServiceButton } from "./delete-button";
import {
  Empty,
  PageHead,
  headRowCls,
  labelCls,
} from "@/features/admin/ui/page-parts";

const cols = "grid-cols-[1fr_auto] md:grid-cols-[1fr_80px_80px]";

export default async function AdminServicesPage() {
  const result = await getServices();
  const services = result.data || [];

  return (
    <div className="space-y-16">
      <PageHead
        title="Services"
        intro="What Relink offers."
        cta={{ href: "/admin/services/new", label: "New service" }}
      />

      {services.length === 0 ? (
        <Empty>No services yet.</Empty>
      ) : (
        <div>
          <div className={`${headRowCls} ${cols}`}>
            <span>Service</span>
            <span className="hidden md:block">Order</span>
            <span className="hidden md:block">&nbsp;</span>
          </div>
          <ul>
            {services.map((service: any) => (
              <li
                key={service.id}
                className={`grid items-center gap-x-8 ${cols}`}
              >
                <Link
                  href={`/admin/services/${service.id}`}
                  className="col-span-1 grid cursor-pointer items-center gap-x-8 py-6 md:col-span-2 md:grid-cols-[1fr_80px]"
                >
                  <span className="min-w-0">
                    <span className="block truncate font-relink-neue text-sm text-white">
                      {service.title}
                    </span>
                    <span className={`mt-1.5 block truncate ${labelCls}`}>
                      {service.shortDescription || "—"}
                    </span>
                  </span>
                  <span className="hidden font-relink-neue text-sm text-white/50 md:block">
                    {service.order || 0}
                  </span>
                </Link>
                <div className="flex justify-end">
                  <DeleteServiceButton id={service.id} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
