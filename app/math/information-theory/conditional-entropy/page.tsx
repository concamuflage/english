import { InformationTheoryTags } from "@/components/InformationTheoryTags";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { SectionNav } from "@/components/SectionNav";

export const metadata: Metadata = {
  title: "Calculate Conditional Entropy | Information Theory | Bumblebee",
  description: "Understand conditional entropy step by step. Calculate each coin’s outcome entropy, then take the weighted average to find H(Y | X).",
  alternates: { canonical: "https://bumblebee.work/math/information-theory/conditional-entropy" }
};

/** Aligns successive calculation lines, e.g. coin A's sum, substitution, and 0.7219-bit result. */
function Equation({ left, rows }: { left: ReactNode; rows: ReactNode[] }) {
  return (
    <div className="entropy-equation calculus-math">
      <span className="entropy-equation-left">{left}</span>
      <div>{rows.map((row, index) => <p key={index}>{row}</p>)}</div>
    </div>
  );
}

/**
 * Follows the supplied PDF from conditional distributions to their weighted average entropy.
 * Example: coins with Heads probabilities 0.8 and 0.3, selected with probabilities 0.6 and 0.4,
 * give H(Y | X) ≈ 0.7857 bits. Calculations use full precision before rounding.
 * Uses the uploaded coin-selection diagram directly for the visual interpretation.
 * Centers formula groups with aligned calculation lines to follow the PDF's reading layout.
 * Topic tags link to grouped blogs and exercises for each related topic.
 */
export default function ConditionalEntropyPage() {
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
      <article className="section-content conditional-entropy-article">
        <h1 className="section-page-title">Calculate conditional entropy</h1>
        <InformationTheoryTags contentSlug="conditional-entropy" />
        <p>Imagine you have two coins, A and B. You randomly select one coin and flip it.</p>
        <ul>
          <li><strong>X</strong> is which coin you select (A or B).</li>
          <li><strong>Y</strong> is the outcome of the flip (Heads or Tails).</li>
        </ul>
        <p>The probabilities of selecting the coins are</p>
        <p className="calculus-math">P(X = A) = 0.6, P(X = B) = 0.4.</p>
        <p><strong>H(Y | X) is the average uncertainty about the flip’s outcome after we know which coin was selected.</strong> We still have not seen the outcome.</p>
        <p className="calculus-math">H(Y | X) = <span className="entropy-sum">∑<sub>x</sub></span> P(X = x) H(Y | X = x).</p>
        <p>Since X has two possible values, A and B,</p>
        <p className="calculus-math">H(Y | X) = 0.6 H(Y | X = A) + 0.4 H(Y | X = B).</p>
        <p>To calculate this numerically, we also need the probabilities of Heads and Tails for each coin.</p>

        <h2>Step 1. Conditional probability distributions</h2>
        <table className="entropy-probabilities">
          <caption>Outcome probabilities given the selected coin</caption>
          <thead>
            <tr><th scope="col">Selected coin</th><th scope="col">Heads</th><th scope="col">Tails</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">A</th><td>0.8</td><td>0.2</td></tr>
            <tr><th scope="row">B</th><td>0.3</td><td>0.7</td></tr>
          </tbody>
        </table>
        <p>Use base-2 logarithms to measure entropy in bits.</p>

        <h2>Step 2. Calculate the entropy of coin A</h2>
        <Equation left="H(Y | X = A)" rows={[
          <>= −<span className="entropy-sum">∑<sub>y</sub></span> P(Y = y | X = A) log<sub>2</sub> P(Y = y | X = A)</>,
          <>= −(0.8 log<sub>2</sub> 0.8 + 0.2 log<sub>2</sub> 0.2)</>,
          <>≈ 0.7219 bits.</>
        ]} />
        <p>This is the uncertainty about the outcome when you know coin A was selected.</p>

        <h2>Step 3. Calculate the entropy of coin B</h2>
        <Equation left="H(Y | X = B)" rows={[
          <>= −<span className="entropy-sum">∑<sub>y</sub></span> P(Y = y | X = B) log<sub>2</sub> P(Y = y | X = B)</>,
          <>= −(0.3 log<sub>2</sub> 0.3 + 0.7 log<sub>2</sub> 0.7)</>,
          <>≈ 0.8813 bits.</>
        ]} />
        <p>This is the uncertainty about the outcome when you know coin B was selected.</p>

        <h2>Step 4. Calculate the weighted average</h2>
        <p>Coin A is selected 60% of the time and coin B is selected 40% of the time. Weight each entropy by its coin’s selection probability.</p>
        <Equation left="H(Y | X)" rows={[
          <>= 0.6 H(Y | X = A) + 0.4 H(Y | X = B)</>,
          <>≈ 0.6 × 0.7219 + 0.4 × 0.8813</>,
          <>≈ 0.43314 + 0.35252</>,
          <>≈ <strong>0.7857 bits.</strong></>
        ]} />
        <p>Values are rounded for display. The final answer is calculated before rounding.</p>

        <h2>Visual interpretation</h2>
        <figure className="entropy-flow">
          <Image
            src="/images/conditional-entropy-weighted-average.png"
            alt="Select coin A with probability 0.6 or coin B with probability 0.4. Coin A has Heads 0.8, Tails 0.2, and entropy 0.7219 bits. Coin B has Heads 0.3, Tails 0.7, and entropy 0.8813 bits. Weighting the entropies by 0.6 and 0.4 gives H(Y | X) ≈ 0.7857 bits."
            width={1174}
            height={878}
            sizes="(max-width: 900px) 100vw, 900px"
          />
        </figure>
        <ul>
          <li><span className="calculus-math">H(Y | X = A)</span> is the uncertainty when coin A is selected.</li>
          <li><span className="calculus-math">H(Y | X = B)</span> is the uncertainty when coin B is selected.</li>
          <li><span className="calculus-math">H(Y | X)</span> is the weighted average of these two uncertainties.</li>
        </ul>
        <p><strong>Conditional entropy is the expected value of the individual conditional entropies.</strong></p>
        <p className="calculus-math">H(Y | X) = E<sub>X</sub>(H(Y | X = x)).</p>
        <p><Link href="/math/information-theory/exercises/two-coins">Practice comparing H(Y | X) and H(Y)</Link></p>
      </article>
    </main>
  );
}
