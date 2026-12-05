import Form from "next/form";
import Link from "next/link";
import { Shell } from "@/components/shell";
import { Setup } from "@/components/setup";
import { FoodTiles } from "@/components/forms";
import { pageActor } from "@/server/page-access";
import { browseFoods } from "@/server/data";
import { colours, colourLabels, colourShort } from "@/lib/rainbow";
export const dynamic = "force-dynamic";

const kinds = [
  ["fruit", "Fruit"],
  ["vegetable", "Vegetables"],
  ["grain", "Grains"],
  ["nut", "Nuts"],
] as const;

export default async function Foods({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const actor = await pageActor();
  const params = await searchParams;
  if (!actor)
    return (
      <Shell active="Foods">
        <Setup />
      </Shell>
    );
  const search = (params.search || "").slice(0, 100);
  const colour = colours.find((c) => c === params.colour);
  const category = kinds.find(([value]) => value === params.category)?.[0];
  const foods = await browseFoods(actor, { search, colour, category });

  /** The address for the current filters with some of them changed. */
  function filter(change: { colour?: string; category?: string }) {
    const next = new URLSearchParams();
    const all = { search, colour, category, ...change };
    for (const [key, value] of Object.entries(all))
      if (value) next.set(key, value);
    return next.size ? `/foods?${next}` : "/foods";
  }
  const choice = (href: string, chosen: boolean) => ({
    href,
    scroll: false,
    prefetch: false,
    "aria-current": chosen ? ("true" as const) : undefined,
  });

  return (
    <Shell active="Foods">
      <div className="foods">
        <div className="page-heading">
          <div>
            <h1>Foods</h1>
            <p>Familiar favorites. A few new discoveries.</p>
          </div>
        </div>
        <Form action="/foods" scroll={false} className="food-find">
          <input
            key={search}
            type="search"
            name="search"
            aria-label="Search foods"
            placeholder="Try kalabasa or squash"
            defaultValue={search}
          />
          {colour && <input type="hidden" name="colour" value={colour} />}
          {category && <input type="hidden" name="category" value={category} />}
          <button className="button">Search</button>
        </Form>
        <nav className="paint-box" aria-label="Filter by color">
          <Link {...choice(filter({ colour: "" }), !colour)}>
            <i className="dab every" />
            <span>All</span>
          </Link>
          {colours.map((c) => (
            <Link
              key={c}
              aria-label={colourLabels[c]}
              {...choice(
                filter({ colour: c === colour ? "" : c }),
                c === colour,
              )}
            >
              <i className={`dab ${c}`} />
              <span>{colourShort[c]}</span>
            </Link>
          ))}
        </nav>
        <nav className="kind-tabs" aria-label="Filter by category">
          <Link {...choice(filter({ category: "" }), !category)}>
            All foods
          </Link>
          {kinds.map(([value, label]) => (
            <Link
              key={value}
              {...choice(filter({ category: value }), value === category)}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="section-heading">
          <h2>Foods close to home</h2>
          <span className="muted">
            {foods.length} {foods.length === 1 ? "food" : "foods"}
          </span>
        </div>
        {foods.length ? (
          <FoodTiles
            // A new set of filters sets the table again, so the plates animate in.
            key={`${search}|${colour}|${category}`}
            foods={foods}
          />
        ) : (
          <div className="empty-meals">
            <h3>No foods found yet.</h3>
            <p>
              Try another search or clear your filters. If the list is empty,
              run the food seed script.
            </p>
            {(search || colour || category) && (
              <Link href="/foods" className="text-link">
                Clear filters
              </Link>
            )}
          </div>
        )}
      </div>
    </Shell>
  );
}
