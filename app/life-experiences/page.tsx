import type { Metadata } from "next";
import { BlogListing } from "@/components/BlogListing";

export const metadata: Metadata = {
  title: "Life Experiences — Blog | Bumblebee",
  description: "Personal stories tagged Life Experiences, including lessons from everyday problems and discoveries.",
  alternates: { canonical: "https://bumblebee.work/life-experiences" }
};

/** Filters the combined Blog by its original section tag, e.g. /life-experiences selects Life Experiences. */
export default function LifeExperiencesPage() {
  return <BlogListing section="Life Experiences" />;
}
