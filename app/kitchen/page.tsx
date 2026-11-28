"use client";

import Image from "next/image";
import { Award, Flame, Star } from "lucide-react";
import { PageContainer } from "@/components/page-container";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useProgress } from "@/hooks/use-progress";

export default function KitchenPage() {
  const { progress, points, streak, badges, level, hydrated } = useProgress();

  return (
    <PageContainer wide>
      <header className="mb-6 md:mb-8">
        <h1 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
          Career
        </h1>
        <p className="mt-1 text-muted-foreground md:text-lg">
          Career levels, streaks, badges, and meals you rescued.
        </p>
      </header>

      {!hydrated ? (
        <p className="text-muted-foreground">Loading…</p>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[minmax(18rem,24rem)_1fr] lg:gap-10">
          <div className="space-y-6">
            <section className="rounded-2xl border border-border bg-card p-4 shadow-sm md:p-6">
              <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Career level
              </p>
              <h2 className="mt-1 font-heading text-2xl font-semibold md:text-3xl">
                {level.level.name}
              </h2>
              <div className="mt-3 flex flex-wrap gap-4 text-sm md:text-base">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Star className="size-4 text-primary" aria-hidden />
                  {points} points
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Flame className="size-4 text-primary" aria-hidden />
                  {streak}-day streak
                </span>
              </div>
              <div className="mt-4">
                <div className="mb-2 flex justify-between text-xs text-muted-foreground">
                  <span>{level.level.name}</span>
                  <span>
                    {level.next
                      ? `${level.pointsNeeded} to ${level.next.name}`
                      : "Max level"}
                  </span>
                </div>
                <Progress value={level.progress} aria-label="Progress to next career level" />
              </div>
            </section>

            <section aria-labelledby="badges-heading">
              <h2 id="badges-heading" className="mb-3 font-heading text-lg font-semibold">
                Badges
              </h2>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {badges.map((badge) => (
                  <li
                    key={badge.id}
                    className={`flex items-start gap-3 rounded-xl border p-3 ${
                      badge.earned
                        ? "border-primary/40 bg-primary/10"
                        : "border-border bg-card opacity-70"
                    }`}
                  >
                    <Award
                      className={`mt-0.5 size-6 shrink-0 ${badge.earned ? "text-primary" : "text-muted-foreground"}`}
                      aria-hidden
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-semibold">{badge.name}</p>
                        <Badge variant={badge.earned ? "default" : "outline"}>
                          {badge.earned ? "Earned" : "Locked"}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{badge.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section aria-labelledby="history-heading">
            <h2 id="history-heading" className="mb-3 font-heading text-lg font-semibold">
              Rescue history
            </h2>
            {progress.cooked.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Nothing rescued yet — find a recipe and tap &quot;I cooked this&quot;.
              </p>
            ) : (
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(min(100%,18rem),1fr))]">
                {progress.cooked.map((item, idx) => (
                  <li
                    key={`${item.recipeId}-${item.date}-${idx}`}
                    className="flex gap-3 rounded-xl border border-border bg-card p-3"
                  >
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-muted">
                      <Image
                        src={item.image || "/placeholders/recipe-1.svg"}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="64px"
                        unoptimized={!item.image?.startsWith("http")}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold leading-snug [overflow-wrap:anywhere]">
                        {item.title}
                      </p>
                      <p className="text-sm text-muted-foreground">{item.date}</p>
                      <p className="text-xs text-muted-foreground">
                        +{item.pointsEarned ?? 10} pts
                        {item.fromMystery ? " · Mission" : ""}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}
    </PageContainer>
  );
}
