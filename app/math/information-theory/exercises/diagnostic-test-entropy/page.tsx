import { InformationTheoryTags } from "@/components/InformationTheoryTags";
import type { Metadata } from "next";
import Link from "next/link";
import { SectionNav } from "@/components/SectionNav";

export const metadata: Metadata = {
  title: "Calculate Entropy and Mutual Information for a Diagnostic Test | Bumblebee",
  description: "Calculate a positive test result probability, disease-status entropy, conditional entropy, and mutual information for a rare condition.",
  keywords: ["diagnostic test", "conditional entropy", "marginal entropy", "mutual information"],
  alternates: { canonical: "https://bumblebee.work/math/information-theory/exercises/diagnostic-test-entropy" }
};

/**
 * Practices entropy and mutual information using a diagnostic test with 1-in-1,000 prevalence.
 * Example: H(X) = −0.001 log₂(0.001) − 0.999 log₂(0.999) ≈ 0.011408 bits.
 * Question 3 points to the previous diagnostic-test exercise for P(X | Y).
 */
export default function DiagnosticTestEntropyExercisePage() {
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
        <h1 className="section-page-title">Calculate entropy and mutual information for a diagnostic test</h1>
        <InformationTheoryTags contentSlug="diagnostic-test-entropy" />
        <p>A diagnostic test for a rare condition is 99% sensitive and 95% specific. The condition affects 1 in 1,000 people.</p>
        <p>X indicates whether the person has the disease (D) or does not have it (not D). Y is the test result (+ or −).</p>
        <ul>
          <li>Sensitivity: p(+ | D) = 0.99</li>
          <li>Specificity: p(− | not D) = 0.95</li>
          <li>Prevalence: p(D) = 1/1,000</li>
        </ul>
        <ol>
          <li>If a randomly chosen person tests positive, what is the probability they have the condition?</li>
          <li>Calculate the entropy H(X).</li>
          <li>Calculate the conditional probability distribution P(X | Y).</li>
          <li>Calculate the overall conditional entropy H(X | Y).</li>
          <li>Calculate the mutual information I(X; Y).</li>
        </ol>
        <details className="practice-note">
          <summary>Show solution</summary>
          <h2>1. Probability of disease given a positive test</h2>
          <p>First calculate the probability of a positive result by combining the test-result probabilities for both disease statuses:</p>
          <p className="calculus-math">p(Y = +) = p(Y = + | X = D)p(X = D) + p(Y = + | X = not D)p(X = not D) = 0.99 × 0.001 + 0.05 × 0.999 = 0.05094.</p>
          <p className="calculus-math">p(X = D | Y = +) = p(Y = + | X = D)p(X = D) / p(Y = +) = (0.99 × 0.001) / 0.05094 ≈ 0.019435 ≈ 1.94%.</p>

          <h2>2. Entropy H(X)</h2>
          <p>p(X = D) = 0.001, and p(X = not D) = 0.999:</p>
          <p className="calculus-math">H(X) = −0.001 log₂(0.001) − 0.999 log₂(0.999) ≈ 0.011408 bits.</p>

          <h2>3. Conditional distribution P(X | Y)</h2>
          <p>For the derivation, see the previous exercise: <Link href="/math/information-theory/exercises/diagnostic-test-distributions">Calculate distributions for a diagnostic test</Link>.</p>
          <table className="entropy-probabilities">
            <caption>Conditional distribution P(X | Y)</caption>
            <thead>
              <tr><th scope="col">Y</th><th scope="col">X = D</th><th scope="col">X = not D</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">Y = +</th><td>0.019435</td><td>0.980565</td></tr>
              <tr><th scope="row">Y = −</th><td>0.00001054</td><td>0.99998946</td></tr>
            </tbody>
          </table>
          <p>Each row is a conditional distribution over disease status for the given test result.</p>

          <h2>4. Conditional entropy H(X | Y)</h2>
          <p>Use the test-result probabilities to take a weighted average of the entropy of X for each result:</p>
          <p className="calculus-math">p(Y = −) = p(Y = − | X = D)p(X = D) + p(Y = − | X = not D)p(X = not D) = 0.01 × 0.001 + 0.95 × 0.999 = 0.94906.</p>
          <p className="calculus-math">H(X | Y) = p(Y = +)H(X | Y = +) + p(Y = −)H(X | Y = −).</p>
          <p>Using the conditional distributions from the previous exercise:</p>
          <p className="calculus-math">H(X | Y = +) = −0.0194346 log₂(0.0194346) − 0.9805654 log₂(0.9805654) ≈ 0.138254 bits.</p>
          <p className="calculus-math">H(X | Y = −) = −0.0000105367 log₂(0.0000105367) − 0.9999894633 log₂(0.9999894633) ≈ 0.0001894 bits.</p>
          <p className="calculus-math">H(X | Y) = 0.05094 × 0.138254 + 0.94906 × 0.0001894 ≈ 0.007222 bits.</p>

          <h2>5. Mutual information I(X; Y)</h2>
          <p>Mutual information is the reduction in uncertainty about X after observing Y:</p>
          <p className="calculus-math">I(X; Y) = H(X) − H(X | Y) = 0.011408 − 0.007222 ≈ 0.004185 bits.</p>
        </details>
      </div>
    </main>
  );
}
