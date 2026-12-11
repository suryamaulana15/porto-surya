"use client";

import Link from "next/link";
import { MenuIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Container } from "@/components/container";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

export type NavItem = { label: string; id: string };

type NavbarProps = {
  siteName: string;
  items: readonly NavItem[];
};

const linkBase =
  "inline-flex h-11 items-center font-mono text-[13px] underline-offset-8 hover:text-foreground";

export function Navbar({ siteName, items }: NavbarProps) {
  const active = useActiveSection(items.map((item) => item.id));

  const linkClass = (id: string) =>
    cn(
      linkBase,
      active === id
        ? "text-primary underline decoration-primary"
        : "text-muted-foreground",
    );

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background print:hidden">
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Lewati ke konten
      </a>
      <Container className="flex h-14 items-center justify-between">
        <Link
          href="/#beranda"
          className="inline-flex h-11 items-center font-mono text-[14px] font-medium text-foreground"
        >
          {siteName}
        </Link>

        <nav aria-label="Utama" className="hidden items-center gap-4 md:flex">
          {items.map((item) => (
            <Link
              key={item.id}
              href={`/#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              className={linkClass(item.id)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="icon"
              aria-label="Buka menu"
              className="size-11 md:hidden"
            >
              <MenuIcon size={22} aria-hidden />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" aria-describedby={undefined}>
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
            </SheetHeader>
            <nav aria-label="Menu seluler" className="flex flex-col px-4">
              {items.map((item) => (
                <SheetClose asChild key={item.id}>
                  <Link
                    href={`/#${item.id}`}
                    aria-current={active === item.id ? "location" : undefined}
                    className={cn(linkClass(item.id), "w-fit")}
                  >
                    {item.label}
                  </Link>
                </SheetClose>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </Container>
    </header>
  );
}
