import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "flex items-center justify-center gap-1.5 disabled:cursor-wait disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "rounded-[5px] border border-[#0fcae6] bg-[linear-gradient(100deg,#12c4ef,#00d5e6)] px-3.75 py-2.75 text-[13px] font-[750] text-primary-foreground",
        secondary: "mt-3 w-full gap-2 rounded-md border border-border p-3",
        icon: "p-1.5 text-muted-foreground",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

function Button({
  className,
  variant,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
