import type { ShowcaseEntry } from "../showcase.types";
import { ShowcaseCard } from "./showcase-card";

export function ShowcaseList({
  entries,
  mediaBaseUrl,
}: {
  entries: readonly ShowcaseEntry[];
  mediaBaseUrl: string | undefined;
}) {
  return (
    <ul className="flex flex-col gap-4">
      {entries.map((entry) => (
        <li key={entry.slug}>
          <ShowcaseCard entry={entry} mediaBaseUrl={mediaBaseUrl} />
        </li>
      ))}
    </ul>
  );
}
