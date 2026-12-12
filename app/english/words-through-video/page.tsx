import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Words Through Video Demonstrations | Bumblebee",
  description: "Learn English vocabulary through video demonstrations. Start with lurch, a sudden, unsteady movement, with a definition and contextual example.",
  alternates: { canonical: "https://bumblebee.work/english/words-through-video" }
};

/**
 * Lists vocabulary in the video-demonstration section, starting with lurch.
 * Example: the bus lurched forward, causing standing passengers to grab the handrails.
 */
export default function WordsThroughVideoPage() {
  return (
    <main className="section-band">
      <Link href="/english">English</Link>
      <h1 className="section-page-title">Words that can only be understood through a video demonstration</h1>
      <article className="video-word-entry" aria-labelledby="lurch-heading">
        <h2 id="lurch-heading">Lurch</h2>
        <p>To move suddenly and unsteadily, often forward or sideways.</p>
        <p>The bus lurched forward, and the standing passengers grabbed the handrails to keep their balance.</p>
      </article>
    </main>
  );
}
