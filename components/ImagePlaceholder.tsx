import Image from "next/image";
import Icon from "@/components/Icon";

interface ImagePlaceholderProps {
  src?: string;
  alt: string;
  icon?: string;
  className?: string;
  fill?: boolean;
}

/**
 * Renders a real <Image> when `src` is provided, otherwise renders a
 * dashed placeholder box so the layout looks correct before real photos
 * are added. Drop images into /public/images and pass the path as `src`.
 */
export default function ImagePlaceholder({
  src,
  alt,
  icon = "image",
  className = "",
  fill = true,
}: ImagePlaceholderProps) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill={fill}
        className={`object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`absolute inset-0 flex flex-col items-center justify-center gap-xs bg-surface-container-high border border-dashed border-outline-variant/40 text-on-surface-variant ${className}`}
    >
      <Icon name={icon} className="text-2xl opacity-50" />
      <span className="font-code-sm text-code-sm opacity-50 px-sm text-center">
        {alt}
      </span>
    </div>
  );
}
