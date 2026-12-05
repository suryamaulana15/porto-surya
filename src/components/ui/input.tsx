import { cn } from "@/lib/utils";

function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      data-slot="input"
      className={cn(
        "w-full rounded-md border border-input bg-muted p-3 text-foreground disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
