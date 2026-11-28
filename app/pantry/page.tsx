"use client";

import { useMemo, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AllergenBadges } from "@/components/allergen-badges";
import { AllergenProfile } from "@/components/allergen-profile";
import { IngredientChip } from "@/components/ingredient-chip";
import { ClearPantryButton } from "@/components/clear-pantry-button";
import { PageContainer } from "@/components/page-container";
import { SelectedTray } from "@/components/selected-tray";
import { usePantry } from "@/hooks/use-pantry";
import { useProfile } from "@/hooks/use-profile";
import {
  CATEGORIES,
  getIngredientsByCategory,
  ingredientConflictsWithProfile,
} from "@/lib/ingredients";

export default function PantryPage() {
  const { profile, toggleAllergen, hydrated: profileReady } = useProfile();
  const {
    pantry,
    toggle,
    clearAll,
    searchIds,
    hydrated: pantryReady,
  } = usePantry();
  const [filter, setFilter] = useState("");
  const selected = useMemo(() => new Set(pantry.selectedIds), [pantry.selectedIds]);
  const ready = profileReady && pantryReady;

  const q = filter.trim().toLowerCase();

  return (
    <PageContainer wide>
      <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between md:mb-8">
        <div>
          <h1 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
            Pantry
          </h1>
          <p className="mt-1 text-muted-foreground md:text-lg">
            Inventory the cupboards. We&apos;ll rescue allergen-safe meals from what&apos;s already
            there.
          </p>
        </div>
        <ClearPantryButton count={pantry.selectedIds.length} onClear={clearAll} />
      </header>

      <div className="grid gap-8 lg:grid-cols-[minmax(16rem,20rem)_1fr] lg:gap-10">
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <section className="space-y-3" aria-labelledby="active-allergens">
            <h2
              id="active-allergens"
              className="text-sm font-semibold uppercase tracking-wide text-muted-foreground"
            >
              Active allergens
            </h2>
            {ready ? (
              <AllergenBadges allergens={profile.allergens} />
            ) : (
              <p className="text-sm text-muted-foreground">Loading…</p>
            )}
          </section>

          <section>
            <AllergenProfile allergens={profile.allergens} onToggle={toggleAllergen} />
          </section>
        </aside>

        <section aria-labelledby="ingredients-heading">
          <h2
            id="ingredients-heading"
            className="mb-3 font-heading text-lg font-semibold md:text-xl"
          >
            Ingredients
          </h2>
          <div className="mb-4 max-w-md">
            <Label htmlFor="ingredient-filter" className="sr-only">
              Filter ingredients
            </Label>
            <Input
              id="ingredient-filter"
              type="search"
              placeholder="Find an ingredient (e.g. cinnamon)"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="min-h-11"
              autoComplete="off"
            />
          </div>

          <Accordion
            type="multiple"
            defaultValue={["vegetables", "dairy", "pasta-rice"]}
            className="w-full"
          >
            {CATEGORIES.map((cat) => {
              const items = getIngredientsByCategory(cat.id).filter((ing) =>
                q ? ing.name.toLowerCase().includes(q) : true,
              );
              if (items.length === 0) return null;
              return (
                <AccordionItem key={cat.id} value={cat.id}>
                  <AccordionTrigger className="min-h-11 text-base font-semibold">
                    {cat.name}
                    <span className="ml-auto mr-2 text-xs font-normal text-muted-foreground">
                      {items.filter((i) => selected.has(i.id)).length}/{items.length}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="flex flex-wrap gap-2 pb-2">
                      {items.map((ing) => {
                        const conflicts = ingredientConflictsWithProfile(
                          ing,
                          profile.allergens,
                        );
                        return (
                          <IngredientChip
                            key={ing.id}
                            name={ing.name}
                            selected={selected.has(ing.id)}
                            conflictAllergens={conflicts}
                            onToggle={() => toggle(ing.id)}
                          />
                        );
                      })}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </section>
      </div>

      <SelectedTray
        selectedCount={pantry.selectedIds.length}
        searchIds={searchIds}
      />
    </PageContainer>
  );
}
