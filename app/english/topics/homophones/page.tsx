import type { Metadata } from "next";
import Link from "next/link";
import { confusingWordPairs } from "@/lib/confusingWords";
import { getConfusingWordPath } from "@/lib/confusingWordRoutes";

export const metadata: Metadata = {
  title: "Homophones — Blogs and Exercises | Bumblebee",
  description: "Practice English homophones with contextual exercises, including palette and palate.",
  alternates: { canonical: "https://bumblebee.work/english/topics/homophones" }
};

/** Groups homophone content by kind, e.g. palette/palate appears under Exercises. */
export default function HomophonesTopicPage() {
  const pairs = confusingWordPairs.filter((pair) => pair.tags?.includes("homophones"));

  return (
    <main className="section-band topic-content">
      <h1 className="section-page-title">homophones</h1>
      <section aria-labelledby="homophones-blogs">
        <h2 id="homophones-blogs">Blogs</h2>
        <p>No blogs on this topic yet.</p>
      </section>
      <section aria-labelledby="homophones-exercises">
        <h2 id="homophones-exercises">Exercises</h2>
        {pairs.map((pair) => (
          <article className="calculus-resource-card" key={pair.slug}>
            <Link href={getConfusingWordPath(pair.slug)}>
              <h3>{pair.words.join(" / ")}</h3>
              <span className="calculus-card-action">Start exercise <span aria-hidden="true">↗</span></span>
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
