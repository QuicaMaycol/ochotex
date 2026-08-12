import Link from "next/link";

import type { NavigationItem } from "@/data/navigation";
import { cx } from "@/lib/utils/cx";

type NavLinkProps = {
  item: NavigationItem;
  isActive?: boolean;
  onNavigate?: () => void;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function NavLink({
  compact = false,
  isActive = false,
  item,
  onNavigate,
  onSelect,
}: NavLinkProps) {
  const isRouteLink = item.href.startsWith("/");

  return (
    <Link
      href={item.href}
      onClick={() => {
        onSelect?.(item.id);
        onNavigate?.();
      }}
      aria-current={isActive ? (isRouteLink ? "page" : "location") : undefined}
      className={cx(
        "group relative inline-flex min-h-11 items-center rounded-[var(--radius-pill)] px-2 py-2 text-sm font-medium text-text-muted",
        "hover:text-foreground focus-visible:rounded-[var(--radius-pill)]",
        compact &&
          "w-full justify-between rounded-2xl border border-border bg-white/85 px-4 py-3 text-foreground shadow-sm hover:border-primary/25 hover:bg-surface",
        isActive && !compact && "text-foreground",
        isActive && compact && "border-primary/25 bg-primary/6 text-foreground",
      )}
    >
      <span>{item.label}</span>
      <span
        aria-hidden="true"
        className={cx(
          "pointer-events-none absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-primary transition duration-200",
          compact && "inset-x-4 bottom-2",
          isActive
            ? "scale-x-100 opacity-100"
            : "scale-x-50 opacity-0 motion-safe:group-hover:scale-x-100 motion-safe:group-hover:opacity-80",
        )}
      />
    </Link>
  );
}
