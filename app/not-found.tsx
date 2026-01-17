import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <main className="flex-1 flex items-center justify-center">
      <Container size="narrow" className="text-center py-24">
        <h1 className="text-6xl font-bold text-brand-accent mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-brand-text-primary mb-4">
          Page not found
        </h2>
        <p className="text-brand-text-muted mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Button asChild className="bg-brand-accent hover:bg-brand-accent-hover text-brand-text-primary">
          <Link href="/">Back to Home</Link>
        </Button>
      </Container>
    </main>
  );
}
