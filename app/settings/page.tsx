"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageContainer } from "@/components/page-container";
import { Button } from "@/components/ui/button";
import { clearSearchCache } from "@/lib/cache";
import { loadDemoData } from "@/lib/demo-data";
import { CACHE_TTL_MS } from "@/lib/constants";

export default function SettingsPage() {
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const isDev = process.env.NODE_ENV === "development";

  return (
    <PageContainer>
      <header className="mb-6 md:mb-8">
        <h1 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
          Settings
        </h1>
        <p className="mt-1 text-muted-foreground md:text-lg">Cache and demo tools.</p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="space-y-3 rounded-2xl border border-border bg-card p-4 md:p-6">
          <h2 className="font-heading text-lg font-semibold">Search cache</h2>
          <p className="text-sm text-muted-foreground">
            Recipe searches are cached in this browser for {CACHE_TTL_MS / (60 * 1000)} minutes to
            protect the Spoonacular quota.
          </p>
          <Button
            type="button"
            variant="outline"
            className="min-h-11 w-full"
            onClick={() => {
              clearSearchCache();
              setMessage("Search cache cleared.");
            }}
          >
            Clear cache
          </Button>
        </section>

        {isDev ? (
          <section className="space-y-3 rounded-2xl border border-border bg-card p-4 md:p-6">
            <h2 className="font-heading text-lg font-semibold">Demo data (dev only)</h2>
            <p className="text-sm text-muted-foreground">
              Seeds allergens, a pantry, and cooked history so badges and levels look good.
            </p>
            <Button
              type="button"
              className="min-h-11 w-full"
              onClick={() => {
                loadDemoData();
                setMessage("Demo data loaded. Opening My Kitchen…");
                window.setTimeout(() => router.push("/kitchen"), 400);
              }}
            >
              Load demo data
            </Button>
          </section>
        ) : null}

        <section className="space-y-3 rounded-2xl border border-dashed border-primary/40 bg-primary/5 p-4 md:p-6 md:col-span-2">
          <h2 className="font-heading text-lg font-semibold">Demo day</h2>
          <p className="text-sm text-muted-foreground">
            Seed sample progress for judges if live cooking history is empty.
          </p>
          <Button
            type="button"
            variant="secondary"
            className="min-h-11 w-full md:max-w-xs"
            onClick={() => {
              loadDemoData();
              setMessage("Demo data loaded.");
              window.setTimeout(() => router.push("/kitchen"), 400);
            }}
          >
            Load demo data
          </Button>
        </section>
      </div>

      {message ? (
        <p className="mt-4 text-sm font-medium text-sage-foreground" role="status">
          {message}
        </p>
      ) : null}
    </PageContainer>
  );
}
