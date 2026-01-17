import { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "Where I Build",
  description:
    "The companies and projects I'm actively working on. Velocity, Automation Edge, and more.",
};

export default function WhereIBuildPage() {
  const ventures = [
    {
      name: "Velocity",
      role: "Founder & CEO",
      description:
        "Growth infrastructure for modern companies. We help teams build the systems and processes that drive sustainable growth. From strategy to execution.",
      status: "Active",
      link: "#",
    },
    {
      name: "Automation Edge",
      role: "Co-Founder",
      description:
        "AI-powered automation for growth teams. Helping companies do more with less through intelligent workflows and data-driven decision making.",
      status: "Building",
      link: "#",
    },
    {
      name: "Media & Content",
      role: "Creator",
      description:
        "This site, podcasts, and other content aimed at sharing operator knowledge. Building in public, sharing lessons as I learn them.",
      status: "Ongoing",
      link: "#",
    },
  ];

  const investments = [
    {
      name: "Various B2B SaaS",
      description:
        "Angel investments in early-stage companies where I can add operational value. Focus on growth infrastructure, developer tools, and workflow automation.",
    },
    {
      name: "Operator-Led Deals",
      description:
        "Co-investing with other operators on deals where we can bring more than just capital. Pattern matching from the trenches.",
    },
  ];

  return (
    <PageShell
      title="Where I Build"
      description="I'm not just writing about building—I'm in the arena. Here's where I'm putting principles into practice."
    >
      <div className="space-y-16">
        {/* Active Ventures */}
        <section>
          <h2 className="text-2xl font-bold text-brand-text-primary mb-8">
            Active Ventures
          </h2>
          <div className="space-y-6">
            {ventures.map((venture) => (
              <div
                key={venture.name}
                className="p-6 rounded-lg border border-brand-border bg-brand-surface"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-xl font-semibold text-brand-text-primary">
                        {venture.name}
                      </h3>
                      <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-brand-accent-soft text-brand-accent">
                        {venture.status}
                      </span>
                    </div>
                    <p className="text-sm text-brand-text-muted mt-1">
                      {venture.role}
                    </p>
                  </div>
                  {venture.link !== "#" && (
                    <a
                      href={venture.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-brand-accent hover:text-brand-accent-hover"
                    >
                      Visit
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
                <p className="text-brand-text-muted">{venture.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Investing */}
        <section>
          <h2 className="text-2xl font-bold text-brand-text-primary mb-8">
            Investing
          </h2>
          <p className="text-brand-text-muted mb-6">
            I make selective angel investments in companies where I can add
            operational value beyond capital.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {investments.map((investment) => (
              <div
                key={investment.name}
                className="p-6 rounded-lg border border-brand-border bg-brand-surface"
              >
                <h3 className="text-lg font-semibold text-brand-text-primary mb-2">
                  {investment.name}
                </h3>
                <p className="text-brand-text-muted text-sm">
                  {investment.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Open to */}
        <section className="p-8 rounded-lg border border-brand-border bg-brand-surface-alt">
          <h2 className="text-2xl font-bold text-brand-text-primary mb-4">
            Open to conversations about
          </h2>
          <ul className="space-y-3 text-brand-text-muted">
            <li className="flex items-start gap-2">
              <span className="text-brand-accent">→</span>
              Early-stage B2B companies looking for operational support
            </li>
            <li className="flex items-start gap-2">
              <span className="text-brand-accent">→</span>
              Co-building opportunities with other operators
            </li>
            <li className="flex items-start gap-2">
              <span className="text-brand-accent">→</span>
              Advisory roles where I can make a meaningful impact
            </li>
            <li className="flex items-start gap-2">
              <span className="text-brand-accent">→</span>
              Content collaborations and podcast conversations
            </li>
          </ul>
        </section>
      </div>
    </PageShell>
  );
}
