import { InformationTheoryTags } from "@/components/InformationTheoryTags";
import type { Metadata } from "next";
import { SectionNav } from "@/components/SectionNav";

export const metadata: Metadata = {
  title: "Calculate the Marginal Distribution of Y from a Joint Distribution | Bumblebee",
  description: "Find the marginal distribution of Y by summing over X in a joint probability table, with a worked solution for Heads and Tails.",
  keywords: ["marginal distribution"],
  alternates: { canonical: "https://bumblebee.work/math/information-theory/exercises/marginal-from-joint" }
};

/**
 * Asks the reader to marginalize the supplied joint distribution over coin selection.
 * Example: p(Y = Heads) = p(X = A, Y = Heads) + p(X = B, Y = Heads) = 0.6 + 0.
 * The solution starts collapsed and uses p for probabilities and P for distributions.
 * Topic tags link to grouped blogs and exercises for each related topic.
 */
export default function MarginalFromJointExercisePage() {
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
        <h1 className="section-page-title">Calculate the marginal distribution of Y from a joint distribution</h1>
        <InformationTheoryTags contentSlug="marginal-from-joint" />
        <p>X is the selected coin (A or B), and Y is the flip’s outcome (Heads or Tails). The joint distribution P(X, Y) is given below.</p>
        <table className="entropy-probabilities">
          <caption>Joint distribution P(X, Y)</caption>
          <thead>
            <tr><th scope="col">Selected coin</th><th scope="col">Y = Heads</th><th scope="col">Y = Tails</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">Coin A</th><td>0.6</td><td>0</td></tr>
            <tr><th scope="row">Coin B</th><td>0</td><td>0.4</td></tr>
          </tbody>
        </table>
        <p><strong>Calculate the marginal distribution P(Y).</strong> Find p(Y = Heads) and p(Y = Tails).</p>
        <details className="practice-note">
          <summary>Show solution</summary>
          <p className="calculus-math">p(Y = y) = <span className="entropy-sum">∑<sub>x</sub></span> p(X = x, Y = y).</p>
          <p>Sum down each column to combine the joint probabilities for coins A and B.</p>
          <p className="calculus-math">p(Y = Heads) = p(X = A, Y = Heads) + p(X = B, Y = Heads) = 0.6 + 0 = 0.6.</p>
          <p className="calculus-math">p(Y = Tails) = p(X = A, Y = Tails) + p(X = B, Y = Tails) = 0 + 0.4 = 0.4.</p>
          <table className="entropy-probabilities">
            <caption>Marginal distribution P(Y)</caption>
            <thead><tr><th scope="col">Outcome</th><th scope="col">Probability</th></tr></thead>
            <tbody>
              <tr><th scope="row">Heads</th><td>0.6</td></tr>
              <tr><th scope="row">Tails</th><td>0.4</td></tr>
            </tbody>
          </table>
          <p>In the order (Heads, Tails), P(Y) = (0.6, 0.4). The probabilities sum to 1.</p>
        </details>
      </div>
    </main>
  );
}
