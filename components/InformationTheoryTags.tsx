import Link from "next/link";
import { getInformationTheoryTopicPath, informationTheoryContent, informationTheoryTopics } from "@/lib/informationTheoryTopics";

/** Links an entry's tags to grouped topic pages; e.g. two-coins links to conditional entropy. */
export function InformationTheoryTags({ contentSlug }: { contentSlug: string }) {
  const content = informationTheoryContent.find((entry) => entry.slug === contentSlug);
  if (!content) return null;

  return (
    <ul className="exercise-tags" aria-label="Topic tags">
      {content.topics.map((topic) => (
        <li key={topic}>
          <Link href={getInformationTheoryTopicPath(topic)}>{informationTheoryTopics[topic]}</Link>
        </li>
      ))}
    </ul>
  );
}
