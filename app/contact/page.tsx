import { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { ContactForm } from "@/components/forms/contact-form";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch. I'm always open to conversations with fellow builders.",
};

export default function ContactPage() {
  return (
    <PageShell
      title="Get in Touch"
      description="I'm always interested in conversations with fellow builders. Whether you have a question, want to collaborate, or just want to say hi—reach out."
    >
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Form */}
        <div>
          <h2 className="text-xl font-semibold text-brand-text-primary mb-6">
            Send a message
          </h2>
          <ContactForm />
        </div>

        {/* Other ways to connect */}
        <div>
          <h2 className="text-xl font-semibold text-brand-text-primary mb-6">
            Other ways to connect
          </h2>
          <div className="space-y-6">
            <div className="p-6 rounded-lg border border-brand-border bg-brand-surface">
              <h3 className="text-lg font-semibold text-brand-text-primary mb-2">
                Email
              </h3>
              <p className="text-brand-text-muted mb-2">
                For longer conversations or anything that needs more context.
              </p>
              <a
                href={`mailto:${siteConfig.author.email}`}
                className="text-brand-accent hover:text-brand-accent-hover"
              >
                {siteConfig.author.email}
              </a>
            </div>

            <div className="p-6 rounded-lg border border-brand-border bg-brand-surface">
              <h3 className="text-lg font-semibold text-brand-text-primary mb-2">
                Twitter / X
              </h3>
              <p className="text-brand-text-muted mb-2">
                Best for quick thoughts, links, and real-time conversations.
              </p>
              <a
                href={siteConfig.links.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-accent hover:text-brand-accent-hover"
              >
                {siteConfig.author.twitter}
              </a>
            </div>

            <div className="p-6 rounded-lg border border-brand-border bg-brand-surface">
              <h3 className="text-lg font-semibold text-brand-text-primary mb-2">
                LinkedIn
              </h3>
              <p className="text-brand-text-muted mb-2">
                For professional connections and longer-form updates.
              </p>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-accent hover:text-brand-accent-hover"
              >
                Connect on LinkedIn
              </a>
            </div>
          </div>

          <div className="mt-8 p-6 rounded-lg border border-brand-border bg-brand-surface-alt">
            <h3 className="text-lg font-semibold text-brand-text-primary mb-2">
              Response time
            </h3>
            <p className="text-brand-text-muted text-sm">
              I try to respond to every message, but it might take a few days
              depending on what&apos;s going on. If it&apos;s urgent, Twitter DMs are
              usually faster.
            </p>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
