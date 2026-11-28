import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-card/60 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-muted-foreground md:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 md:gap-10">
          <p>
            <span className="font-heading font-semibold text-foreground">I cooked this</span>
            {" — "}
            field kit for the Pantry Rescue Chef. Filters are based on Spoonacular data and are not
            a guarantee. Always check ingredient labels.
          </p>
          <div>
            <p>
              Recipe data powered by{" "}
              <a
                href="https://spoonacular.com/food-api"
                className="underline underline-offset-2 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                target="_blank"
                rel="noopener noreferrer"
              >
                Spoonacular Food API
              </a>
              . Credit each recipe&apos;s original source when viewing.
            </p>
            <p className="mt-3 md:hidden">
              <Link
                href="/settings"
                className="underline underline-offset-2 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Settings
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
