"use client";

import Image from "next/image";
import { Clock, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { RecipeResult } from "@/lib/recipes";

export function RecipeCard({
  recipe,
  onCooked,
  cooked,
}: {
  recipe: RecipeResult;
  onCooked: () => void;
  cooked?: boolean;
}) {
  const src = recipe.image || "/placeholders/recipe-1.svg";
  const isRemote = src.startsWith("http");

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="relative aspect-[16/10] w-full shrink-0 bg-muted">
        <Image
          src={src}
          alt=""
          fill
          className="object-cover"
          sizes="(max-width: 512px) 100vw, 512px"
          unoptimized={!isRemote}
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <h3 className="font-heading text-xl font-semibold leading-snug">{recipe.title}</h3>
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          {typeof recipe.readyInMinutes === "number" ? (
            <span className="inline-flex items-center gap-1">
              <Clock className="size-4" aria-hidden />
              {recipe.readyInMinutes} min
            </span>
          ) : null}
          {typeof recipe.usedIngredientCount === "number" ? (
            <span>
              Uses {recipe.usedIngredientCount}
              {typeof recipe.missedIngredientCount === "number"
                ? ` · missing ${recipe.missedIngredientCount}`
                : null}
            </span>
          ) : null}
        </div>
        {recipe.usedIngredients && recipe.usedIngredients.length > 0 ? (
          <p className="text-sm">
            <span className="font-semibold">Have: </span>
            {recipe.usedIngredients.map((i) => i.name).join(", ")}
          </p>
        ) : null}
        {recipe.missedIngredients && recipe.missedIngredients.length > 0 ? (
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Need: </span>
            {recipe.missedIngredients.map((i) => i.name).join(", ")}
          </p>
        ) : null}
        {recipe.sourceName ? (
          <p className="text-xs text-muted-foreground">Source: {recipe.sourceName}</p>
        ) : null}
        <div className="mt-auto flex flex-col gap-2 pt-1 sm:flex-row">
          <Button asChild variant="outline" className="min-h-11 flex-1">
            <a
              href={recipe.sourceUrl || recipe.spoonacularSourceUrl || "#"}
              target="_blank"
              rel="noopener noreferrer"
            >
              View recipe
              <ExternalLink className="size-4" aria-hidden />
            </a>
          </Button>
          <Button
            type="button"
            className="min-h-11 flex-1"
            variant={cooked ? "secondary" : "default"}
            onClick={onCooked}
            aria-pressed={cooked}
          >
            {cooked ? "Cooked!" : "I cooked this"}
          </Button>
        </div>
      </div>
    </article>
  );
}
