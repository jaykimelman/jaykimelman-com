import { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "Philosophy",
  description:
    "The operating principles that guide how I think about building companies. My mental models, laid bare.",
};

export default function PhilosophyPage() {
  const principles = [
    {
      title: "Execution beats strategy",
      description:
        "A decent strategy executed relentlessly will outperform a brilliant strategy executed poorly. Most companies don't fail because of bad ideas—they fail because they can't execute. Focus on building the machine that builds the product.",
    },
    {
      title: "Speed is a feature",
      description:
        "The companies that win are usually the ones that move fastest. Not recklessly—but with urgency. Bias toward action. Make decisions with 70% of the information you wish you had. You can always course-correct.",
    },
    {
      title: "Constraints breed creativity",
      description:
        "Unlimited resources lead to unfocused teams. The best work often happens when you're forced to prioritize ruthlessly. Embrace constraints—they force you to find the essential.",
    },
    {
      title: "Distribution is underrated",
      description:
        "Product is table stakes. The companies that scale are the ones that figure out distribution. How do you reach customers? How do you keep them? This is where most startups fail.",
    },
    {
      title: "Culture is what you tolerate",
      description:
        "Not what you write on the wall. Culture is defined by the worst behavior you accept from your highest performers. It's the decisions you make when no one is watching.",
    },
    {
      title: "Simplicity scales",
      description:
        "Complexity is a tax on everything you do. Simple products, simple processes, simple communication. If you can't explain something simply, you don't understand it well enough.",
    },
    {
      title: "Measure what matters",
      description:
        "But don't confuse metrics with goals. Metrics are proxies for what you care about—don't optimize the proxy at the expense of the thing itself. Know what you're actually trying to achieve.",
    },
    {
      title: "Operators over spectators",
      description:
        "The best insights come from people who've actually done the work. Theory is useful, but experience is irreplaceable. Learn from people with scars, not slides.",
    },
  ];

  return (
    <PageShell
      title="Philosophy"
      description="The operating principles that guide how I think about building. These aren't universal truths—they're the mental models I've found useful."
    >
      <div className="space-y-8">
        {principles.map((principle, index) => (
          <div
            key={principle.title}
            className="p-6 rounded-lg border border-brand-border bg-brand-surface"
          >
            <div className="flex items-start gap-4">
              <span className="text-2xl font-bold text-brand-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="text-xl font-semibold text-brand-text-primary mb-3">
                  {principle.title}
                </h2>
                <p className="text-brand-text-muted leading-relaxed">
                  {principle.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 p-8 rounded-lg border border-brand-border bg-brand-surface-alt text-center">
        <p className="text-brand-text-muted italic">
          &quot;These principles aren&apos;t rules—they&apos;re defaults. The
          best operators know when to break them.&quot;
        </p>
      </div>
    </PageShell>
  );
}
