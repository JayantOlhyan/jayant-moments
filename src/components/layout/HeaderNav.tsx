"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { SPRING_SMOOTH } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

interface NavLinkItem {
  href: string;
  label: string;
}

interface HeaderNavProps {
  links: readonly NavLinkItem[];
}

export function HeaderNav({ links }: HeaderNavProps) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary navigation"
      className="hidden items-center gap-6 lg:flex"
    >
      <ul className="flex items-center gap-1.5">
        {links.map((item) => {
          const isActive =
            pathname === item.href ||
            (!item.href.includes("#") && pathname.startsWith(`${item.href}/`));
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative inline-flex min-h-11 items-center rounded-full px-4 text-[0.9375rem] font-medium transition-colors duration-200",
                  isActive
                    ? "text-primary"
                    : "text-foreground/85 hover:bg-rose-soft/45 hover:text-primary",
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="header-active-pill"
                    transition={SPRING_SMOOTH}
                    className="absolute inset-0 -z-10 rounded-full bg-rose-soft/65"
                  />
                ) : null}
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>

      <Link
        href="/build-your-package"
        aria-current={pathname === "/build-your-package" ? "page" : undefined}
        className="jm-btn-interactive inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground shadow-[var(--shadow-soft)] hover:bg-plum-hover"
      >
        Build package
      </Link>
    </nav>
  );
}
