"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { BrandLockup } from "@/components/shared/BrandLogo";

interface NavLinkItem {
  href: string;
  label: string;
}

interface MobileMenuProps {
  links: readonly NavLinkItem[];
  currentPath?: string;
}

export function MobileMenu({ links }: MobileMenuProps) {
  const [open, setOpen] = React.useState(false);
  const triggerRef = React.useRef<HTMLButtonElement>(null);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            ref={triggerRef}
            variant="outline"
            size="sm"
            aria-expanded={open}
            aria-controls="mobile-navigation-sheet"
            aria-label="Open navigation menu"
            className="min-h-11 min-w-11 rounded-full border-primary/40 px-4 text-sm font-bold text-primary lg:hidden"
          />
        }
      >
        <Menu className="size-5" aria-hidden="true" />
        <span>Menu</span>
      </SheetTrigger>

      <SheetContent
        id="mobile-navigation-sheet"
        side="right"
        showCloseButton={false}
        finalFocus={triggerRef}
        className="w-[88vw] max-w-sm border-l border-border bg-background p-0 text-foreground"
      >
        <SheetHeader className="flex flex-row items-center justify-between border-b border-border px-5 py-4">
          <div className="flex flex-col gap-0.5 text-left">
            <SheetTitle className="font-display text-lg font-normal text-primary">
              <BrandLockup tone="plum" compact />
              <span className="sr-only">Jayant Moments navigation</span>
            </SheetTitle>
            <SheetDescription className="text-xs text-muted-foreground">
              Digital celebration studio
            </SheetDescription>
          </div>
          <SheetClose
            render={
              <Button
                variant="outline"
                size="icon"
                aria-label="Close navigation menu"
                className="min-h-11 min-w-11 border-border text-primary"
              />
            }
          >
            <X className="size-5" aria-hidden="true" />
          </SheetClose>
        </SheetHeader>

        <nav
          aria-label="Mobile navigation"
          className="flex flex-1 flex-col justify-between px-5 py-6"
        >
          <ul className="flex flex-col gap-2">
            {links.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center rounded-[16px] border border-transparent px-3.5 text-lg font-normal text-foreground transition-colors hover:border-border hover:bg-paper-raised hover:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 border-t border-border pt-6">
            <Link
              href="/build-your-package"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-base font-bold text-primary-foreground transition-colors hover:bg-plum-hover"
            >
              Build your package
            </Link>
            <Link
              href="/inquire"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-full border border-primary px-5 py-2.5 text-sm font-bold text-primary transition-colors hover:bg-paper-raised"
            >
              Discuss a project
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              Powered by Jayant Systems
            </p>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
