import type { EducationEntry } from "../experience.types";

export function EducationList({
  entries,
}: {
  entries: readonly EducationEntry[];
}) {
  return (
    <ol className="flex flex-col">
      {entries.map((entry) => (
        <li
          key={`${entry.institution}-${entry.period}`}
          className="flex flex-col gap-2 border-t border-border py-4 first:border-t-0 first:pt-0 md:flex-row md:gap-6"
        >
          <p className="font-mono text-[13px] text-muted-foreground md:w-40 md:shrink-0">
            {entry.period}
          </p>
          <div>
            <h3 className="font-heading text-[20px] leading-tight font-bold">
              {entry.program}
            </h3>
            <p className="mt-1 font-mono text-[13px] text-primary">
              {entry.institution}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
