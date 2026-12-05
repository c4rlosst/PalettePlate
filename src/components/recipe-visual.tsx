import { FoodArt, RecipeArt } from "@/components/food-art";
import { Photo } from "@/components/photo";
import type { ArtFood } from "@/lib/recipe-art";
import { stockPhoto } from "@/lib/stock-photos";

/**
 * An admin's photo of the dish, else a stock photo of it, else a plate of what
 * goes into it.
 */
export function RecipeVisual({
  name,
  imageId,
  art,
  lazy = false,
}: {
  name: string;
  imageId: string | null;
  art: ArtFood[];
  lazy?: boolean;
}) {
  const stock = stockPhoto(name);
  const src = imageId
    ? `/api/images/${imageId}`
    : stock && `/recipe-photos/${stock.file}`;
  if (src)
    return (
      <Photo
        key={src}
        src={src}
        alt={name}
        lazy={lazy}
        className="recipe-shot"
      />
    );
  return (
    <span
      className={`recipe-cloth ${art[0]?.colour ?? "white-brown"}`}
      aria-hidden="true"
    >
      <span className="recipe-dish" data-count={art.length}>
        {art.length ? (
          art.map((food) => (
            <span key={food.id} className={food.colour}>
              <FoodArt id={food.id} category={food.category} />
            </span>
          ))
        ) : (
          <span className="white-brown">
            <RecipeArt />
          </span>
        )}
      </span>
    </span>
  );
}
