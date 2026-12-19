import type { Metadata } from "next";
import { BlogListing } from "@/components/BlogListing";

export const metadata: Metadata = {
  title: "Blog | Bumblebee",
  description: "Personal stories and practical lessons on entrepreneurship, 品牌出海, and life experiences.",
  alternates: { canonical: "https://bumblebee.work/blog" }
};

/** Opens the combined Blog listing, e.g. /blog includes the Hailuo AI comparison and Kindle story. */
export default function BlogPage() {
  return <BlogListing />;
}
