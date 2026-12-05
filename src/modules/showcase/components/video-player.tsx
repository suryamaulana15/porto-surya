"use client";

import * as React from "react";
import { PlayIcon } from "lucide-react";

type VideoPlayerProps = {
  title: string;
  src: string;
  poster: string;
};

/** Poster dengan tombol putar; video baru dimuat setelah pengguna menekan putar. */
export function VideoPlayer({ title, src, poster }: VideoPlayerProps) {
  const [started, setStarted] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  React.useEffect(() => {
    // dipicu tekanan pengguna, jadi pemutaran langsung boleh; bila ditolak, kontrol bawaan tetap ada
    if (started) videoRef.current?.play().catch(() => {});
  }, [started]);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-md border border-border bg-muted">
      {failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center">
          <p role="alert" className="text-muted-foreground">
            Video gagal dimuat.
          </p>
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center text-[14px] underline underline-offset-4"
          >
            Buka video langsung
          </a>
        </div>
      ) : started ? (
        <video
          ref={videoRef}
          controls
          playsInline
          preload="none"
          poster={poster}
          src={src}
          onError={() => setFailed(true)}
          className="absolute inset-0 size-full bg-black"
        >
          Browser Anda tidak mendukung pemutaran video.
        </video>
      ) : (
        <>
          <img
            src={poster}
            alt=""
            loading="lazy"
            className="absolute inset-0 size-full object-cover"
          />
          <button
            type="button"
            aria-label={`Putar video ${title}`}
            onClick={() => setStarted(true)}
            className="group absolute inset-0 flex items-center justify-center"
          >
            <span className="flex size-14 items-center justify-center rounded-md border border-border bg-background/80 text-foreground transition-colors group-hover:border-primary group-hover:text-primary">
              <PlayIcon size={22} aria-hidden />
            </span>
          </button>
        </>
      )}
    </div>
  );
}
