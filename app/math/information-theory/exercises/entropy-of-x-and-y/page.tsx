import { InformationTheoryTags } from "@/components/InformationTheoryTags";
import type { Metadata } from "next";
import { SectionNav } from "@/components/SectionNav";

export const metadata: Metadata = {
  title: "Calculate H(X) and H(Y) | Information Theory | Bumblebee",
  description: "Calculate the entropy of coin selection and flip outcome for two completely biased coins. Explain the extra step needed to obtain Y’s marginal distribution.",
  keywords: ["marginal entropy", "marginal distribution"],
  alternates: { canonical: "https://bumblebee.work/math/information-theory/exercises/entropy-of-x-and-y" }
};

/**
 * Asks for H(X), H(Y), and why deriving Y's distribution adds a calculation step.
 * Example: both entropies are −0.6 log2(0.6) − 0.4 log2(0.4) ≈ 0.9710 bits.
 * Topic tags identify marginal entropy and marginal distribution beneath the title.
 * Topic tags link to grouped blogs and exercises for each related topic.
 * Highlights "Conditional distribution" in the supplied table caption.
 * Contrasts deriving a marginal from conditional distributions with summing a joint table.
 */
export default function EntropyOfXAndYExercisePage() {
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
        <h1 className="section-page-title">Calculate H(X) and H(Y)</h1>
        <InformationTheoryTags contentSlug="entropy-of-x-and-y" />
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
        <ol>
          <li>Calculate H(X).</li>
          <li>Calculate H(Y).</li>
          <li>Why is H(Y) more complex to calculate from the given information?</li>
        </ol>
        <p>Use base-2 logarithms and give your answers in bits.</p>
        <details className="practice-note">
          <summary>Show solution</summary>
          <h2>H(X)</h2>
          <p>The distribution P(X) is given directly by the coin-selection probabilities.</p>
          <p className="calculus-math">H(X) = −0.6 log<sub>2</sub>(0.6) − 0.4 log<sub>2</sub>(0.4) ≈ 0.9710 bits.</p>
          <h2>H(Y)</h2>
          <p>First calculate the marginal distribution P(Y) by combining the conditional outcome probabilities with the coin-selection probabilities.</p>
          <p><strong>Reminder</strong> — the given table contains conditional distributions. To obtain the marginal distribution, weight each conditional probability by its coin-selection probability.</p>
          <p className="calculus-math">p(Y = y) = <span className="entropy-sum">∑<sub>x</sub></span> p(X = x) p(Y = y | X = x).</p>
          <p>If the table instead gave the joint distribution, its entries would already include the coin-selection probabilities, so we would sum them directly.</p>
          <p className="calculus-math">p(Y = y) = <span className="entropy-sum">∑<sub>x</sub></span> p(X = x, Y = y).</p>
          <p className="calculus-math">p(Y = Heads) = 0.6 × 1 + 0.4 × 0 = 0.6.</p>
          <p className="calculus-math">p(Y = Tails) = 0.6 × 0 + 0.4 × 1 = 0.4.</p>
          <p className="calculus-math">H(Y) = −0.6 log<sub>2</sub>(0.6) − 0.4 log<sub>2</sub>(0.4) ≈ 0.9710 bits.</p>
          <h2>Why does H(Y) take an extra step?</h2>
          <p>P(X) is provided directly. For Y, the table gives conditional distributions P(Y | X = A) and P(Y | X = B). We first combine them to obtain P(Y), then use that marginal distribution in the entropy formula.</p>
        </details>
      </div>
    </main>
  );
}
