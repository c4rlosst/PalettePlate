import { Shell } from "@/components/shell";
import { Setup } from "@/components/setup";
import { PageTop } from "@/components/page-top";
import { RemindForm } from "@/components/remind-form";
import { pageActor } from "@/server/page-access";
import { listRecipes } from "@/server/data";
import { manilaDay, shiftDay } from "@/lib/rainbow";
export const dynamic = "force-dynamic";
export default async function Remind({
  searchParams,
}: {
  searchParams: Promise<{ day?: string }>;
}) {
  const actor = await pageActor();
  if (!actor)
    return (
      <Shell active="Calendar">
        <Setup />
      </Shell>
    );
  const today = manilaDay();
  const asked = (await searchParams).day;
  const valid =
    typeof asked === "string" &&
    /^20\d{2}-\d{2}-\d{2}$/.test(asked) &&
    !Number.isNaN(Date.parse(`${asked}T00:00:00Z`)) &&
    shiftDay(asked, 0) === asked &&
    asked >= today;
  const recipes = await listRecipes(actor);
  return (
    <Shell active="Calendar" bare>
      <div className="sheet-page">
        <PageTop
          title="Remind Me!"
          back="/calendar"
          backLabel="Back to My Calendar"
        />
        <RemindForm
          recipes={recipes.map((r) => r.name)}
          today={today}
          startDay={valid ? asked : shiftDay(today, 1)}
        />
      </div>
    </Shell>
  );
}
