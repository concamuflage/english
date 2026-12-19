import type { Metadata } from "next";
import { BlogListing } from "@/components/BlogListing";

export const metadata: Metadata = {
  title: "品牌出海 — Blog | Bumblebee",
  description: "阅读 Blog 中标记为品牌出海的文章，了解代理商开发、渠道拓展与海外市场经营。",
  alternates: { canonical: "https://bumblebee.work/global-expansion" }
};

/** Filters the combined Blog by its original section tag, e.g. /global-expansion selects 品牌出海. */
export default function GlobalExpansionPage() {
  return <BlogListing section="品牌出海" />;
}
