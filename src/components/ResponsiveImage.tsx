import type { ImgSet } from "../data";

interface Props {
  set: ImgSet;
  alt: string;
  /** e.g. "(max-width: 768px) 100vw, 33vw" — must match the layout width. */
  sizes: string;
  className?: string;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
  /** Override the intrinsic width/height (e.g. when the crop differs). */
  width?: number;
  height?: number;
  /** Add data-parallax so motion.ts can scrub the image (transform only). */
  parallax?: boolean;
}

/**
 * Self-hosted responsive image. <picture> offers AVIF first where the
 * 1200w file is AVIF, WebP otherwise; the fallback <img> carries the
 * largest webp (or avif) variant. width/height are always set (CLS 0).
 */
export default function ResponsiveImage({
  set,
  alt,
  sizes,
  className,
  loading = "lazy",
  fetchPriority = "auto",
  width,
  height,
  parallax,
}: Props) {
  return (
    <picture>
      {set.sources.map((s) => (
        <source key={s.type} type={s.type} srcSet={s.srcset} sizes={sizes} />
      ))}
      <img
        src={set.img}
        alt={alt}
        sizes={sizes}
        width={width ?? set.width}
        height={height ?? set.height}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        data-parallax={parallax ? "" : undefined}
        className={className}
      />
    </picture>
  );
}
