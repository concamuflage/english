"use client";

import { useState } from "react";

/** Stacks a derivative's numerator above its denominator, e.g. ∂y above ∂t. */
function Fraction({ numerator, denominator }: { numerator: string; denominator: string }) {
  return (
    <span className="chain-rule-fraction" role="math" aria-label={`${numerator} divided by ${denominator}`}>
      <span aria-hidden="true">{numerator}</span>
      <span aria-hidden="true">{denominator}</span>
    </span>
  );
}

/**
 * Presents the handwritten chain-rule question with feedback after a Yes/No choice.
 * Selecting No reveals the missing explicit-t term. Try again hides the feedback.
 * Feedback follows the supplied explanation about Z depending on x, y, t, and s.
 * Explains that f depending on x and y does not imply its t derivative depends only on x and y.
 * Uses stacked ∂ fractions throughout, including the question and answer explanation.
 * Includes all four coordinate derivatives from the notes, e.g. ∂y/∂s = −2s.
 */
export function ChainRuleQuiz() {
  const [selection, setSelection] = useState<"Yes" | "No" | null>(null);
  const correct = selection === "No";

  return (
    <section className="calculus-question" aria-labelledby="chain-rule-question">
      <h1 id="chain-rule-question">Has the chain rule been applied correctly?</h1>
      <p>Let f(x, y) have continuous second partial derivatives, with x = 2st and y = t² − s².</p>
      <p className="calculus-math">
        <Fraction numerator="∂x" denominator="∂t" /> = 2s,{"　"}
        <Fraction numerator="∂y" denominator="∂t" /> = 2t
      </p>
      <p className="calculus-math">
        <Fraction numerator="∂x" denominator="∂s" /> = 2t,{"　"}
        <Fraction numerator="∂y" denominator="∂s" /> = −2s
      </p>
      <p className="calculus-math">
        <Fraction numerator="∂f" denominator="∂t" /> = <Fraction numerator="∂f" denominator="∂x" /><Fraction numerator="∂x" denominator="∂t" /> + <Fraction numerator="∂f" denominator="∂y" /><Fraction numerator="∂y" denominator="∂t" /> = 2s<Fraction numerator="∂f" denominator="∂x" /> + 2t<Fraction numerator="∂f" denominator="∂y" />
      </p>
      <p>Let Z = <Fraction numerator="∂f" denominator="∂t" />. A student applied chain rule and wrote the following.</p>
      <p className="calculus-math">
        <Fraction numerator="∂Z" denominator="∂t" /> = <Fraction numerator="∂Z" denominator="∂x" /><Fraction numerator="∂x" denominator="∂t" /> + <Fraction numerator="∂Z" denominator="∂y" /><Fraction numerator="∂y" denominator="∂t" />.
      </p>
      <fieldset className="calculus-answer-list" aria-describedby="chain-rule-question">
        <legend>Is the student’s formula correct in general? Choose Yes or No.</legend>
        {(["Yes", "No"] as const).map((answer) => (
          <label
            className={`calculus-answer-option${selection === answer ? (correct ? " calculus-answer-correct" : " calculus-answer-wrong") : ""}`}
            key={answer}
          >
            <input
              type="radio"
              name="chain-rule"
              value={answer}
              checked={selection === answer}
              onChange={() => setSelection(answer)}
            />
            <span>{answer}</span>
          </label>
        ))}
      </fieldset>
      <div className="calculus-answer-feedback" role="status" aria-live="polite">
        {selection !== null && (
          <>
            <p className={correct ? "calculus-feedback-correct" : "calculus-feedback-wrong"}>
              <strong>{correct ? "✓ Correct. The answer is No." : "! Not quite. The answer is No."}</strong>
            </p>
            <p>No, because Z depends not only on x and y, but also on t and s. It must contain the explicit <Fraction numerator="∂Z" denominator="∂t" /> term too.</p>
            <p>We should not assume that the first-order partial derivative <Fraction numerator="∂f" denominator="∂t" /> depends only on x and y, even though the original function f depends on x and y.</p>
            <button className="practice-next-button" type="button" onClick={() => setSelection(null)}>Try again</button>
          </>
        )}
      </div>
    </section>
  );
}
