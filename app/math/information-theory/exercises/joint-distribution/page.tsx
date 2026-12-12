import { InformationTheoryTags } from "@/components/InformationTheoryTags";
import type { Metadata } from "next";
import { SectionNav } from "@/components/SectionNav";

export const metadata: Metadata = {
  title: "Calculate joint distribution from conditional distribution | Bumblebee",
  description: "Find the joint distribution of coin selection and flip outcome when coin A always lands on Heads and coin B always lands on Tails, with a worked solution.",
  alternates: { canonical: "https://bumblebee.work/math/information-theory/exercises/joint-distribution" }
};

/**
 * Turns the supplied deterministic-coin setup into a joint-distribution exercise.
 * Example: p(X = A, Y = Heads) = 0.6 × 1 = 0.6, while p(X = A, Y = Tails) = 0.
 * Uses p for individual probabilities and reveals the solution only when opened.
 * Topic tags link to grouped blogs and exercises for each related topic.
 * Highlights "Conditional distribution" in the supplied table caption.
 */
export default function JointDistributionExercisePage() {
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
        <h1 className="section-page-title">Calculate joint distribution from conditional distribution</h1>
        <InformationTheoryTags contentSlug="joint-distribution" />
        <p>Suppose we have two completely biased coins.</p>
        <ul>
          <li><strong>Coin A</strong> always lands on Heads.</li>
          <li><strong>Coin B</strong> always lands on Tails.</li>
        </ul>
        <p>Randomly select one coin and flip it. Let X represent which coin we select, and Y represent the outcome of the flip.</p>
        <p>We select the coins with probabilities</p>
        <p className="calculus-math">p(X = A) = 0.6, p(X = B) = 0.4.</p>
        <table className="entropy-probabilities">
          <caption><mark className="entropy-caption-highlight">Conditional distribution</mark> of Y given the selected coin</caption>
          <thead>
            <tr><th scope="col">Selected coin</th><th scope="col">Heads</th><th scope="col">Tails</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">X = A</th><td>1</td><td>0</td></tr>
            <tr><th scope="row">X = B</th><td>0</td><td>1</td></tr>
          </tbody>
        </table>
        <p><strong>Calculate the joint distribution P(X, Y).</strong> Give the probability of each of the four combinations of selected coin and flip outcome.</p>
        <details className="practice-note">
          <summary>Show solution</summary>
          <p className="calculus-math">p(X = x, Y = y) = p(X = x) p(Y = y | X = x).</p>
          <p>Multiply each conditional outcome probability by the probability of selecting its coin.</p>
          <p className="calculus-math">p(X = A, Y = Heads) = 0.6 × 1 = 0.6.</p>
          <p className="calculus-math">p(X = A, Y = Tails) = 0.6 × 0 = 0.</p>
          <p className="calculus-math">p(X = B, Y = Heads) = 0.4 × 0 = 0.</p>
          <p className="calculus-math">p(X = B, Y = Tails) = 0.4 × 1 = 0.4.</p>
          <table className="entropy-probabilities">
            <caption>Joint distribution P(X, Y)</caption>
            <thead>
              <tr><th scope="col">Selected coin</th><th scope="col">Y = Heads</th><th scope="col">Y = Tails</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">X = A</th><td>0.6</td><td>0</td></tr>
              <tr><th scope="row">X = B</th><td>0</td><td>0.4</td></tr>
            </tbody>
          </table>
          <p>Each entry is the probability that both the selected coin and the outcome take the indicated values. All four entries sum to 0.6 + 0 + 0 + 0.4 = 1.</p>
        </details>
      </div>
    </main>
  );
}
