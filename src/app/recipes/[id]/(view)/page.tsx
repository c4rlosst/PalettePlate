import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Doodle } from "@/components/doodle";
import { Shell } from "@/components/shell";
import { Setup } from "@/components/setup";
import { DeleteRecipe } from "@/components/recipe-form";
import { RecipeVisual } from "@/components/recipe-visual";
import { pageActor } from "@/server/page-access";
import { getRecipe } from "@/server/data";
import { colourLabels, rainbowDay } from "@/lib/rainbow";
import { plateFoods } from "@/lib/recipe-art";
import { licenseLinks, stockPhoto } from "@/lib/stock-photos";
export const dynamic = "force-dynamic";
export default async function RecipePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const actor = await pageActor();
  const { id } = await params;
  if (!actor)
    return (
      <Shell active="Recipes">
        <Setup />
      </Shell>
    );
  let data: Awaited<ReturnType<typeof getRecipe>>;
  try {
    data = await getRecipe(actor, id);
  } catch {
    notFound();
  }
  const { recipe, ingredients, imageId } = data;
  const stock = imageId ? undefined : stockPhoto(recipe.name);
  const groups: { title: string; items: typeof ingredients }[] = [];
  for (const line of ingredients) {
    const last = groups[groups.length - 1];
    if (last && last.title === line.section) last.items.push(line);
    else groups.push({ title: line.section, items: [line] });
  }
  const steps = (recipe.instructions || "")
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
  const rainbow = rainbowDay(
    ingredients.flatMap((i) =>
      i.colour && i.category ? [{ colour: i.colour, category: i.category }] : [],
    ),
  );
  return (
    <Shell active="Recipes">
      <article className="recipe-detail">
        <Link href="/recipes" className="back-link">
          <ArrowLeft size={16} /> All recipes
        </Link>
        <header className="recipe-hero">
          <figure className="recipe-figure">
            <div className="recipe-picture">
              <RecipeVisual
                name={recipe.name}
                imageId={imageId}
                art={plateFoods(ingredients)}
              />
            </div>
            {stock && (
              <figcaption className="recipe-credit">
                {stock.note && <span>{stock.note} </span>}
                <a href={stock.source} target="_blank" rel="noreferrer">
                  Photo
                </a>{" "}
                by {stock.author},{" "}
                <a
                  href={licenseLinks[stock.license]}
                  target="_blank"
                  rel="noreferrer"
                >
                  {stock.license}
                </a>
                , via Wikimedia Commons.
              </figcaption>
            )}
          </figure>
          <div className="recipe-summary">
            <span className="recipe-meal" data-meal={recipe.mealType}>
              {recipe.mealType}
            </span>
            <h1>{recipe.name}</h1>
            {recipe.description && (
              <p className="recipe-intro">{recipe.description}</p>
            )}
            {rainbow.count > 0 && (
              <div className="recipe-colors">
                <p>
                  Brings {rainbow.count}{" "}
                  {rainbow.count === 1 ? "color" : "colors"} to your plate
                </p>
                <ul>
                  {rainbow.eaten.map((c) => (
                    <li key={c}>
                      <i className={`mini-dot ${c}`} />
                      {colourLabels[c]}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </header>
        <div className="recipe-columns">
          <section className="recipe-section recipe-ingredients">
            <h2>Ingredients</h2>
            {groups.map((g, index) => (
              <div key={`${g.title}-${index}`} className="ingredient-block">
                {g.title && <h3>{g.title}</h3>}
                <ul className="ingredient-list">
                  {g.items.map((i) => (
                    <li key={i.id}>
                      <i className={`mini-dot ${i.colour ?? "plain"}`} />
                      <span>
                        {i.amount && <strong>{i.amount} </strong>}
                        {i.item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
          {steps.length > 0 && (
            <section className="recipe-section">
              <h2>Instructions</h2>
              <ol className="step-list">
                {steps.map((s, index) => (
                  <li key={index}>{s}</li>
                ))}
              </ol>
            </section>
          )}
        </div>
        {actor.role === "admin" && (
          <div className="admin-actions">
            <Link href={`/recipes/${recipe.id}/edit`} className="button">
              <Doodle name="pencil" size={18} /> Edit recipe
            </Link>
            <DeleteRecipe id={recipe.id} />
          </div>
        )}
      </article>
    </Shell>
  );
}
