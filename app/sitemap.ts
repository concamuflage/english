import type { MetadataRoute } from "next";
import { articles } from "@/lib/content";
import { confusingWordPairs } from "@/lib/confusingWords";
import { getConfusingWordPath } from "@/lib/confusingWordRoutes";
import { getInformationTheoryTopicPath, informationTheoryTopics } from "@/lib/informationTheoryTopics";

export const dynamic = "force-static";

/**
 * Generates the production sitemap during each static build.
 *
 * Example: adding an article with slug `new-study-note` adds
 * `https://bumblebee.work/articles/new-study-note` automatically; `/blog` and its original-section tag pages are listed explicitly.
 * Every merged word group is included once, e.g. `/english/confusing-words/factitious-facetious` and `/english/confusing-words/door-doorway`.
 * Topic pages live directly under English, e.g. `/english/commonly-mispronounced-words`.
 * Meaning practice includes `/english/uncommon-meaning-of-common-words`, starting with inform.
 * Misleading forms and context-dependent meanings retain spendthrift and ingenuous respectively.
 * Math includes `/math/calculus/tangent-plane`, the rotatable tangent-plane post.
 * Cancellation adds `/math/calculus/canceling-height-changes`, exported from test.py.
 * Calculus practice includes `/math/calculus/practices/second-step-error`, the handwritten formula question.
 * The Yes/No quiz lives at `/math/calculus/practices/tangent-plane-existence`.
 * Blog unifies the original sections; /life-experiences filters posts by their original tag.
 * The chain-rule quiz is included at `/math/calculus/practices/chain-rule`.
 * Video vocabulary starts with lurch at `/english/words-through-video`.
 * Information theory includes `/math/information-theory/exercises/two-coins`, the entropy exercise.
 * The worked explanation lives at `/math/information-theory/conditional-entropy`.
 * Marginal distribution practice lives at `/math/information-theory/exercises/marginal-distribution`.
 * Joint distribution practice lives at `/math/information-theory/exercises/joint-distribution`.
 * Comparing H(X) and H(Y) lives at `/math/information-theory/exercises/entropy-of-x-and-y`.
 * Summing a joint table lives at `/math/information-theory/exercises/marginal-from-joint`.
 * Individual marginal probabilities live at `/math/information-theory/exercises/marginal-probability`.
 * Topic pages group blogs and exercises, e.g. `/math/information-theory/topics/conditional-entropy`.
 * Deriving conditional distributions lives at `/math/information-theory/exercises/joint-to-conditional`.
 * Diagnostic-test distributions live at `/math/information-theory/exercises/diagnostic-test-distributions`, e.g. p(X = D, Y = +) = 0.00099.
 * Diagnostic-test entropy practice lives at `/math/information-theory/exercises/diagnostic-test-entropy`, e.g. I(X; Y) ≈ 0.004185 bits.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  // List canonical destinations only; legacy GRE/General URLs and / redirect to these pages.
  const paths = ["/blog", "/english", "/english/confusing-words", "/math", "/math/calculus", "/math/calculus/tangent-plane", "/math/calculus/canceling-height-changes", "/math/calculus/practices/second-step-error", "/math/calculus/practices/tangent-plane-existence", "/entrepreneurship", "/global-expansion", "/life-experiences", "/contact"];
  return [
    ...Object.keys(informationTheoryTopics).map((topic) => ({
      url: `https://bumblebee.work${getInformationTheoryTopicPath(topic)}`
    })),
    { url: "https://bumblebee.work/math/information-theory" },
    { url: "https://bumblebee.work/math/information-theory/conditional-entropy" },
    { url: "https://bumblebee.work/math/information-theory/exercises/two-coins" },
    { url: "https://bumblebee.work/math/information-theory/exercises/marginal-distribution" },
    { url: "https://bumblebee.work/math/information-theory/exercises/joint-distribution" },
    { url: "https://bumblebee.work/math/information-theory/exercises/entropy-of-x-and-y" },
    { url: "https://bumblebee.work/math/information-theory/exercises/marginal-from-joint" },
    { url: "https://bumblebee.work/math/information-theory/exercises/marginal-probability" },
    { url: "https://bumblebee.work/math/information-theory/exercises/joint-to-conditional" },
    { url: "https://bumblebee.work/math/information-theory/exercises/diagnostic-test-distributions" },
    { url: "https://bumblebee.work/math/information-theory/exercises/diagnostic-test-entropy" },
    { url: "https://bumblebee.work/math/calculus/practices/chain-rule" },
    ...paths.map((path) => ({ url: new URL(path, "https://bumblebee.work").href })),
    ...confusingWordPairs.map((pair) => ({
      url: `https://bumblebee.work${getConfusingWordPath(pair.slug)}`
    })),
    { url: "https://bumblebee.work/english/commonly-mispronounced-words" },
    { url: "https://bumblebee.work/english/uncommon-meaning-of-common-words" },
    { url: "https://bumblebee.work/english/words-that-look-misleading" },
    { url: "https://bumblebee.work/english/words-whose-meaning-depends-on-context" },
    { url: "https://bumblebee.work/english/words-through-video" },
    ...articles.map((article) => ({
      url: `https://bumblebee.work/articles/${encodeURIComponent(article.slug)}`
    }))
  ];
}
