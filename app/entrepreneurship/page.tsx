import type { Metadata } from "next";
import { BlogListing } from "@/components/BlogListing";

export const metadata: Metadata = {
  title: "Entrepreneurship — Blog | Bumblebee",
  description: "Stories and practical lessons tagged Entrepreneurship, including AI video creation and testing business ideas.",
  alternates: { canonical: "https://bumblebee.work/entrepreneurship" }
};

/** Filters the combined Blog by its original section tag, e.g. /entrepreneurship selects Entrepreneurship. */
export default function EntrepreneurshipPage() {
  return <BlogListing section="Entrepreneurship" />;
}
