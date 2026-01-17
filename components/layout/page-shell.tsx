import { Container } from "@/components/ui/container";

interface PageShellProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  size?: "default" | "narrow" | "wide";
}

export function PageShell({ children, title, description, size = "default" }: PageShellProps) {
  return (
    <main className="flex-1">
      <Container size={size} className="py-16 md:py-24">
        {(title || description) && (
          <header className="mb-12">
            {title && (
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-brand-text-primary">
                {title}
              </h1>
            )}
            {description && (
              <p className="mt-4 text-lg text-brand-text-muted max-w-2xl">
                {description}
              </p>
            )}
          </header>
        )}
        {children}
      </Container>
    </main>
  );
}
