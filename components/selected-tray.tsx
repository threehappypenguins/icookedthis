"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export function SelectedTray({
  selectedCount,
  searchIds,
  findHref = "/recipes",
  findLabel = "Find recipes",
}: {
  selectedCount: number;
  searchIds: string[];
  findHref?: string;
  findLabel?: string;
}) {
  return (
    <section
      aria-labelledby="pantry-search-heading"
      className="mt-10 border-t border-border pt-8"
    >
      <h2 id="pantry-search-heading" className="font-heading text-lg font-semibold md:text-xl">
        Ready to rescue?
      </h2>

      {selectedCount === 0 ? (
        <p className="mt-2 text-sm text-muted-foreground md:text-base">
          Select at least one ingredient above, then find rescue recipes.
        </p>
      ) : (
        <p className="mt-2 text-sm text-muted-foreground md:text-base">
          {selectedCount} ingredient{selectedCount === 1 ? "" : "s"} inventoried. Recipes can use
          any of them — they don&apos;t need to include every item.
        </p>
      )}

      <div className="mt-5">
        {searchIds.length === 0 ? (
          <Button type="button" size="lg" className="min-h-12 px-8 text-base" disabled>
            {findLabel}
          </Button>
        ) : (
          <Button asChild size="lg" className="min-h-12 px-8 text-base">
            <Link href={findHref}>{findLabel}</Link>
          </Button>
        )}
      </div>
    </section>
  );
}
