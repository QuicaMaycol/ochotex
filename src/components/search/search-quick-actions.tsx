"use client";

import type { SearchQuickAction } from "@/data/search";

import { Button } from "@/components/ui/button";

type SearchQuickActionsProps = {
  actions: SearchQuickAction[];
  onSelect: (term: string) => void;
};

export function SearchQuickActions({ actions, onSelect }: SearchQuickActionsProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {actions.map((action) => (
        <Button
          key={action.id}
          type="button"
          variant="secondary"
          className="min-h-11 px-4 py-2 text-xs uppercase tracking-[0.14em] motion-safe:hover:-translate-y-0.5"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => onSelect(action.term)}
        >
          {action.label}
        </Button>
      ))}
    </div>
  );
}
