import { IMAGES, type ImageName } from "@/lib/images";

type Props = {
  name: ImageName;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

/**
 * Responsive WebP image served straight from /public (pre-resized locally).
 * Gives the browser a srcset so it downloads only the width it needs,
 * lazy-loads below the fold, and reserves the aspect ratio to avoid layout shift.
 */
export function Img({ name, alt, sizes = "100vw", priority = false, className, style }: Props) {
  const meta = IMAGES[name];
  const widths = meta.sizes as readonly number[];
  const srcSet = widths.map((w) => `/images/${name}-${w}.webp ${w}w`).join(", ");
  const fallback = `/images/${name}-${widths[Math.min(1, widths.length - 1)]}.webp`;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={fallback}
      srcSet={srcSet}
      sizes={sizes}
      width={meta.w}
      height={meta.h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      className={className}
      style={style}
    />
  );
}
