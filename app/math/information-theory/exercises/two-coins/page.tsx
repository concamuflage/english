import { InformationTheoryTags } from "@/components/InformationTheoryTags";
import type { Metadata } from "next";
import { SectionNav } from "@/components/SectionNav";

export const metadata: Metadata = {
  title: "the difference between H(Y|X) and H(Y) | Bumblebee",
  description: "Calculate H(Y | X) and H(Y) when selecting two biased coins with probabilities 0.6 and 0.4. Reveal the solution and compare the uncertainty in bits.",
  keywords: ["conditional entropy"],
  alternates: { canonical: "https://bumblebee.work/math/information-theory/exercises/two-coins" }
};

/**
 * Presents the supplied coin exercise with a collapsible worked solution.
 * Example: p(Y = Heads) = 0.6 × 0.9 + 0.4 × 0.2 = 0.62, giving H(Y) ≈ 0.9580 bits.
 * Base-2 logarithms give bits, and the conditional entropy averages over the selected coin.
 * Uses p for probabilities and P for full distributions, with a conditional entropy topic tag.
 * Topic tags link to grouped blogs and exercises for each related topic.
 */
export default function TwoCoinsExercisePage() {
  return (
    <main className="section-layout">
      <SectionNav
        title="Information Theory"
        href="/math/information-theory"
        parent={{ href: "/math", label: "Math" }}
        items={[{ href: "/math/information-theory#exercises", label: "Exercises" }]}
      />
      <div className="section-content">
        <h1 className="section-page-title">the difference between H(Y|X) and H(Y)</h1>
        <InformationTheoryTags contentSlug="two-coins" />
        <p>Imagine you have two coins, A and B. You randomly select one coin and flip it.</p>
        <ul>
          <li><strong>X</strong> is which coin you select (A or B).</li>
          <li><strong>Y</strong> is the outcome of the flip (Heads or Tails).</li>
        </ul>
        <p>The probabilities of selecting the coins are</p>
        <p className="calculus-math">p(X = A) = 0.6, p(X = B) = 0.4.</p>
        <p>The probabilities of Heads for the two coins are</p>
        <p className="calculus-math">p(Y = Heads | X = A) = 0.9, p(Y = Heads | X = B) = 0.2.</p>
        <ol>
          <li>Calculate H(Y | X) and explain its meaning.</li>
          <li>Calculate H(Y) and explain its meaning.</li>
          <li>Explain the difference between H(Y | X) and H(Y).</li>
        </ol>
        <p>Use base-2 logarithms and give your answers in bits.</p>
        <details className="practice-note">
          <summary>Show solution</summary>
          <h2>H(Y | X)</h2>
          <p>Average the conditional entropies for coins A and B using their selection probabilities.</p>
          <p className="calculus-math">H(Y | X) = 0.6 H(Y | X = A) + 0.4 H(Y | X = B) ≈ 0.5702 bits.</p>
          <p>This is the average uncertainty about the flip’s outcome when you know which coin was selected, before you see the outcome.</p>
          <h2>H(Y)</h2>
          <p>Find the overall probabilities of Heads and Tails by combining both coins.</p>
          <p className="calculus-math">p(Y = Heads) = 0.6 × 0.9 + 0.4 × 0.2 = 0.62.</p>
          <p className="calculus-math">p(Y = Tails) = 1 − 0.62 = 0.38.</p>
          <p className="calculus-math">H(Y) = −0.62 log<sub>2</sub>(0.62) − 0.38 log<sub>2</sub>(0.38) ≈ 0.9580 bits.</p>
          <p>This is the uncertainty about the flip’s outcome when you do not know which coin was selected.</p>
          <h2>The difference</h2>
          <p>H(Y | X = A) and H(Y | X = B) describe the uncertainty for each particular coin. H(Y | X) averages those uncertainties using the selection probabilities 0.6 and 0.4. H(Y) uses the overall outcome probabilities when the selected coin is unknown.</p>
          <p>Knowing the coin helps you predict the outcome because A and B have different probabilities of Heads. On average, knowing X reduces uncertainty about Y by</p>
          <p className="calculus-math">H(Y) − H(Y | X) ≈ 0.3879 bits.</p>
          <p>This reduction is the mutual information I(X; Y). The remaining 0.5702 bits reflects the uncertainty of the flip even when the coin is known. Values are rounded to four decimal places after calculation.</p>
        </details>
      </div>
    </main>
  );
}
