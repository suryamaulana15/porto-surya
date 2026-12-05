"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

function Toaster(props: ToasterProps) {
  return (
    <Sonner
      theme="dark"
      position="bottom-center"
      visibleToasts={1}
      duration={6000}
      closeButton
      offset={25}
      mobileOffset={{ bottom: 82 }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-border": "var(--primary)",
          "--normal-text": "var(--foreground)",
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast:
            "px-4.5! py-3.75! text-[14px]! leading-[1.5]! shadow-[0_8px_40px_#0009]!",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
