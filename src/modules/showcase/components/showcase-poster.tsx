import { mediaUrl } from "@/lib/media";
import { VideoPlaceholder } from "./video-placeholder";

type ShowcasePosterProps = {
  title: string;
  poster: string;
  /** undefined = media belum diatur, tampilkan placeholder */
  mediaBaseUrl: string | undefined;
};

/** Poster statis untuk kartu (kartu sudah berupa tautan, jadi tanpa pemutar di dalamnya). */
export function ShowcasePoster({
  title,
  poster,
  mediaBaseUrl,
}: ShowcasePosterProps) {
  if (!mediaBaseUrl) return <VideoPlaceholder title={title} />;
  return (
    <img
      src={mediaUrl(mediaBaseUrl, poster)}
      alt=""
      loading="lazy"
      className="aspect-video w-full rounded-md border border-border object-cover"
    />
  );
}
