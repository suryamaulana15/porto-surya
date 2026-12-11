#!/usr/bin/env bash
# Kompres video showcase ke 720p H.264 + AAC (faststart) untuk diunggah ke R2.
#
# Pakai:  scripts/compress-videos.sh <folder-asal> [folder-hasil]
# Contoh: scripts/compress-videos.sh ~/Videos/michan ~/Videos/michan-720p
#
# Hasil bernama <nama>-720p.mp4 (huruf kecil). Nama baru sengaja dipakai agar
# berkas lama di R2 tidak tertimpa (cache immutable). Setelah diunggah, ubah
# path `video` di src/modules/showcase/showcase.data.ts ke nama baru.
set -euo pipefail

SRC="${1:?Pakai: $0 <folder-asal> [folder-hasil]}"
OUT="${2:-$SRC/720p}"
VIDEO_BITRATE="${VIDEO_BITRATE:-1500k}"
AUDIO_BITRATE="${AUDIO_BITRATE:-96k}"

command -v ffmpeg >/dev/null || { echo "ffmpeg belum terpasang (brew install ffmpeg)" >&2; exit 1; }
[ -d "$SRC" ] || { echo "Folder tidak ada: $SRC" >&2; exit 1; }
mkdir -p "$OUT"

shopt -s nullglob nocaseglob
count=0
for f in "$SRC"/*.mp4 "$SRC"/*.mov; do
  stem="$(basename "${f%.*}" | tr '[:upper:] _' '[:lower:]--')"
  dest="$OUT/$stem-720p.mp4"
  if [ -e "$dest" ]; then echo "lewati (sudah ada): $dest"; continue; fi

  echo "==> $f"
  # scale: tinggi maksimal 720, tidak diperbesar bila sumber lebih kecil; lebar genap
  ffmpeg -hide_banner -loglevel error -nostats -i "$f" \
    -vf "scale=-2:'min(720,ih)'" \
    -c:v libx264 -preset medium -b:v "$VIDEO_BITRATE" -maxrate "$VIDEO_BITRATE" -bufsize 3m \
    -pix_fmt yuv420p -c:a aac -b:a "$AUDIO_BITRATE" \
    -movflags +faststart "$dest"

  before=$(wc -c <"$f"); after=$(wc -c <"$dest")
  if [ "$after" -ge "$before" ]; then
    # sumber sudah lebih kecil dari target: pakai aslinya (mp4 saja; .mov tetap hasil encode)
    case "$f" in
      *.mp4|*.MP4) ffmpeg -hide_banner -loglevel error -nostats -y -i "$f" -c copy -movflags +faststart "$dest"
                   echo "    sudah kecil, dipakai apa adanya" ;;
    esac
    after=$(wc -c <"$dest")
  fi
  echo "    $((before / 1048576)) MB -> $((after / 1048576)) MB: $dest"
  count=$((count + 1))
done

[ "$count" -gt 0 ] || echo "Tidak ada video baru (.mp4/.mov) di $SRC"
echo "Selesai. Periksa hasilnya, lalu unggah ke R2 di folder showcase/."
