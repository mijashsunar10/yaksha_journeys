import type { Metadata } from "next";
import { Suspense } from "react";
import { ReviewsManager, type AdminReview } from "@/components/admin/ReviewsManager";
import { PageHeader } from "@/components/admin/ui";
import { requireAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const metadata: Metadata = { title: "Reviews" };

async function ReviewsData() {
  await requireAdminSession();
  const rows = await prisma.review.findMany({
    orderBy: { createdAt: "desc" },
  });

  const initial: AdminReview[] = rows.map((r) => ({
    id: r.id,
    code: r.code,
    name: r.name,
    from: r.from,
    trip: r.trip,
    rating: r.rating,
    quote: r.quote,
    published: r.published,
  }));

  return <ReviewsManager initial={initial} />;
}

export default function AdminReviewsPage() {
  return (
    <>
      <PageHeader title="Reviews" text="Approve, add or hide traveller testimonials shown on the website." />
      <Suspense fallback={<div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">Loading reviews…</div>}>
        <ReviewsData />
      </Suspense>
    </>
  );
}
