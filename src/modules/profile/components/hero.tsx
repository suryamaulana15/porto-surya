import Link from "next/link";
import { ChipList } from "@/components/chip-list";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import type { Profile } from "../profile.types";

export function Hero({ profile }: { profile: Profile }) {
  return (
    <section id="beranda" className="py-16 md:py-28">
      <Container>
        <p className="font-mono text-[13px] text-primary">{profile.role}</p>
        <h1 className="mt-3 text-[28px] leading-[1.1] tracking-tight md:text-[42px]">
          {profile.name}
        </h1>
        <p className="mt-5 max-w-prose text-[16px] text-foreground">
          {profile.headline}
        </p>
        <p className="mt-3 max-w-prose text-muted-foreground">
          {profile.summary}
        </p>
        <ChipList items={profile.focus} label="Fokus" className="mt-6" />
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button asChild className="w-fit">
            <Link href="#showcase">Lihat Showcase</Link>
          </Button>
          <Link
            href="#kontak"
            className="inline-flex h-11 items-center text-[14px] text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            Hubungi saya
          </Link>
        </div>
      </Container>
    </section>
  );
}
