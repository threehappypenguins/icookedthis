"use client";

import { AlertTriangle, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { INTOLERANCE_LABELS, type Intolerance } from "@/lib/constants";

export function IngredientChip({
  name,
  selected,
  disabled,
  conflictAllergens,
  onToggle,
}: {
  name: string;
  selected: boolean;
  disabled?: boolean;
  conflictAllergens?: Intolerance[];
  onToggle: () => void;
}) {
  const conflicts = conflictAllergens ?? [];
  const blocked = disabled || conflicts.length > 0;
  const conflictLabel =
    conflicts.length > 0
      ? `contains ${conflicts.map((a) => INTOLERANCE_LABELS[a].toLowerCase()).join(", ")}`
      : undefined;

  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-disabled={blocked || undefined}
      disabled={blocked}
      onClick={onToggle}
      className={cn(
        "inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3 py-2 text-sm font-semibold transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        blocked && "cursor-not-allowed opacity-50",
        !blocked && !selected && "border-border bg-card text-foreground hover:bg-muted",
        !blocked &&
          selected &&
          "border-primary bg-primary text-primary-foreground shadow-sm",
      )}
    >
      {/* Fixed icon slot so selecting a chip doesn't change width / wrap layout */}
      <span className="inline-flex size-4 shrink-0 items-center justify-center" aria-hidden>
        {blocked ? (
          <AlertTriangle className="size-4" />
        ) : selected ? (
          <Check className="size-4" />
        ) : null}
      </span>
      <span>{name}</span>
      {conflictLabel ? (
        <span className="text-xs font-medium opacity-90">({conflictLabel})</span>
      ) : null}
    </button>
  );
}
