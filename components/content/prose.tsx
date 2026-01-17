import { cn } from "@/lib/utils";

interface ProseProps {
  children: React.ReactNode;
  className?: string;
}

export function Prose({ children, className }: ProseProps) {
  return (
    <div
      className={cn(
        "prose prose-invert max-w-none",
        // Headings
        "prose-headings:text-brand-text-primary prose-headings:font-semibold",
        "prose-h1:text-3xl prose-h1:md:text-4xl prose-h1:mb-8",
        "prose-h2:text-2xl prose-h2:md:text-3xl prose-h2:mt-12 prose-h2:mb-6",
        "prose-h3:text-xl prose-h3:md:text-2xl prose-h3:mt-8 prose-h3:mb-4",
        // Paragraphs
        "prose-p:text-brand-text-muted prose-p:leading-relaxed",
        // Links
        "prose-a:text-brand-accent prose-a:no-underline hover:prose-a:underline",
        // Lists
        "prose-li:text-brand-text-muted prose-li:marker:text-brand-border",
        // Blockquotes
        "prose-blockquote:border-l-brand-accent prose-blockquote:bg-brand-surface prose-blockquote:py-1 prose-blockquote:px-4 prose-blockquote:rounded-r-md",
        "prose-blockquote:text-brand-text-muted prose-blockquote:not-italic",
        // Code
        "prose-code:text-brand-accent prose-code:bg-brand-surface prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none",
        "prose-pre:bg-brand-surface prose-pre:border prose-pre:border-brand-border",
        // Strong/bold
        "prose-strong:text-brand-text-primary prose-strong:font-semibold",
        // Horizontal rules
        "prose-hr:border-brand-border",
        // Images
        "prose-img:rounded-lg prose-img:border prose-img:border-brand-border",
        className
      )}
    >
      {children}
    </div>
  );
}
