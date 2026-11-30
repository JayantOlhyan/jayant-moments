import { cn } from "@/lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function Container({ children, className }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[var(--container)] px-5 md:px-6 lg:px-16",
        className,
      )}
    >
      {children}
    </div>
  );
}
