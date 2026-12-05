# Starter recipes

The 38 starter recipes are in [scripts/recipe-list.ts](../scripts/recipe-list.ts): 5 breakfast, 15 lunch, 13 dinner and 5 snack.

## Source

Dataset [joackimagno/FILIPINO_RECIPES_2K](https://huggingface.co/datasets/joackimagno/FILIPINO_RECIPES_2K) on Hugging Face (1,988 rows, read December 5, 2026). Each recipe records its row number.

**The dataset states no license and does not say where its recipes came from.** Several rows read like copies from recipe websites and brand pages. For that reason only the dish choice, ingredients and amounts were taken. Names were tidied, brand names removed, and every description and step was rewritten. Confirm that the client is happy with this source before relying on it, and name it in the project's references.

The recipes have not been cooked or checked by a nutritionist.

## How ingredients count as foods

An ingredient is linked to a food on the [food list](food-list.md) when it is eaten as part of the dish. These are left unlinked:

- Meat, fish, eggs, tofu, noodles, flour, oil, sauces and other items that are not on the list.
- Seasonings and things taken out before serving: peppercorns, bay leaves, annatto, pandan, lemongrass, and the celery in Nilagang Baka.
- Ingredients whose only match on the list has a different color: red bell pepper (the list's bell pepper is green), green papaya (papaya is orange) and green mango.

Tomato sauce counts as tomato.

## Foods these recipes use that are not on the list

Ask the client whether to add them:

| Ingredient | Recipes |
| --- | --- |
| Moringa leaves (the list has only the pods and Chinese moringa) | Chicken Tinola, Dinengdeng |
| Coconut milk or cream | Ginataang dishes |
| Red bell pepper | Tortang Giniling, Chop Suey, Ginisang Repolyo, Pork Caldereta, Fish Escabeche, Papaya Atchara |
| Green papaya | Chicken Tinola, Papaya Atchara |
| Banana blossom | Kare-Kare |
| Squash flowers | Dinengdeng |
| Chili leaves | Chicken Tinola |

## Loading

```
npm run db:seed
npm run db:seed-recipes
```

The second command needs at least one admin account, which becomes the author. It only adds recipes whose name is not in the cookbook yet, so it never overwrites an admin's edits. A starter recipe that an admin deletes or renames comes back if it is run again.
