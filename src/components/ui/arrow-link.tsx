import Link from "next/link";

import { cx } from "@/lib/utils/cx";

type ArrowLinkProps = {
  href: string;
  children: string;
  className?: string;
};

export function ArrowLink({ children, className, href }: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className={cx(
        "group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:text-primary-hover hover:underline focus-visible:rounded-full",
        className,
      )}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="transition-transform duration-200 motion-safe:group-hover:translate-x-1 motion-safe:group-active:translate-x-0.5"
      >
        →
      </span>
    </Link>
  );
}
