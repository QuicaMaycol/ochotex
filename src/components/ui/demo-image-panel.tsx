import Image from "next/image";

import { cx } from "@/lib/utils/cx";

type DemoImagePanelProps = {
  src: string;
  alt: string;
  label?: string;
  caption?: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
};

export function DemoImagePanel({
  src,
  alt,
  label = "Imagen demostrativa",
  caption,
  className,
  imageClassName,
  priority = false,
}: DemoImagePanelProps) {
  return (
    <div
      className={cx(
        "relative overflow-hidden border border-border/80 bg-[#eaf0f3]",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 1024px) 100vw, 50vw"
        className={cx("object-cover", imageClassName)}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,17,23,0.08),rgba(9,17,23,0.16)_45%,rgba(9,17,23,0.3)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-[repeating-linear-gradient(112deg,rgba(31,63,76,0.1)_0_16px,rgba(255,255,255,0.08)_16px_28px,rgba(46,107,140,0.08)_28px_40px)] opacity-70" />
      <div className="absolute left-4 top-4 border border-white/45 bg-white/72 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-secondary">
        {label}
      </div>
      {caption ? (
        <div className="absolute bottom-4 left-4 right-4 border border-white/35 bg-white/74 px-3 py-3 backdrop-blur-[1px]">
          <p className="text-xs leading-6 text-text-muted">{caption}</p>
        </div>
      ) : null}
    </div>
  );
}
