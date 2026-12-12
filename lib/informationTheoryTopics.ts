/** Topic labels keyed by their permanent URL slug, e.g. marginal-entropy. */
export const informationTheoryTopics = {
  "marginal-distribution": "marginal distribution",
  "marginal-probability-distribution": "marginal probability distribution",
  "conditional-probability-distribution": "conditional probability distribution",
  "conditional-entropy": "conditional entropy",
  "marginal-entropy": "marginal entropy",
  "mutual-information": "mutual information",
  "marginal-probability": "marginal probability",
  "joint-distribution": "joint distribution"
} as const;

export type InformationTheoryTopic = keyof typeof informationTheoryTopics;

type InformationTheoryContent = {
  slug: string;
  title: string;
  kind: "Blogs" | "Exercises";
  href: string;
  topics: readonly InformationTheoryTopic[];
};

/**
 * Associates each existing article and exercise with the topics it teaches.
 * Example: conditional-entropy appears with its exercise on the conditional entropy topic page.
 */
export const informationTheoryContent: readonly InformationTheoryContent[] = [
  {
    slug: "joint-to-conditional",
    title: "from joint distribution to conditional distribution",
    kind: "Exercises",
    href: "/math/information-theory/exercises/joint-to-conditional",
    topics: ["joint-distribution", "conditional-probability-distribution", "marginal-probability", "marginal-probability-distribution"]
  },
  {
    slug: "diagnostic-test-distributions",
    title: "Calculate distributions for a diagnostic test",
    kind: "Exercises",
    href: "/math/information-theory/exercises/diagnostic-test-distributions",
    topics: ["conditional-probability-distribution", "joint-distribution", "marginal-probability"]
  },
  {
    slug: "diagnostic-test-entropy",
    title: "Calculate entropy and mutual information for a diagnostic test",
    kind: "Exercises",
    href: "/math/information-theory/exercises/diagnostic-test-entropy",
    topics: ["marginal-entropy", "conditional-entropy", "mutual-information", "conditional-probability-distribution"]
  },
  {
    slug: "conditional-entropy",
    title: "Calculate conditional entropy",
    kind: "Blogs",
    href: "/math/information-theory/conditional-entropy",
    topics: ["conditional-entropy", "conditional-probability-distribution"]
  },
  {
    slug: "marginal-probability",
    title: "Calculate marginal probabilities",
    kind: "Exercises",
    href: "/math/information-theory/exercises/marginal-probability",
    topics: ["marginal-probability", "marginal-distribution", "joint-distribution"]
  },
  {
    slug: "marginal-from-joint",
    title: "Calculate the marginal distribution of Y from a joint distribution",
    kind: "Exercises",
    href: "/math/information-theory/exercises/marginal-from-joint",
    topics: ["marginal-distribution", "marginal-probability", "joint-distribution"]
  },
  {
    slug: "entropy-of-x-and-y",
    title: "Calculate H(X) and H(Y)",
    kind: "Exercises",
    href: "/math/information-theory/exercises/entropy-of-x-and-y",
    topics: ["marginal-entropy", "marginal-distribution"]
  },
  {
    slug: "joint-distribution",
    title: "Calculate joint distribution from conditional distribution",
    kind: "Exercises",
    href: "/math/information-theory/exercises/joint-distribution",
    topics: ["joint-distribution", "conditional-probability-distribution"]
  },
  {
    slug: "marginal-distribution",
    title: "the marginal distribution of Y is a weighted mixture of the conditional probability distribution.",
    kind: "Exercises",
    href: "/math/information-theory/exercises/marginal-distribution",
    topics: ["marginal-distribution", "conditional-probability-distribution", "marginal-probability"]
  },
  {
    slug: "two-coins",
    title: "the difference between H(Y|X) and H(Y)",
    kind: "Exercises",
    href: "/math/information-theory/exercises/two-coins",
    topics: ["conditional-entropy", "marginal-entropy", "marginal-distribution"]
  }
];

/** Creates a topic URL, e.g. marginal-distribution opens its grouped related-content page. */
export function getInformationTheoryTopicPath(topic: string) {
  return `/math/information-theory/topics/${encodeURIComponent(topic)}`;
}
