import type { ContactLink } from "../profile.types";

export function ContactLinks({ links }: { links: readonly ContactLink[] }) {
  return (
    <ul className="flex flex-col">
      {links.map((link) => {
        const external = link.href.startsWith("http");
        return (
          <li
            key={link.label}
            className="flex flex-col border-t border-border py-3 first:border-t-0 first:pt-0"
          >
            <span className="font-mono text-[12px] text-muted-foreground">
              {link.label}
            </span>
            <a
              href={link.href}
              {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="inline-flex min-h-11 items-center text-[14px] underline-offset-4 hover:underline"
            >
              {link.display}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
