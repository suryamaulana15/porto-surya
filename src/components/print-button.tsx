"use client";

import { PrinterIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Membuka dialog cetak browser; dari sana pilih "Simpan sebagai PDF". */
export function PrintButton({ children }: { children: React.ReactNode }) {
  return (
    <Button
      type="button"
      onClick={() => window.print()}
      className="print:hidden"
    >
      <PrinterIcon size={16} aria-hidden />
      {children}
    </Button>
  );
}
