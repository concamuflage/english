import type { Metadata } from "next";
import Image from "next/image";
import { InformationTheoryTags } from "@/components/InformationTheoryTags";
import { SectionNav } from "@/components/SectionNav";

export const metadata: Metadata = {
  title: "from joint distribution to conditional distribution | Bumblebee",
  description: "Derive the conditional distribution of a coin flip’s outcome given the selected coin by dividing joint probabilities by the coin’s marginal probability.",
  keywords: ["joint distribution", "conditional probability distribution", "marginal probability", "marginal probability distribution"],
  alternates: { canonical: "https://bumblebee.work/math/information-theory/exercises/joint-to-conditional" }
};

/** Displays a stacked fraction, e.g. 0.54 above 0.60 when conditioning on coin A. */
function Fraction({ numerator, denominator }: { numerator: string; denominator: string }) {
  return (
    <span className="chain-rule-fraction" role="math" aria-label={`${numerator} divided by ${denominator}`}>
      <span aria-hidden="true">{numerator}</span>
      <span aria-hidden="true">{denominator}</span>
    </span>
  );
}

/**
 * Asks for P(Y | X = A) and P(Y | X = B) from the supplied joint probability table.
 * Example: p(Y = Heads | X = A) = 0.54 / 0.60 = 0.9.
 * The solution divides each row by its positive marginal total and starts collapsed.
 * Ends with the supplied annotated diagram, e.g. dividing p(x, y) by p(x) gives p(y | x).
 * Calculates the marginal row totals first, e.g. p(X = A) = 0.54 + 0.06 = 0.60.
 */
export default function JointToConditionalExercisePage() {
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
        <h1 className="section-page-title">from joint distribution to conditional distribution</h1>
        <InformationTheoryTags contentSlug="joint-to-conditional" />
        <p>X is the selected coin (A or B), and Y is the flip’s outcome (Heads or Tails). The joint distribution P(X, Y), including its marginal totals, is given below.</p>
        <table className="entropy-probabilities">
          <caption>Joint distribution P(X, Y)</caption>
          <thead>
            <tr><th scope="col">Selected coin</th><th scope="col">Heads</th><th scope="col">Tails</th><th scope="col">Total</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">Coin A</th><td>0.54</td><td>0.06</td><td>0.60</td></tr>
            <tr><th scope="row">Coin B</th><td>0.08</td><td>0.32</td><td>0.40</td></tr>
            <tr><th scope="row">Total</th><td>0.62</td><td>0.38</td><td>1.00</td></tr>
          </tbody>
        </table>
        <p><strong>Derive the conditional distribution of Y given X.</strong> Find P(Y | X = A) and P(Y | X = B), giving the probabilities of Heads and Tails for each coin.</p>
        <details className="practice-note">
          <summary>Show solution</summary>
          <p className="calculus-math">p(Y = y | X = x) = <Fraction numerator="p(X = x, Y = y)" denominator="p(X = x)" />, for p(X = x) &gt; 0.</p>
          <h2>Calculate the marginal probabilities</h2>
          <p className="calculus-math">p(X = x) = <span className="entropy-sum">∑<sub>y</sub></span> p(X = x, Y = y).</p>
          <p className="calculus-math">p(X = A) = p(X = A, Y = Heads) + p(X = A, Y = Tails) = 0.54 + 0.06 = 0.60.</p>
          <p className="calculus-math">p(X = B) = p(X = B, Y = Heads) + p(X = B, Y = Tails) = 0.08 + 0.32 = 0.40.</p>
          <p>To condition on the selected coin, divide each entry in its row by the marginal probability of selecting that coin.</p>
          <h2>Coin A</h2>
          <p className="calculus-math">p(Y = Heads | X = A) = <Fraction numerator="0.54" denominator="0.60" /> = 0.9.</p>
          <p className="calculus-math">p(Y = Tails | X = A) = <Fraction numerator="0.06" denominator="0.60" /> = 0.1.</p>
          <h2>Coin B</h2>
          <p className="calculus-math">p(Y = Heads | X = B) = <Fraction numerator="0.08" denominator="0.40" /> = 0.2.</p>
          <p className="calculus-math">p(Y = Tails | X = B) = <Fraction numerator="0.32" denominator="0.40" /> = 0.8.</p>
          <table className="entropy-probabilities">
            <caption><mark className="entropy-caption-highlight">Conditional distribution</mark> of Y given X</caption>
            <thead>
              <tr><th scope="col">Selected coin</th><th scope="col">Heads</th><th scope="col">Tails</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">X = A</th><td>0.9</td><td>0.1</td></tr>
              <tr><th scope="row">X = B</th><td>0.2</td><td>0.8</td></tr>
            </tbody>
          </table>
          <p>In the order (Heads, Tails), P(Y | X = A) = (0.9, 0.1) and P(Y | X = B) = (0.2, 0.8). Each conditional distribution sums to 1.</p>
          <figure className="entropy-flow">
            <Image
              src="/images/joint-conditional-distribution-rules-v2.png"
              alt="Annotated diagram with a red hand-drawn loop between the arrows. Conditional distribution p(y | x) becomes joint distribution p(x, y) by multiplying by p(x). Joint distribution p(x, y) becomes conditional distribution p(y | x) by dividing by p(x)."
              width={2220}
              height={812}
              sizes="(max-width: 900px) 100vw, 1000px"
            />
          </figure>
        </details>
      </div>
    </main>
  );
}
