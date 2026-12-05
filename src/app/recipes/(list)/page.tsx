import Link from "next/link";
import { BookOpen, Plus } from "lucide-react";
import { Shell } from "@/components/shell";
import { Setup } from "@/components/setup";
import { RecipeVisual } from "@/components/recipe-visual";
import { pageActor } from "@/server/page-access";
import { listRecipes } from "@/server/data";
import { colourLabels } from "@/lib/rainbow";
export const dynamic = "force-dynamic";
const meals = ["breakfast", "lunch", "dinner", "snack"] as const;
export default async function Recipes({
  searchParams,
}: {
  searchParams: Promise<{ meal?: string }>;
}) {
  const actor = await pageActor();
  if (!actor)
    return (
      <Shell active="Recipes">
        <Setup />
      </Shell>
    );
  const asked = (await searchParams).meal;
  const meal = meals.find((m) => m === asked);
  const all = await listRecipes(actor);
  const list = meal ? all.filter((r) => r.mealType === meal) : all;
  const isAdmin = actor.role === "admin";
  return (
    <Shell active="Recipes">
      <div className="page-heading recipes-heading">
        <div>
          <h1>Recipes</h1>
          <p>Filipino dishes with every ingredient and step.</p>
        </div>
        {isAdmin && (
          <Link href="/recipes/new" className="button">
            <Plus size={17} />
            New recipe
          </Link>
        )}
      </div>
      {all.length > 0 && (
        <nav className="kind-tabs" aria-label="Filter by meal">
          {[undefined, ...meals].map((value) => (
            <Link
              key={value ?? "all"}
              href={value ? `/recipes?meal=${value}` : "/recipes"}
              aria-current={value === meal ? "page" : undefined}
              className="capitalize"
              scroll={false}
            >
              {value ?? "All"}
            </Link>
          ))}
        </nav>
      )}
      {list.length ? (
        <div className="recipe-grid">
          {list.map((r, index) => (
            <Link href={`/recipes/${r.id}`} className="recipe-card" key={r.id}>
              <span className="recipe-thumb">
                <RecipeVisual
                  name={r.name}
                  imageId={r.imageId}
                  art={r.art}
                  lazy={index > 5}
                />
                <span className="recipe-meal" data-meal={r.mealType}>
                  {r.mealType}
                </span>
              </span>
              <div className="recipe-body">
                <h2>{r.name}</h2>
                {r.description && <p>{r.description}</p>}
                <div className="recipe-meta">
                  <span>
                    {r.ingredientCount}{" "}
                    {r.ingredientCount === 1 ? "ingredient" : "ingredients"}
                  </span>
                  <span className="recipe-dots">
                    {r.colours.map((c) => (
                      <i
                        key={c}
                        className={`mini-dot ${c}`}
                        title={colourLabels[c]}
                      />
                    ))}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="empty-meals">
          <span className="empty-icon">
            <BookOpen size={28} />
          </span>
          <h3>{meal ? `No ${meal} recipes yet.` : "No recipes yet."}</h3>
          <p>
            {isAdmin
              ? "Add a dish, with its ingredients and steps."
              : "New recipes will show up here soon."}
          </p>
          {isAdmin && (
            <Link href="/recipes/new" className="button">
              Write a recipe
            </Link>
          )}
        </div>
      )}
    </Shell>
  );
}
