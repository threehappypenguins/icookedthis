import { Badge } from "@/components/ui/badge";
import { INTOLERANCE_LABELS, type Intolerance } from "@/lib/constants";

export function AllergenBadges({
  allergens,
  emptyLabel = "No allergens set",
}: {
  allergens: Intolerance[];
  emptyLabel?: string;
}) {
  if (allergens.length === 0) {
    return <p className="text-sm text-muted-foreground">{emptyLabel}</p>;
  }
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Active allergens">
      {allergens.map((a) => (
        <li key={a}>
          <Badge variant="secondary" className="min-h-8 px-3 text-sm">
            Avoiding {INTOLERANCE_LABELS[a]}
          </Badge>
        </li>
      ))}
    </ul>
  );
}
