import { InformationTheoryTags } from "@/components/InformationTheoryTags";
import type { Metadata } from "next";
import { SectionNav } from "@/components/SectionNav";

export const metadata: Metadata = {
  title: "the marginal distribution of Y is a weighted mixture of the conditional probability distribution. | Bumblebee",
  description: "Calculate the marginal distribution of a coin flip’s outcome from coin selection probabilities and conditional Heads probabilities, with a worked solution.",
  keywords: ["marginal distribution", "conditional probability distribution"],
  alternates: { canonical: "https://bumblebee.work/math/information-theory/exercises/marginal-distribution" }
};

/**
 * Asks for the marginal distribution of Y using the supplied two-coin setup.
 * Example: p(Y = Heads) = 0.6 × 0.9 + 0.4 × 0.2 = 0.62.
 * The worked solution stays collapsed until the reader chooses Show solution.
 * A second approach mixes full distributions, e.g. 0.6(0.9, 0.1) + 0.4(0.2, 0.8) = (0.62, 0.38).
 * Uses p for a single probability and P for a full distribution, e.g. P(Y) = (0.62, 0.38).
 * Displays the topic tags marginal distribution and conditional probability distribution below the title.
 * Topic tags link to grouped blogs and exercises for each related topic.
 */
export default function MarginalDistributionExercisePage() {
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
        <h1 className="section-page-title">the marginal distribution of Y is a weighted mixture of the conditional probability distribution.</h1>
        <InformationTheoryTags contentSlug="marginal-distribution" />
        <p>In this exercise, lowercase <strong>p</strong> denotes the probability of a particular outcome, such as p(Y = Heads). Uppercase <strong>P</strong> denotes the whole probability distribution, such as P(Y), which contains the probabilities of both Heads and Tails.</p>
        <p>Imagine you have two coins, A and B. You randomly select one coin and flip it.</p>
        <ul>
          <li><strong>X</strong> is which coin you select (A or B).</li>
          <li><strong>Y</strong> is the outcome of the flip (Heads or Tails).</li>
        </ul>
        <p>The probabilities of selecting the coins are</p>
        <p className="calculus-math">p(X = A) = 0.6, p(X = B) = 0.4.</p>
        <p>The probabilities of Heads for the two coins are</p>
        <p className="calculus-math">p(Y = Heads | X = A) = 0.9, p(Y = Heads | X = B) = 0.2.</p>
        <p><strong>Calculate the marginal distribution of Y.</strong> Find p(Y = Heads) and p(Y = Tails).</p>
        <details className="practice-note">
          <summary>Show solution</summary>
          <h2>Approach 1. Calculate each outcome probability</h2>
          <p className="calculus-math">p(Y = y) = <span className="entropy-sum">∑<sub>x</sub></span> p(X = x) p(Y = y | X = x).</p>
          <p>For each outcome, add its probability through coin A and its probability through coin B, weighted by how often each coin is selected.</p>
          <p className="calculus-math">p(Y = Heads) = p(X = A) p(Y = Heads | X = A) + p(X = B) p(Y = Heads | X = B)</p>
          <p className="calculus-math">= 0.6 × 0.9 + 0.4 × 0.2 = 0.62.</p>
          <p>The conditional Tails probabilities are 1 − 0.9 = 0.1 for coin A and 1 − 0.2 = 0.8 for coin B.</p>
          <p className="calculus-math">p(Y = Tails) = 0.6 × 0.1 + 0.4 × 0.8 = 0.38.</p>
          <table className="entropy-probabilities">
            <caption>Marginal distribution of Y</caption>
            <thead><tr><th scope="col">Outcome</th><th scope="col">Probability</th></tr></thead>
            <tbody>
              <tr><th scope="row">Heads</th><td>0.62</td></tr>
              <tr><th scope="row">Tails</th><td>0.38</td></tr>
            </tbody>
          </table>
          <p>This gives the outcome probabilities when the selected coin is unknown. The probabilities sum to 0.62 + 0.38 = 1.</p>
          <h2>Approach 2. Mix the conditional probability distributions</h2>
          <p className="calculus-math">P(Y) = <span className="entropy-sum">∑<sub>x</sub></span> p(X = x) P(Y | X = x).</p>
          <p>The marginal distribution of Y is a weighted mixture of the conditional probability distributions. Write each distribution as a pair in the order (Heads, Tails).</p>
          <p className="calculus-math">P(Y | X = A) = (0.9, 0.1).</p>
          <p className="calculus-math">P(Y | X = B) = (0.2, 0.8).</p>
          <p>Weight each distribution by the probability of selecting its coin, then add the corresponding entries.</p>
          <p className="calculus-math">P(Y) = p(X = A) P(Y | X = A) + p(X = B) P(Y | X = B)</p>
          <p>Here, p(X = A) = 0.6 is the probability of selecting coin A, and p(X = B) = 0.4 is the probability of selecting coin B. Substituting these selection probabilities gives</p>
          <p className="calculus-math">P(Y) = 0.6 P(Y | X = A) + 0.4 P(Y | X = B)</p>
          <p className="calculus-math">= 0.6(0.9, 0.1) + 0.4(0.2, 0.8)</p>
          <p className="calculus-math">= (0.54, 0.06) + (0.08, 0.32)</p>
          <p className="calculus-math">= (0.62, 0.38).</p>
          <p>Thus the marginal distribution assigns probability 0.62 to Heads and 0.38 to Tails.</p>
        </details>
      </div>
    </main>
  );
}
