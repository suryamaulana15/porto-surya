import { cn } from "@/lib/utils";

type ChipListProps = {
  items: readonly string[];
  label: string;
  className?: string;
};

/** Daftar label mono bergaris (stack, fokus). */
export function ChipList({ items, label, className }: ChipListProps) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)} aria-label={label}>
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md border border-border px-2 py-0.5 font-mono text-[12px] text-muted-foreground"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
