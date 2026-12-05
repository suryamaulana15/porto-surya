/** Pengganti sementara sampai VideoPlayer dan media R2 tersedia (langkah 4). */
export function VideoPlaceholder({ title }: { title: string }) {
  return (
    <div
      role="img"
      aria-label={`Video demo ${title} belum tersedia`}
      className="flex aspect-video w-full items-center justify-center rounded-md border border-border bg-muted font-mono text-[12px] text-muted-foreground"
    >
      Video demo segera hadir
    </div>
  );
}
