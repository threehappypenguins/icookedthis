"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PageContainer } from "@/components/page-container";
import { Button } from "@/components/ui/button";
import { usePantry } from "@/hooks/use-pantry";
import { useProfile } from "@/hooks/use-profile";
import { INGREDIENT_BY_ID, type Ingredient } from "@/lib/ingredients";
import { drawMysteryBasket } from "@/lib/mystery";
import { readMystery, writeMystery } from "@/lib/storage";

export default function MysteryPage() {
  const router = useRouter();
  const { profile, hydrated: profileReady } = useProfile();
  const { pantry, setPantry, hydrated: pantryReady } = usePantry();
  const [picks, setPicks] = useState<Ingredient[]>([]);
  const [ready, setReady] = useState(false);

  const reroll = useCallback(() => {
    const next = drawMysteryBasket(profile.allergens, pantry.selectedIds, 3);
    setPicks(next);
    writeMystery({ ingredientIds: next.map((i) => i.id) });
  }, [profile.allergens, pantry.selectedIds]);

  useEffect(() => {
    if (!profileReady || !pantryReady) return;
    const pantrySet = new Set(pantry.selectedIds);
    const saved = readMystery();
    if (saved.ingredientIds?.length === 3) {
      const loaded = saved.ingredientIds
        .map((id) => INGREDIENT_BY_ID[id])
        .filter(Boolean) as Ingredient[];
      if (
        loaded.length === 3 &&
        loaded.every(
          (ing) =>
            pantrySet.has(ing.id) &&
            !ing.allergens.some((a) => profile.allergens.includes(a)),
        )
      ) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate mystery basket
        setPicks(loaded);
        setReady(true);
        return;
      }
    }
    const next = drawMysteryBasket(profile.allergens, pantry.selectedIds, 3);
    setPicks(next);
    writeMystery({ ingredientIds: next.map((i) => i.id) });
    setReady(true);
  }, [profileReady, pantryReady, profile.allergens, pantry.selectedIds]);

  const findRecipes = () => {
    const ids = picks.map((p) => p.id);
    // Keep the full pantry; only narrow the search to this mission.
    setPantry((prev) => ({
      ...prev,
      searchIds: ids,
    }));
    writeMystery({ ingredientIds: ids });
    router.push("/recipes");
  };

  return (
    <PageContainer>
      <header className="mb-6 md:mb-8">
        <h1 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
          Missions
        </h1>
        <p className="mt-1 text-muted-foreground md:text-lg">
          Cupboard challenge: rescue a meal from three random pantry ingredients.
        </p>
      </header>

      {!ready ? (
        <p className="text-muted-foreground">Drawing your mission…</p>
      ) : picks.length < 3 ? (
        <div className="mx-auto max-w-md space-y-3 rounded-2xl border border-border bg-card p-6 text-center">
          <p className="font-heading text-lg font-semibold">Need more pantry food</p>
          <p className="text-sm text-muted-foreground">
            Pick at least 3 real ingredients in your pantry (spices and condiments
            count as at most one). Allergen-safe picks only.
          </p>
          <Button asChild className="min-h-11">
            <Link href="/pantry">Fill your pantry</Link>
          </Button>
        </div>
      ) : (
        <>
          <ul className="mb-8 grid gap-4 sm:grid-cols-3">
            {picks.map((ing, i) => (
              <li
                key={ing.id}
                className="rounded-2xl border border-border bg-card p-6 text-center shadow-sm md:p-8"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Ingredient {i + 1}
                </p>
                <p className="mt-2 font-heading text-2xl font-semibold md:text-3xl">{ing.name}</p>
              </li>
            ))}
          </ul>

          <div className="mx-auto flex max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
            <Button
              type="button"
              variant="outline"
              className="min-h-11 sm:min-w-40"
              onClick={reroll}
            >
              Reroll
            </Button>
            <Button type="button" className="min-h-11 sm:min-w-56" onClick={findRecipes}>
              Find recipes for this mission
            </Button>
          </div>
          <p className="mt-4 text-center text-xs text-muted-foreground md:text-sm">
            Completing a mission via &quot;I cooked this&quot; earns bonus points and the Mission
            Ace badge.
          </p>
        </>
      )}
    </PageContainer>
  );
}
