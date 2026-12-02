import type { ProcessStep } from "@/data/studio";

interface ProcessStepsProps {
  steps: readonly ProcessStep[];
}

export function ProcessSteps({ steps }: ProcessStepsProps) {
  return (
    <ol className="relative grid grid-cols-1 gap-8 border-t border-border pt-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6 lg:border-t-0 lg:pt-0">
      {/* Connected horizontal timeline track on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-5 right-0 left-0 hidden h-px bg-border lg:block"
      />

      {steps.map((step) => (
        <li
          key={step.stepNumber}
          className="relative flex flex-col justify-between border-b border-border pb-6 last:border-b-0 md:border-b-0 md:pb-0 lg:pt-12"
        >
          <div className="lg:absolute lg:top-0 lg:left-0">
            <span className="inline-flex min-h-10 items-center justify-center rounded-[var(--radius-pill)] border border-primary/30 bg-background px-3.5 text-sm font-bold text-primary">
              Step {step.stepNumber}
            </span>
          </div>

          <div className="mt-4 rounded-[24px] border border-border bg-paper-raised p-6 shadow-[var(--shadow-soft)] lg:mt-0 lg:flex-1">
            <h3 className="font-display text-2xl font-normal text-primary">
              {step.title}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-foreground">
              {step.description}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
