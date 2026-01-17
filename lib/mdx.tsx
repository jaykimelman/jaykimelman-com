/**
 * MDX Rendering Component
 * =======================
 * Client-side component for rendering compiled MDX content from Velite.
 *
 * How it works:
 * 1. Velite compiles MDX files to JavaScript strings (stored in essay.body, etc.)
 * 2. This component evaluates that JavaScript using the Function constructor
 * 3. The evaluated code returns a React component
 * 4. We render that component inside our Prose wrapper for consistent typography
 *
 * Note: This is a client component ("use client") because:
 * - The Function constructor approach works better client-side
 * - It allows for dynamic component evaluation
 *
 * @see https://velite.js.org/guide/using-mdx
 */
"use client";

import * as runtime from "react/jsx-runtime";
import { Prose } from "@/components/content/prose";

/**
 * Hook to convert compiled MDX code string into a React component
 *
 * The MDX code from Velite is a string that, when evaluated, returns a module
 * with a default export (the MDX content as a React component).
 *
 * @param code - Compiled MDX JavaScript string from Velite (e.g., essay.body)
 * @returns React component that renders the MDX content
 */
const useMDXComponent = (code: string) => {
  // Create a function from the MDX code string
  // The code expects jsx-runtime to be provided
  const fn = new Function(code);

  // Execute the function with react/jsx-runtime and get the default export
  return fn({ ...runtime }).default;
};

/**
 * Custom MDX components mapping
 * Add custom components here to use in MDX files
 *
 * @example
 * // In velite MDX file:
 * <Callout type="warning">Important note!</Callout>
 *
 * // Add to components object:
 * const components = {
 *   Callout: ({ type, children }) => (
 *     <div className={`callout callout-${type}`}>{children}</div>
 *   ),
 * };
 */
const components = {
  // Add custom MDX components here
  // Example: Callout, CodeBlock, YouTube embed, etc.
};

interface MdxProps {
  /** Compiled MDX code string from Velite content (e.g., essay.body) */
  code: string;
}

/**
 * MDX Rendering Component
 *
 * Renders compiled MDX content within the Prose component for
 * consistent typography styling.
 *
 * @example
 * import { Mdx } from "@/lib/mdx";
 *
 * // In a page component:
 * <Mdx code={essay.body} />
 */
export function Mdx({ code }: MdxProps) {
  const Component = useMDXComponent(code);

  return (
    <Prose>
      <Component components={components} />
    </Prose>
  );
}
