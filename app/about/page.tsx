import { AboutShowcase } from "@/components/portfolio/about-showcase";

export default function AboutPage() {
  return (
    <div className="h-[100dvh] overflow-hidden bg-[var(--background)]">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-6 focus:z-50 focus:rounded-full focus:bg-[var(--foreground)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--background)]"
      >
        Skip to content
      </a>

      <main id="content" className="h-full">
        <AboutShowcase />
      </main>
    </div>
  );
}
