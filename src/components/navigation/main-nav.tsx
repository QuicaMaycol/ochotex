import { NavLink } from "@/components/navigation/nav-link";
import type { NavigationItem } from "@/data/navigation";
import { cx } from "@/lib/utils/cx";

type MainNavProps = {
  items: NavigationItem[];
  className?: string;
  activeId?: string;
  orientation?: "horizontal" | "vertical";
  onNavigate?: () => void;
  onItemSelect?: (id: string) => void;
};

export function MainNav({
  activeId,
  className,
  items,
  onItemSelect,
  onNavigate,
  orientation = "horizontal",
}: MainNavProps) {
  return (
    <nav aria-label="Navegacion principal" className={className}>
      <ul
        className={cx(
          "text-sm text-text-muted",
          orientation === "horizontal" && "flex flex-wrap items-center gap-2",
          orientation === "vertical" && "grid gap-3",
        )}
      >
        {items.map((item) => (
          <li key={item.id}>
            <NavLink
              item={item}
              isActive={item.id === activeId}
              onNavigate={onNavigate}
              onSelect={onItemSelect}
              compact={orientation === "vertical"}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
}
