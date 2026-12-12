import { InformationTheoryTags } from "@/components/InformationTheoryTags";
import type { Metadata } from "next";
import Image from "next/image";
import { SectionNav } from "@/components/SectionNav";

export const metadata: Metadata = {
  title: "Calculate Marginal Probabilities from a Joint Table | Bumblebee",
  description: "Use a joint probability table for two coins to calculate the marginal probabilities of Heads and Tails, with a collapsible worked solution.",
  keywords: ["marginal probability"],
  alternates: { canonical: "https://bumblebee.work/math/information-theory/exercises/marginal-probability" }
};

/**
 * Presents the supplied joint table and asks for individual marginal outcome probabilities.
 * Example: p(Y = Heads) = 0.6 + 0 = 0.6 after summing over the selected coin.
 * The solution stays hidden until the reader opens Show solution.
 * Ends with the uploaded table showing the marginal row P(Y) = (0.6, 0.4).
 * Topic tags link to grouped blogs and exercises for each related topic.
 */
export default function MarginalProbabilityExercisePage() {
  return (
    <main className="section-layout">
      <SectionNav
        title="Information Theory"
        href="/math/information-theory"
        parent={{ href: "/math", label: "Math" }}
        items={[
          { href: "/math/information-theory#explanations", label: "Explanations" },
          { href: "/math/information-theory#exercises", label: "Exercises" }
        ]}
      />
      <div className="section-content">
        <h1 className="section-page-title">Calculate marginal probabilities</h1>
        <InformationTheoryTags contentSlug="marginal-probability" />
        <p>X is the selected coin (A or B), and Y is the flip’s outcome (Heads or Tails). The joint distribution P(X, Y) is given below.</p>
        <table className="entropy-probabilities">
          <caption>Joint distribution P(X, Y)</caption>
          <thead>
            <tr><th scope="col">Selected coin</th><th scope="col">Heads</th><th scope="col">Tails</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">Coin A</th><td>0.6</td><td>0</td></tr>
            <tr><th scope="row">Coin B</th><td>0</td><td>0.4</td></tr>
          </tbody>
        </table>
        <p>Calculate the following marginal probabilities.</p>
        <ol>
          <li>p(Y = Heads)</li>
          <li>p(Y = Tails)</li>
        </ol>
        <details className="practice-note">
          <summary>Show solution</summary>
          <p className="calculus-math">p(Y = y) = <span className="entropy-sum">∑<sub>x</sub></span> p(X = x, Y = y).</p>
          <p>Add the joint probabilities in each outcome’s column across coins A and B.</p>
          <p className="calculus-math">p(Y = Heads) = p(X = A, Y = Heads) + p(X = B, Y = Heads) = 0.6 + 0 = 0.6.</p>
          <p className="calculus-math">p(Y = Tails) = p(X = A, Y = Tails) + p(X = B, Y = Tails) = 0 + 0.4 = 0.4.</p>
          <p>The marginal probability of Heads is 0.6, and the marginal probability of Tails is 0.4. These describe the outcomes without specifying which coin was selected.</p>
          <figure className="entropy-flow">
            <Image
              src="/images/marginal-probability-answer.png"
              alt="Joint probability table with coin A entries 0.6 for Heads and 0 for Tails, and coin B entries 0 for Heads and 0.4 for Tails. The bottom marginal distribution row P(Y) gives Heads 0.6 and Tails 0.4."
              width={1602}
              height={320}
              sizes="(max-width: 900px) 100vw, 1000px"
            />
            <figcaption>P(Y) is the marginal distribution.</figcaption>
          </figure>
        </details>
      </div>
    </main>
  );
}
