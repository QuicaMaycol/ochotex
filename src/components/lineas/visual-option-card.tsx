"use client";

import Image from "next/image";

import { cx } from "@/lib/utils/cx";

type VisualOptionCardProps = {
  title: string;
  image: string;
  imageAlt: string;
  isSelected: boolean;
  onSelect: () => void;
  ariaLabel: string;
  description?: string;
  sizes?: string;
  className?: string;
};

export function VisualOptionCard({
  title,
  image,
  imageAlt,
  isSelected,
  onSelect,
  ariaLabel,
  description,
  sizes = "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw",
  className,
}: VisualOptionCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={ariaLabel}
      aria-pressed={isSelected}
      className={cx(
        "group relative isolate overflow-hidden border bg-[#dfe6eb] text-left shadow-[0_18px_36px_rgba(20,44,64,0.08)]",
        "aspect-[4/3] min-h-44 w-full transition-[transform,border-color,box-shadow] duration-200 ease-out",
        "focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#1d4963]",
        "motion-reduce:transition-none motion-reduce:hover:transform-none",
        className,
        isSelected
          ? "border-[#1d4963] shadow-[0_22px_42px_rgba(19,52,74,0.12)]"
          : "border-[#c4d0d8] hover:-translate-y-0.5 hover:border-[#45637a] hover:shadow-[0_20px_40px_rgba(19,52,74,0.1)]",
      )}
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,15,22,0.08),rgba(8,15,22,0.18)_50%,rgba(8,15,22,0.42)_100%)] transition-colors duration-200 group-hover:bg-[linear-gradient(180deg,rgba(8,15,22,0.06),rgba(8,15,22,0.14)_48%,rgba(8,15,22,0.34)_100%)] motion-reduce:transition-none" />
      <div className="absolute inset-x-0 bottom-0 z-10 border-t border-white/14 bg-[#143246]/92 px-4 py-4">
        <p className="text-center text-[0.92rem] font-semibold uppercase tracking-[0.18em] text-white sm:text-[0.98rem]">
          {title}
        </p>
        {description ? (
          <p className="mx-auto mt-2 max-w-[26rem] text-center text-sm leading-6 text-white/84 [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] overflow-hidden">
            {description}
          </p>
        ) : null}
      </div>
      {isSelected ? (
        <span className="absolute right-3 top-3 z-10 border border-white/24 bg-[#143246]/88 px-2 py-1 text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-white">
          Activa
        </span>
      ) : null}
    </button>
  );
}
