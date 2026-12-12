import type { Metadata } from "next";
import Link from "next/link";
import { SectionNav } from "@/components/SectionNav";

export const metadata: Metadata = {
  title: "Information Theory Explanations and Exercises | Bumblebee",
  description: "Learn conditional entropy step by step, then practice joint and marginal distributions and compare H(Y | X) with H(Y) using two biased coins.",
  alternates: { canonical: "https://bumblebee.work/math/information-theory" }
};

/**
 * Lists explanations and exercises; e.g. conditional-entropy explains the weighted average using two coins.
 * Marginal-distribution asks for both outcome probabilities, e.g. p(Y = Heads) = 0.62.
 * Joint-distribution uses deterministic coins, e.g. p(X = A, Y = Heads) = 0.6.
 * Entropy-of-x-and-y asks why deriving P(Y) adds a step, even though both entropies equal 0.9710 bits here.
 * Marginal-from-joint sums table columns, e.g. p(Y = Heads) = 0.6 + 0 = 0.6.
 * Marginal-probability asks for individual outcome probabilities and carries the marginal probability tag.
 * Joint-to-conditional normalizes each coin's row, e.g. 0.54 / 0.60 gives 0.9.
 * Diagnostic-test-distributions uses prevalence and test accuracy, e.g. p(X = D, Y = +) = 0.001 × 0.99 = 0.00099.
 * Diagnostic-test-entropy finds I(X; Y) = H(X) − H(X | Y) ≈ 0.004185 bits.
 */
export default function InformationTheoryPage() {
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
        <h1 className="section-page-title">Information Theory</h1>
        <section id="explanations" aria-labelledby="information-theory-explanations">
          <h2 id="information-theory-explanations">Explanations</h2>
          <article className="calculus-resource-card">
            <Link href="/math/information-theory/conditional-entropy">
              <h3>Calculate conditional entropy</h3>
              <p>Calculate each coin’s outcome entropy, then take the weighted average.</p>
              <span className="calculus-card-action">Read explanation <span aria-hidden="true">↗</span></span>
            </Link>
          </article>
        </section>
        <section id="exercises" aria-labelledby="information-theory-exercises">
          <h2 id="information-theory-exercises">Exercises</h2>
          <article className="calculus-resource-card">
            <Link href="/math/information-theory/exercises/joint-to-conditional">
              <h3>from joint distribution to conditional distribution</h3>
              <p>Derive the outcome distribution for each coin from a joint probability table.</p>
              <span className="calculus-card-action">Start exercise <span aria-hidden="true">↗</span></span>
            </Link>
          </article>
          <article className="calculus-resource-card">
            <Link href="/math/information-theory/exercises/diagnostic-test-distributions">
              <h3>Calculate distributions for a diagnostic test</h3>
              <p>Use prevalence, sensitivity, and specificity to calculate conditional and joint distributions.</p>
              <span className="calculus-card-action">Start exercise <span aria-hidden="true">↗</span></span>
            </Link>
          </article>
          <article className="calculus-resource-card">
            <Link href="/math/information-theory/exercises/diagnostic-test-entropy">
              <h3>Calculate entropy and mutual information for a diagnostic test</h3>
              <p>Calculate the positive-result probability, H(X), H(X | Y), and I(X; Y).</p>
              <span className="calculus-card-action">Start exercise <span aria-hidden="true">↗</span></span>
            </Link>
          </article>
          <article className="calculus-resource-card">
            <Link href="/math/information-theory/exercises/marginal-probability">
              <h3>Calculate marginal probabilities</h3>
              <p>Find the marginal probabilities of Heads and Tails using a joint probability table.</p>
              <span className="calculus-card-action">Start exercise <span aria-hidden="true">↗</span></span>
            </Link>
          </article>
          <article className="calculus-resource-card">
            <Link href="/math/information-theory/exercises/marginal-from-joint">
              <h3>Calculate the marginal distribution of Y from a joint distribution</h3>
              <p>Use the joint probability table to find the probabilities of Heads and Tails.</p>
              <span className="calculus-card-action">Start exercise <span aria-hidden="true">↗</span></span>
            </Link>
          </article>
          <article className="calculus-resource-card">
            <Link href="/math/information-theory/exercises/entropy-of-x-and-y">
              <h3>Calculate H(X) and H(Y)</h3>
              <p>Calculate both entropies and explain why finding H(Y) takes an extra step.</p>
              <span className="calculus-card-action">Start exercise <span aria-hidden="true">↗</span></span>
            </Link>
          </article>
          <article className="calculus-resource-card">
            <Link href="/math/information-theory/exercises/joint-distribution">
              <h3>Calculate joint distribution from conditional distribution</h3>
              <p>Find the probability of each coin-and-outcome combination using two completely biased coins.</p>
              <span className="calculus-card-action">Start exercise <span aria-hidden="true">↗</span></span>
            </Link>
          </article>
          <article className="calculus-resource-card">
            <Link href="/math/information-theory/exercises/marginal-distribution">
              <h3>the marginal distribution of Y is a weighted mixture of the conditional probability distribution.</h3>
              <p>Find the overall probabilities of Heads and Tails from two biased coins.</p>
              <span className="calculus-card-action">Start exercise <span aria-hidden="true">↗</span></span>
            </Link>
          </article>
          <article className="calculus-resource-card">
            <Link href="/math/information-theory/exercises/two-coins">
              <h3>the difference between H(Y|X) and H(Y)</h3>
              <p>Calculate H(Y | X) and H(Y), explain their meanings, and compare them.</p>
              <span className="calculus-card-action">Start exercise <span aria-hidden="true">↗</span></span>
            </Link>
          </article>
        </section>
      </div>
    </main>
  );
}
