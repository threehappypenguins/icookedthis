import { BottomNav, TopNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

export function SiteShell({
  children,
  showFooter = true,
}: {
  children: React.ReactNode;
  showFooter?: boolean;
}) {
  return (
    <div className="flex min-h-dvh w-full flex-col">
      <TopNav />
      <main className="app-main-pad flex flex-1 flex-col">
        <div className="flex flex-1 flex-col">{children}</div>
        {showFooter ? <SiteFooter /> : null}
      </main>
      <BottomNav />
    </div>
  );
}
