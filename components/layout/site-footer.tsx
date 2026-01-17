import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/container";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-border bg-brand-surface">
      <Container size="wide">
        <div className="py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="text-sm text-brand-text-muted">
              &copy; {currentYear} {siteConfig.name}. All rights reserved.
            </span>
          </div>
          <nav className="flex items-center gap-6">
            {siteConfig.footerNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-brand-text-muted hover:text-brand-text-primary transition-colors"
              >
                {item.title}
              </Link>
            ))}
            {siteConfig.links.twitter && (
              <a
                href={siteConfig.links.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-brand-text-muted hover:text-brand-text-primary transition-colors"
              >
                Twitter
              </a>
            )}
            {siteConfig.links.linkedin && (
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-brand-text-muted hover:text-brand-text-primary transition-colors"
              >
                LinkedIn
              </a>
            )}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
