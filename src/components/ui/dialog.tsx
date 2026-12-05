"use client";

import { XIcon } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";

function Dialog(props: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

function DialogClose(
  props: React.ComponentProps<typeof DialogPrimitive.Close>,
) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

function DialogContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content>) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay
        data-slot="dialog-overlay"
        className="fixed inset-0 z-100 bg-background/80 backdrop-blur-sm"
      />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        aria-describedby={undefined}
        className={cn(
          "fixed top-1/2 left-1/2 z-100 max-h-[90dvh] w-[calc(100%-40px)] max-w-110 -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-lg border border-border bg-popover px-5.5 py-7 shadow-[0_15px_80px_#0008] md:p-8.5",
          "[&_p]:my-3 [&_p]:leading-[1.7]",
          className,
        )}
        {...props}
      >
        {children}
        <DialogPrimitive.Close
          aria-label="Tutup"
          className="absolute top-3 right-3 text-muted-foreground"
        >
          <XIcon className="inline align-baseline" />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

// dirender sebagai <h1>: judul utama selama dialog terbuka
function DialogTitle({ className, ...props }: React.ComponentProps<"h1">) {
  return (
    <DialogPrimitive.Title asChild>
      <h1
        data-slot="dialog-title"
        className={cn("my-3 text-[26px] font-bold", className)}
        {...props}
      />
    </DialogPrimitive.Title>
  );
}

export { Dialog, DialogClose, DialogContent, DialogTitle };
