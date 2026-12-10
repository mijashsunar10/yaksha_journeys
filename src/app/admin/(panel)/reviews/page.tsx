import type { Metadata } from "next";
import { ReviewsManager } from "@/components/admin/ReviewsManager";
import { PageHeader } from "@/components/admin/ui";
import { reviews } from "@/data/admin";

export const metadata: Metadata = { title: "Reviews" };

export default function AdminReviewsPage() {
  return (
    <>
      <PageHeader title="Reviews" text="Approve, add or hide traveller testimonials shown on the website." />
      <ReviewsManager initial={reviews} />
    </>
  );
}
