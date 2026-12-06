/** @format */

import { getFeedbacks } from "@/lib/actions/feedbacks";
import { DeleteFeedbackButton } from "./delete-button";
import { Empty, PageHead, labelCls } from "@/features/admin/ui/page-parts";

export default async function AdminFeedbacksPage() {
    const result = await getFeedbacks();
    const feedbacks = result.data || [];

    return (
        <div className="space-y-16">
            <PageHead title="Testimonials" intro="Client feedback and approved quotes." />

            {feedbacks.length === 0 ? (
                <Empty>No testimonials yet.</Empty>
            ) : (
                <div className="grid gap-x-16 gap-y-16 md:grid-cols-2">
                    {feedbacks.map((feedback: any) => (
                        <article key={feedback.id} className="flex flex-col justify-between gap-8">
                            <blockquote className="font-relink-headline text-2xl font-light leading-snug">
                                &ldquo;{feedback.content}&rdquo;
                            </blockquote>
                            <div className="flex items-end justify-between gap-6">
                                <div className="min-w-0">
                                    <p className="truncate font-relink-neue text-sm text-white">
                                        {feedback.name}
                                    </p>
                                    <p className={`${labelCls} mt-1.5 truncate`}>
                                        {[feedback.businessName, feedback.services]
                                            .filter(Boolean)
                                            .join(" · ") || "—"}
                                    </p>
                                </div>
                                <div className="flex shrink-0 items-center gap-6">
                                    <span
                                        className={`font-relink-neue text-[10px] uppercase tracking-[0.2em] ${
                                            feedback.status === "approved"
                                                ? "text-white/40"
                                                : "text-relink-amber"
                                        }`}
                                    >
                                        {feedback.status}
                                    </span>
                                    <DeleteFeedbackButton id={feedback.id} />
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}
