import { revalidateTag } from "next/cache";
import { PUBLIC_TAGS } from "@/lib/public-data";

/** Expire public-site cache right after an admin change so the website shows it on the next request. */
export function revalidatePublic(tag: keyof typeof PUBLIC_TAGS) {
  revalidateTag(PUBLIC_TAGS[tag], { expire: 0 });
}
