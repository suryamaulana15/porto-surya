import Link from "next/link";
import { ChipList } from "@/components/chip-list";
import type { ShowcaseEntry } from "../showcase.types";
import { ShowcasePoster } from "./showcase-poster";

export function ShowcaseCard({
  entry,
  mediaBaseUrl,
}: {
  entry: ShowcaseEntry;
  mediaBaseUrl: string | undefined;
}) {
  return (
    <Link
      href={`/showcase/${entry.slug}`}
      className="group flex flex-col gap-4 rounded-lg border border-border bg-card p-4 text-foreground transition-colors hover:border-primary md:flex-row md:gap-6 md:p-6"
    >
      <div className="md:w-72 md:shrink-0">
        <ShowcasePoster
          title={entry.title}
          poster={entry.poster}
          mediaBaseUrl={mediaBaseUrl}
        />
      </div>
      <div className="flex flex-col gap-3">
        <div>
          <h3 className="font-heading text-[20px] leading-tight font-bold">
            {entry.title}
          </h3>
          <p className="mt-1 font-mono text-[12px] text-muted-foreground">
            {entry.role}
          </p>
        </div>
        <p className="text-muted-foreground">{entry.summary}</p>
        <ChipList items={entry.stack} label="Stack" />
        <span className="mt-auto font-mono text-[13px] text-primary">
          Lihat detail{" "}
          <span
            aria-hidden
            className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
          >
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
