/** @format */

import { ArticleForm } from "@/features/admin/ui/article-form";

export default function NewArticlePage() {
    return (
        <div className="space-y-12 ">
            <div>
                <h1 className="font-relink-headline text-3xl font-light leading-none text-white md:text-4xl">
                    New Article
                </h1>
                <p className="text-white/40 font-[family-name:var(--font-relink-neue)] mt-2">
                    Create fresh content for the Relink news feed.
                </p>
            </div>

            <ArticleForm />
        </div>
    );
}
