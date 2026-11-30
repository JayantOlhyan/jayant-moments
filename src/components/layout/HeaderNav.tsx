"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
      className="hidden items-center gap-7 lg:flex"
    >
      <ul className="flex items-center gap-6">
        {links.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center border-b-2 px-1 text-base transition-colors",
                  isActive
                    ? "border-primary font-bold text-primary"
                    : "border-transparent font-normal text-foreground hover:border-line hover:text-primary",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>

      <Link
        href="/inquire"
        aria-current={pathname === "/inquire" ? "page" : undefined}
        className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-control)] bg-primary px-5 py-2.5 text-base font-bold text-primary-foreground transition-colors hover:bg-plum-hover"
      >
        Tell us about your occasion
      </Link>
    </nav>
  );
}
