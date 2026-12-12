import { InformationTheoryTags } from "@/components/InformationTheoryTags";
import type { Metadata } from "next";
import { SectionNav } from "@/components/SectionNav";

export const metadata: Metadata = {
  title: "Calculate Distributions for a Diagnostic Test | Bumblebee",
  description: "Use disease prevalence, test sensitivity, and specificity to calculate conditional and joint probability distributions.",
  keywords: ["diagnostic test", "conditional probability distribution", "joint distribution", "Bayes' theorem"],
  alternates: { canonical: "https://bumblebee.work/math/information-theory/exercises/diagnostic-test-distributions" }
};

/**
 * Practices conditional and joint distributions with a rare-disease diagnostic test.
 * Example: p(X = D, Y = +) = p(Y = + | X = D) p(X = D) = 0.99 × 0.001 = 0.00099.
 * The solution derives the false-positive probability from specificity and stays collapsed.
 */
export default function DiagnosticTestDistributionsExercisePage() {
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
        <h1 className="section-page-title">Calculate distributions for a diagnostic test</h1>
        <InformationTheoryTags contentSlug="diagnostic-test-distributions" />
        <p>A diagnostic test for a rare condition is 99% sensitive and 95% specific. The condition affects 1 in 1,000 people.</p>
        <p>X indicates whether the person has the disease (D) or does not have it (not D). Y is the test result (+ or −).</p>
        <ul>
          <li>Sensitivity: p(+ | D) = 0.99</li>
          <li>Specificity: p(− | not D) = 0.95</li>
          <li>Prevalence: p(D) = 1/1,000</li>
        </ul>
        <ol>
          <li>Calculate the conditional distribution P(Y | X), for people with and without the disease.</li>
          <li>Calculate the joint distribution P(X, Y).</li>
          <li>Calculate the conditional distribution P(X | Y), for both a positive and a negative result.</li>
        </ol>
        <details className="practice-note">
          <summary>Show solution</summary>
          <p>First write the complementary probabilities:</p>
          <p className="calculus-math">p(X = not D) = 1 − 0.001 = 0.999, p(Y = − | X = D) = 1 − 0.99 = 0.01, p(Y = + | X = not D) = 1 − 0.95 = 0.05.</p>

          <h2>1. Conditional distribution P(Y | X)</h2>
          <p>Sensitivity gives the positive-result probability when the person has the disease. Specificity gives the negative-result probability when the person does not have it. The complementary probabilities complete each distribution.</p>
          <table className="entropy-probabilities">
            <caption>Conditional distribution P(Y | X)</caption>
            <thead>
              <tr><th scope="col">Disease status</th><th scope="col">Y = +</th><th scope="col">Y = −</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">X = D</th><td>0.99</td><td>0.01</td></tr>
              <tr><th scope="row">X = not D</th><td>0.05</td><td>0.95</td></tr>
            </tbody>
          </table>
          <p>Each row is a distribution over test results and sums to 1.</p>

          <h2>2. Joint distribution P(X, Y)</h2>
          <p>For each disease status and test result, multiply the disease-status probability by the conditional test-result probability:</p>
          <p className="calculus-math">p(X = x, Y = y) = p(X = x)p(Y = y | X = x).</p>
          <table className="entropy-probabilities">
            <caption>Joint distribution P(X, Y)</caption>
            <thead>
              <tr><th scope="col">X</th><th scope="col">Y = +</th><th scope="col">Y = −</th><th scope="col">Total</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">D</th><td>0.00099</td><td>0.00001</td><td>0.001</td></tr>
              <tr><th scope="row">not D</th><td>0.04995</td><td>0.94905</td><td>0.999</td></tr>
              <tr><th scope="row">Total</th><td>0.05094</td><td>0.94906</td><td>1</td></tr>
            </tbody>
          </table>
          <p>For example, p(X = D, Y = +) = 0.001 × 0.99 = 0.00099, and p(X = not D, Y = +) = 0.999 × 0.05 = 0.04995.</p>

          <h2>3. Conditional distribution P(X | Y)</h2>
          <p>First calculate the marginal probabilities of the test results by weighting each conditional result probability by the prevalence of its disease status:</p>
          <p className="calculus-math">p(Y = +) = p(Y = + | X = D)p(X = D) + p(Y = + | X = not D)p(X = not D) = 0.99 × 0.001 + 0.05 × 0.999 = 0.05094.</p>
          <p className="calculus-math">p(Y = −) = p(Y = − | X = D)p(X = D) + p(Y = − | X = not D)p(X = not D) = 0.01 × 0.001 + 0.95 × 0.999 = 0.94906.</p>
          <p>Divide each joint probability by the marginal probability of its test result:</p>
          <p className="calculus-math">p(X = D | Y = +) = p(X = D, Y = +) / p(Y = +) = 0.00099 / 0.05094 ≈ 0.019435.</p>
          <p className="calculus-math">p(X = not D | Y = +) = p(X = not D, Y = +) / p(Y = +) = 0.04995 / 0.05094 ≈ 0.980565.</p>
          <p className="calculus-math">p(X = D | Y = −) = p(X = D, Y = −) / p(Y = −) = 0.00001 / 0.94906 ≈ 0.00001054.</p>
          <p className="calculus-math">p(X = not D | Y = −) = p(X = not D, Y = −) / p(Y = −) = 0.94905 / 0.94906 ≈ 0.99998946.</p>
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
          <p>Each row is a distribution over disease status and sums to 1.</p>
        </details>
      </div>
    </main>
  );
}
