/** @format */

import { db } from "@/lib/db";
import { media } from "@/lib/db/schema";
import { desc } from "drizzle-orm";
import { MediaGrid } from "@/features/admin/ui/media-grid";
import { Empty, PageHead } from "@/features/admin/ui/page-parts";

export default async function MediaLibraryPage() {
    const allMedia = await db.query.media.findMany({
        orderBy: desc(media.id),
    });

    return (
        <div className="space-y-16">
            <PageHead title="Media" intro="Every uploaded asset in one place." />
            {allMedia.length > 0 ? (
                <MediaGrid items={allMedia} />
            ) : (
                <Empty>The library is empty.</Empty>
            )}
        </div>
    );
}
