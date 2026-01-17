import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { MainNav } from "@/components/navigation/main-nav";
import { MobileNav } from "@/components/navigation/mobile-nav";
import { Container } from "@/components/ui/container";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-brand-border bg-brand-bg/80 backdrop-blur-sm">
      <Container size="wide">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="text-lg font-semibold text-brand-text-primary hover:text-brand-accent transition-colors"
          >
            {siteConfig.name}
          </Link>
          <div className="flex items-center gap-4">
            <MainNav />
            <MobileNav />
          </div>
        </div>
      </Container>
    </header>
  );
}
