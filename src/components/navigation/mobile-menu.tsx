"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

import { MainNav } from "@/components/navigation/main-nav";
import type { NavigationItem } from "@/data/navigation";
import { Button } from "@/components/ui/button";

type MobileMenuProps = {
  activeId: string;
  items: NavigationItem[];
  menuId: string;
  onClose: () => void;
  onItemSelect?: (id: string) => void;
  open: boolean;
  primaryActionHref: string;
  primaryActionLabel: string;
};

export function MobileMenu({
  activeId,
  items,
  menuId,
  onClose,
  onItemSelect,
  open,
  primaryActionHref,
  primaryActionLabel,
}: MobileMenuProps) {
  const router = useRouter();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) {
      document.body.removeAttribute("data-menu-open");
      previousActiveElementRef.current?.focus();
      return;
    }

    previousActiveElementRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    function handleOutsidePointer(event: PointerEvent) {
      const target = event.target as Node | null;
      if (
        target &&
        !panelRef.current?.contains(target) &&
        !(target instanceof Element && target.closest('[aria-controls="menu-movil-principal"]'))
      ) {
        onClose();
      }
    }

    document.body.setAttribute("data-menu-open", "true");
    document.addEventListener("keydown", handleEscape);
    document.addEventListener("pointerdown", handleOutsidePointer);
    window.requestAnimationFrame(() => {
      const firstFocusableElement = panelRef.current?.querySelector<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      firstFocusableElement?.focus();
    });

    return () => {
      document.body.removeAttribute("data-menu-open");
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("pointerdown", handleOutsidePointer);
    };
  }, [onClose, open]);

  if (!open) {
    return null;
  }

  return (
    <div className="absolute inset-x-0 top-[calc(100%-0.2rem)] z-40 px-4 pb-4 min-[880px]:hidden">
      <div
        id={menuId}
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu principal"
        className="rounded-[1.25rem] border border-border bg-surface p-4 shadow-[var(--shadow-soft)]"
      >
        <MainNav
          activeId={activeId}
          items={items}
          onNavigate={onClose}
          onItemSelect={onItemSelect}
          orientation="vertical"
        />
        <Button
          className="mt-4 w-full justify-between"
          icon=">"
          onClick={() => {
            onClose();
            router.push(primaryActionHref);
          }}
        >
          {primaryActionLabel}
        </Button>
      </div>
    </div>
  );
}
