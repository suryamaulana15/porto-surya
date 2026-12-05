import { Container } from "@/components/container";
import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  title: string;
  children?: React.ReactNode;
  className?: string;
};

export function Section({ id, title, children, className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-judul`}
      className={cn("border-t border-border py-12 md:py-20", className)}
    >
      <Container>
        <h2 id={`${id}-judul`}>{title}</h2>
        <div className="mt-6">{children}</div>
      </Container>
    </section>
  );
}
