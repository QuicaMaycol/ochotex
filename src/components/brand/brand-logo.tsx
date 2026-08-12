import Image from "next/image";

import { cx } from "@/lib/utils/cx";

type BrandLogoProps = {
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  sizes: string;
};

export function BrandLogo({
  className,
  imageClassName,
  priority = false,
  sizes,
}: BrandLogoProps) {
  return (
    <div className={cx("relative", className)}>
      <Image
        src="/brand/8tex-logo-v2.png"
        alt="8tex Perú"
        width={603}
        height={614}
        priority={priority}
        sizes={sizes}
        className={cx("h-auto w-full object-contain", imageClassName)}
      />
    </div>
  );
}
