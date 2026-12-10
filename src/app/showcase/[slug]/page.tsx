import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChipList } from "@/components/chip-list";
import { Container } from "@/components/container";
import { getMediaBaseUrl } from "@/config/env";
import { mediaUrl } from "@/lib/media";
import { VideoPlayer } from "@/modules/showcase/components/video-player";
import { VideoPlaceholder } from "@/modules/showcase/components/video-placeholder";
import {
  getAdjacentShowcase,
  getShowcaseBySlug,
  showcase,
} from "@/modules/showcase/showcase.data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return showcase.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = getShowcaseBySlug(slug);
  if (!entry) return {};
  return { title: entry.title, description: entry.summary };
}

export default async function ShowcasePage({ params }: Props) {
  const { slug } = await params;
  const entry = getShowcaseBySlug(slug);
  if (!entry) notFound();
  const { prev, next } = getAdjacentShowcase(slug);
  const mediaBaseUrl = getMediaBaseUrl();

  return (
    <main id="konten" className="py-8 md:py-12">
      <Container>
        <article className="max-w-3xl">
          <Link
            href="/#showcase"
            className="inline-flex h-11 items-center font-mono text-[13px] text-muted-foreground hover:text-foreground"
          >
            ← Semua showcase
          </Link>

          <div className="mt-2">
            {mediaBaseUrl ? (
              <VideoPlayer
                title={entry.title}
                src={mediaUrl(mediaBaseUrl, entry.video)}
                poster={mediaUrl(mediaBaseUrl, entry.poster)}
              />
            ) : (
              <VideoPlaceholder title={entry.title} />
            )}
          </div>

          <h1 className="mt-8 text-[28px] leading-[1.1] tracking-tight md:text-[42px]">
            {entry.title}
          </h1>
          <p className="mt-3 font-mono text-[13px] text-primary">
            {entry.role}
          </p>
          <div className="mt-4">
            <ChipList items={entry.stack} label="Stack" />
          </div>

          <section className="mt-10 flex flex-col gap-3">
            <h2>Masalah</h2>
            <p className="max-w-prose text-muted-foreground">{entry.problem}</p>
          </section>

          <section className="mt-8 flex flex-col gap-3">
            <h2>Hasil</h2>
            <p className="max-w-prose text-muted-foreground">{entry.result}</p>
          </section>

          {entry.decisions.length > 0 && (
            <section className="mt-8 flex flex-col gap-3">
              <h2>Keputusan arsitektur</h2>
              <ul className="flex flex-col gap-2.5">
                {entry.decisions.map((item) => (
                  <li
                    key={item.decision}
                    className="rounded-md border border-border bg-card p-4"
                  >
                    <p className="font-medium text-foreground">
                      {item.decision}
                    </p>
                    <p className="mt-1 text-muted-foreground">{item.reason}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-8 flex flex-col gap-3">
            <h2>Skala tim dan peran</h2>
            <p className="max-w-prose text-muted-foreground">
              {entry.teamScale}
            </p>
          </section>

          <nav
            aria-label="Fitur lain"
            className="mt-12 grid gap-3 border-t border-border pt-6 md:grid-cols-2"
          >
            {prev ? (
              <Link
                href={`/showcase/${prev.slug}`}
                className="flex min-h-11 flex-col rounded-md border border-border p-4 text-foreground hover:border-primary"
              >
                <span className="font-mono text-[12px] text-muted-foreground">
                  ← Sebelumnya
                </span>
                <span className="mt-1 font-medium">{prev.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link
                href={`/showcase/${next.slug}`}
                className="flex min-h-11 flex-col rounded-md border border-border p-4 text-foreground hover:border-primary md:items-end md:text-right"
              >
                <span className="font-mono text-[12px] text-muted-foreground">
                  Berikutnya →
                </span>
                <span className="mt-1 font-medium">{next.title}</span>
              </Link>
            )}
          </nav>
        </article>
      </Container>
    </main>
  );
}
