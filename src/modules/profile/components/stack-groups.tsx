import { ChipList } from "@/components/chip-list";
import type { StackGroup } from "../profile.types";

export function StackGroups({ groups }: { groups: readonly StackGroup[] }) {
  return (
    <ul className="flex flex-col">
      {groups.map((group) => (
        <li
          key={group.name}
          className="flex flex-col gap-2 border-t border-border py-4 first:border-t-0 first:pt-0 md:flex-row md:gap-6"
        >
          <h3 className="font-mono text-[13px] font-medium text-muted-foreground md:w-40 md:shrink-0">
            {group.name}
          </h3>
          <ChipList items={group.items} label={group.name} />
        </li>
      ))}
    </ul>
  );
}
