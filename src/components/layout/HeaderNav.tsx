"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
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
                  "relative inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium transition-colors duration-200",
                  isActive
                    ? "font-bold text-primary"
                    : "text-foreground/85 hover:bg-rose-soft/45 hover:text-primary",
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="header-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-rose-soft/75"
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
        className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground shadow-[var(--shadow-soft)] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-plum-hover"
      >
        Build package
      </Link>
    </nav>
  );
}
