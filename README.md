# PalettePlate

A local-first Filipino food tracker. Next.js App Router, TypeScript, Tailwind, MySQL, Drizzle, and Better Auth. No Supabase database or Supabase Auth.

## Food sources and cleaning

The food list is `scripts/foods.csv`: 241 fruits, vegetables, grains and nuts supplied by the client. [docs/food-list.md](docs/food-list.md) records how it was cleaned and which entries still need the client's answer. The list names no original reference, and each stored row says so.

`npm run db:seed` makes the database match the file: it adds new foods, updates the names, color and type of existing ones, and hides (archives) foods that are no longer listed. Nothing is deleted, so likes and past meals stay attached; past meals keep the color recorded when they were logged. To change the list, edit the CSV and keep each food's `id`. Grains and nuts are searchable but do not count toward the rainbow. Nutritional values are empty because they are unknown; do not invent values or scrape restricted PhilFCT data.

## Database changes and backups

Edit `src/db/schema.ts` (the reasoning behind the tables is in [docs/schema-decisions.md](docs/schema-decisions.md)), run `npm run db:generate`, review numbered SQL, and run `npm run db:migrate`. Never use schema push or edit live tables. Initial migration creates InnoDB tables under the database's utf8mb4 collation.

Use `npm run db:dump`. Dumps go to ignored `backups/`. To restore intentionally: `npm run db:restore -- backups/FILE.sql --confirm`. This replaces data; restore to a rehearsal database first. Put MySQL CLI tools on PATH or set `MYSQL_BIN` and `MYSQLDUMP_BIN` to absolute executable paths. Hosted TLS supports `DATABASE_TLS=true` and optional `DATABASE_CA`; backup tools accept `DATABASE_CA_FILE`. `DATABASE_POOL_SIZE` sets the app's connection pool size (default 3, maximum 5). Passwords are passed through the child environment, never command arguments.

## Security and current limitations

App data queries live in `src/server/data.ts`; each operation requires a verified actor and scopes reads/writes to their ID. Auth-library persistence is handled by its Drizzle adapter. Browser requests cannot set roles. Sessions and rate limits live in MySQL. Passwords use Argon2id. Production HTTPS uses Secure, httpOnly, SameSite=Lax cookies; local HTTP must use non-Secure cookies. Codes are hashed in the database. URL-based verification/reset endpoints are disabled. React escapes user text. Server actions use Zod and Next.js origin checks. CSP currently allows inline scripts required by the framework; move to per-request nonces before publishing.

This is not the entire MVP. A moderation queue and full Tagalog copy remain unfinished. Friends and shares remain stretch goals.

**Logging meals.** The food list on `/log` filters by color and by type (fruits, vegetables, grains, nuts) and also lists the cookbook's recipes. Logging a recipe records the recipe plus the foods its ingredients are linked to, so a recipe with no linked ingredient cannot be logged. Every food has its own drawing in `src/components/food-icons/`.

**Recipe photos.** Admins can add one photo to a recipe; it is stored in the same private bucket as feed photos and replaced or removed when the recipe is saved. Many starter recipes come with a freely licensed stock photo, credited on the recipe page ([docs/recipe-photos.md](docs/recipe-photos.md)). A recipe with neither shows a plate drawn from its own ingredients.

**Starter recipes.** `npm run db:seed-recipes` adds 38 Filipino recipes to the cookbook. Their source and how ingredients are linked to foods are described in [docs/recipe-list.md](docs/recipe-list.md).

**Home screen and drawings.** Home shows a plate divided by the colors eaten on the chosen day, a date strip and calendar for earlier days (`/?day=YYYY-MM-DD`), and one card per meal. The hand-drawn icons are in `public/icons/` and are used through `src/components/doodle.tsx`; the chef icon there is a temporary stand-in.

**Calendar and reminders.** `/calendar` shows logged days and upcoming reminders; `/calendar/remind` sets one for a meal, optionally repeating, with the recipes (up to 10) and single foods (up to 20) to eat then. A reminder needs at least one of those or a name of its own. Today's view on Home lists the next three. Reminders are private to their owner. The app sends no notifications itself: each reminder downloads as a calendar file, and the phone's own calendar does the alerting, so deleting a reminder here does not remove a copy already added to the phone. Migrations `0004_reminders` (the `reminders` table and the "Others" meal type) and `0006_reminder_menu` (the chosen recipes and foods) must be applied to a database before this code runs against it.

**Feed and photos.** Signed-in users can post a photo (optionally linked to a cookbook recipe), heart posts and comment. Posts publish immediately; authors can delete their own posts and comments, and admins can delete any. Photos are stored in a private S3-compatible bucket configured with the `STORAGE_*` variables (see `.env.example`). The browser shrinks and re-encodes each photo (which removes camera metadata such as GPS), the server accepts only JPEG, PNG or WebP by checking the file's first bytes, caps uploads at 4 MB, and serves images only to signed-in users through `/api/images/:id`. A photo that was uploaded but never posted stays unattached; each user can hold at most 10 of those. Moderation and abuse controls beyond admin deletion are not built yet.

**People and profile pictures.** Names and avatars on posts and comments link to `/people/:id`. That page shows only a person's display name, picture, join month and published posts; email, contact number, region and gender are never shown to other members. A profile picture is cropped to a square in the browser, stored in the same bucket under `avatars/`, and its path is kept in the user's `image` column; changing or removing it deletes the old file.

Manual source review, dependency auditing, and automated ownership/role tests are used for this slice; they do not replace a deployment review. The legacy drizzle-kit helper's esbuild dependency is overridden to a patched compatible version; migration generation is verified after that change. `npm audit` reports zero vulnerabilities at implementation time. Session tokens use case-sensitive collation. Do not deploy until the [deployment checklist](docs/deploy-checklist.md) and end-to-end auth/database tests pass.
