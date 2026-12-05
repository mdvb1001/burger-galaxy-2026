"use client";

import type { ImageLoaderProps } from "next/image";

/**
 * Menu images live on Unsplash, which resizes and re-encodes on its own CDN.
 * Asking it for the rendered width avoids Next's optimizer downloading the
 * multi-megabyte original on every cold cache.
 */
export default function imageLoader({ src, width, quality }: ImageLoaderProps) {
  const url = new URL(src);
  if (url.hostname !== "images.unsplash.com") return src;

  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 75));
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "crop");
  return url.toString();
}
