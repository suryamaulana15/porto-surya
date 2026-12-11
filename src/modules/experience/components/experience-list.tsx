import type { ExperienceEntry } from "../experience.types";

export function ExperienceList({
  entries,
}: {
  entries: readonly ExperienceEntry[];
}) {
  return (
    <ol className="flex flex-col">
      {entries.map((entry) => (
        <li
          key={`${entry.company}-${entry.period}`}
          className="flex flex-col gap-2 border-t border-border py-6 first:border-t-0 first:pt-0 md:flex-row md:gap-6"
        >
          <p className="font-mono text-[13px] text-muted-foreground md:w-40 md:shrink-0">
            {entry.period}
          </p>
          <div className="flex flex-col gap-3">
            <div>
              <h3 className="font-heading text-[20px] leading-tight font-bold">
                {entry.role}
              </h3>
              <p className="mt-1 font-mono text-[13px] text-primary">
                {entry.company}
              </p>
              {entry.href && (
                <a
                  href={entry.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex min-h-11 items-center font-mono text-[13px] text-muted-foreground underline underline-offset-4 hover:text-foreground"
                >
                  {new URL(entry.href).host} ↗
                </a>
              )}
            </div>
            <p className="max-w-prose text-muted-foreground">{entry.summary}</p>
            {entry.highlights.length > 0 && (
              <ul className="flex max-w-prose flex-col gap-1.5 text-muted-foreground">
                {entry.highlights.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden className="text-primary">
                      –
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
