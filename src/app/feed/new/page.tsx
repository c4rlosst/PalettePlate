import { Shell } from "@/components/shell";
import { Setup } from "@/components/setup";
import { PostComposer } from "@/components/feed";
import { PageTop } from "@/components/page-top";
import { pageActor } from "@/server/page-access";
import { listRecipes } from "@/server/data";
export const dynamic = "force-dynamic";
export default async function PostMeal() {
  const actor = await pageActor();
  if (!actor)
    return (
      <Shell active="Feed">
        <Setup />
      </Shell>
    );
  const cookbook = await listRecipes(actor);
  return (
    <Shell active="Feed" bare>
      <div className="sheet-page">
        <PageTop title="Post a meal" back="/feed" backLabel="Back to Feed" />
        <PostComposer
          recipes={cookbook.map((r) => ({ id: r.id, name: r.name }))}
        />
      </div>
    </Shell>
  );
}
