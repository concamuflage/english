import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionNav } from "@/components/SectionNav";
import { getInformationTheoryTopicPath, informationTheoryContent, informationTheoryTopics, type InformationTheoryTopic } from "@/lib/informationTheoryTopics";

type TopicPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

/** Exports every topic page, e.g. /math/information-theory/topics/marginal-distribution. */
export function generateStaticParams() {
  return Object.keys(informationTheoryTopics).map((slug) => ({ slug }));
}

/** Validates incoming topic slugs, e.g. an unknown topic returns the site's 404 page. */
function getTopic(slug: string): InformationTheoryTopic {
  if (!Object.hasOwn(informationTheoryTopics, slug)) notFound();
  return slug as InformationTheoryTopic;
}

/** Sets a unique title, description, and canonical URL, e.g. conditional entropy topic metadata. */
export async function generateMetadata({ params }: TopicPageProps): Promise<Metadata> {
  const topic = getTopic((await params).slug);
  const label = informationTheoryTopics[topic];
  return {
    title: `${label} — Blogs and Exercises | Bumblebee`,
    description: `Explore ${label} through related information theory blogs and practice exercises.`,
    alternates: { canonical: `https://bumblebee.work${getInformationTheoryTopicPath(topic)}` }
  };
}

/**
 * Groups all related content under Blogs and Exercises for the selected topic.
 * Example: conditional entropy shows the worked explanation under Blogs and two-coins under Exercises.
 * An empty group states that no content has been added yet.
 */
export default async function InformationTheoryTopicPage({ params }: TopicPageProps) {
  const topic = getTopic((await params).slug);
  const content = informationTheoryContent.filter((entry) => entry.topics.includes(topic));
  return (
    <main className="section-layout">
      <SectionNav
        title="Information Theory"
        href="/math/information-theory"
        parent={{ href: "/math", label: "Math" }}
        items={[
          { href: "#blogs", label: "Blogs" },
          { href: "#exercises", label: "Exercises" }
        ]}
      />
      <div className="section-content topic-content">
        <h1 className="section-page-title">{informationTheoryTopics[topic]}</h1>
        {(["Blogs", "Exercises"] as const).map((kind) => {
          const entries = content.filter((entry) => entry.kind === kind);
          return (
            <section id={kind.toLowerCase()} aria-labelledby={`topic-${kind.toLowerCase()}`} key={kind}>
              <h2 id={`topic-${kind.toLowerCase()}`}>{kind}</h2>
              {entries.length === 0 && <p>No {kind.toLowerCase()} on this topic yet.</p>}
              {entries.map((entry) => (
                <article className="calculus-resource-card" key={entry.slug}>
                  <Link href={entry.href}>
                    <h3>{entry.title}</h3>
                    <span className="calculus-card-action">{kind === "Blogs" ? "Read blog" : "Start exercise"} <span aria-hidden="true">↗</span></span>
                  </Link>
                </article>
              ))}
            </section>
          );
        })}
      </div>
    </main>
  );
}
