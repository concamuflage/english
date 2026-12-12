import type { Metadata } from "next";
import { SectionNav } from "@/components/SectionNav";
import { ChainRuleQuiz } from "@/components/ChainRuleQuiz";

export const metadata: Metadata = {
  title: "Chain Rule Quiz: Explicit Dependence | Calculus | Bumblebee",
  description: "Test the multivariable chain rule with x = 2st and y = t² − s². Identify a missing term when differentiating twice and check the corrected formula.",
  alternates: { canonical: "https://bumblebee.work/math/calculus/practices/chain-rule" }
};

/** Opens the handwritten chain-rule quiz. Choosing No reveals the missing explicit-t term. */
export default function ChainRuleQuizPage() {
  return (
    <main className="section-layout">
      <SectionNav
        title="Calculus"
        href="/math/calculus"
        parent={{ href: "/math", label: "Math" }}
        items={[
          { href: "/math/calculus#blogs", label: "Blogs" },
          { href: "/math/calculus#practices", label: "Practices" }
        ]}
      />
      <div className="section-content">
        <ChainRuleQuiz />
      </div>
    </main>
  );
}
