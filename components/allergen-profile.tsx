"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { INTOLERANCES, INTOLERANCE_LABELS, type Intolerance } from "@/lib/constants";

export function AllergenProfile({
  allergens,
  onToggle,
}: {
  allergens: Intolerance[];
  onToggle: (allergen: Intolerance) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-3 font-heading text-lg font-semibold">Your allergens</legend>
      <p className="mb-3 text-sm text-muted-foreground">
        Applied automatically to every recipe search.
      </p>
      <ul className="grid grid-cols-2 gap-2">
        {INTOLERANCES.map((allergen) => {
          const id = `allergen-${allergen.replace(/\s+/g, "-")}`;
          const checked = allergens.includes(allergen);
          return (
            <li key={allergen}>
              <Label
                htmlFor={id}
                className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium"
              >
                <Checkbox
                  id={id}
                  checked={checked}
                  onCheckedChange={() => onToggle(allergen)}
                />
                {INTOLERANCE_LABELS[allergen]}
              </Label>
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}
