import { cx } from "@/lib/utils/cx";

type IconProps = {
  className?: string;
};

export function SearchIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16 21 21" strokeLinecap="round" />
    </svg>
  );
}

export function MenuIcon({ className, open = false }: IconProps & { open?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    >
      <path d={open ? "M6 6 18 18" : "M4 7h16"} />
      <path className={cx("transition-opacity duration-200", open && "opacity-0")} d="M4 12h16" />
      <path d={open ? "M6 18 18 6" : "M4 17h16"} />
    </svg>
  );
}
