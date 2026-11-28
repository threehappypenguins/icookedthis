import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col">
      <section className="relative min-h-[78dvh] w-full overflow-hidden md:min-h-[85dvh]">
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_10%,oklch(0.88_0.08_55)_0%,transparent_50%),radial-gradient(ellipse_at_90%_80%,oklch(0.82_0.08_165)_0%,transparent_45%),linear-gradient(160deg,oklch(0.94_0.04_55)_0%,oklch(0.97_0.02_70)_40%,oklch(0.92_0.05_30)_100%)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -right-[12%] top-[8%] h-[70vmin] w-[70vmin] opacity-[0.22] md:-right-[4%] md:top-[5%] md:h-[85vmin] md:w-[85vmin] md:opacity-[0.28]"
          aria-hidden
        >
          <Image
            src="/logo.png"
            alt=""
            fill
            priority
            className="object-contain animate-[hero-float_8s_ease-in-out_infinite]"
            sizes="85vmin"
          />
        </div>
        <div
          className="pointer-events-none absolute -left-[10%] bottom-[-8%] h-[40vmin] w-[40vmin] rounded-full bg-sage/25 blur-3xl md:h-[50vmin] md:w-[50vmin]"
          aria-hidden
        />

        <div className="relative z-10 mx-auto flex min-h-[78dvh] w-full max-w-6xl flex-col justify-end px-4 pb-12 pt-20 md:min-h-[85dvh] md:justify-center md:px-6 md:pb-16 lg:px-8">
          <div className="max-w-xl animate-[hero-rise_0.9s_ease-out_both] md:max-w-2xl">
            <div className="mb-5 md:mb-6">
              <Image
                src="/logo.png"
                alt="I cooked this logo"
                width={112}
                height={112}
                className="size-20 md:size-28"
                priority
              />
            </div>
            <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
              I cooked this
            </h1>
            <p className="mt-4 max-w-lg text-base text-foreground/90 sm:text-lg md:text-xl">
              Tap what&apos;s in your pantry, set your allergens, and find recipes that are safe to
              cook tonight.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild size="lg" className="min-h-12 px-8 text-base">
                <Link href="/pantry">Open my pantry</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="min-h-12 px-8 text-base">
                <Link href="/mystery">Try Mystery Basket</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6 md:py-16 lg:px-8">
        <h2 className="font-heading text-2xl font-semibold md:text-3xl">How it works</h2>
        <ol className="mt-6 grid gap-6 sm:grid-cols-3">
          {[
            {
              step: "1",
              title: "Set allergens",
              body: "Choose once — they filter every search automatically.",
            },
            {
              step: "2",
              title: "Tap your pantry",
              body: "Chip-pick ingredients. No typing required.",
            },
            {
              step: "3",
              title: "Cook & level up",
              body: "Earn points, streaks, badges, and chef levels.",
            },
          ].map((item) => (
            <li
              key={item.step}
              className="rounded-2xl border border-border/80 bg-card/70 p-5 md:p-6"
            >
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                Step {item.step}
              </p>
              <p className="mt-2 font-heading text-xl font-semibold">{item.title}</p>
              <p className="mt-2 text-sm text-muted-foreground md:text-base">{item.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
