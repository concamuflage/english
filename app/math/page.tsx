import type { Metadata } from "next";
import { SectionNav } from "@/components/SectionNav";

export const metadata: Metadata = {
  title: "Math | Bumblebee",
  description: "Explore mathematics through interactive calculus plots and information theory exercises on entropy and conditional entropy.",
  alternates: { canonical: "https://bumblebee.work/math" }
};

/** Lists mathematical subjects; e.g. Information Theory opens `/math/information-theory`. */
export default function MathPage() {
  return (
    <main className="section-layout">
      <SectionNav
        title="Math"
        href="/math"
        items={[
          { href: "/math/calculus", label: "Calculus" },
          { href: "/math/information-theory", label: "Information Theory" }
        ]}
      />
      <div className="section-content">
        <h1 className="section-page-title">Math</h1>
      </div>
    </main>
  );
}
