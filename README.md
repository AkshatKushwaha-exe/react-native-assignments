# CampusStore

CampusStore is a student-union shop catalogue for North Quad. The Expo app runs on Android, iOS and the web. This repository follows the instructor’s [first brief](https://github.com/mrinal1224/React-Native-2028/blob/main/assignments/1.md) and [second brief](https://github.com/mrinal1224/React-Native-2028/blob/main/assignments/2.md).

## Run

Use Node 24.3 or a newer 24.x release, npm, and Docker for the local Supabase backend. From the repository root:

1. Run `npm ci`.
2. Start the project's database, REST gateway and Studio with the tested CLI version:

   ```sh
   npx supabase@3.5.0 start -x realtime,storage-api,imgproxy,mailpit,edge-runtime,logflare,vector,supavisor
   ```

3. On a fresh project, open the local Studio SQL Editor at `http://127.0.0.1:55473`. Run [schema.sql](database/schema.sql) once, then [seed.sql](database/seed.sql) and [permissions.sql](database/permissions.sql). Or apply the same files from the repository root:

   ```sh
   for file in database/schema.sql database/seed.sql database/permissions.sql; do
     docker exec -i supabase_db_campusstore-mobile psql -U postgres -d postgres -v ON_ERROR_STOP=1 < "$file" || break
   done
   ```

4. Copy `.env.example` to `.env`. Set `EXPO_PUBLIC_SUPABASE_URL` to the project URL and `EXPO_PUBLIC_SUPABASE_KEY` to the **publishable** key shown by `npx supabase@3.5.0 status`. For a browser on this computer the URL is `http://127.0.0.1:55471`. An Android Studio emulator reaches the host at `http://10.0.2.2:55471`. A physical phone needs an API address reachable from that phone. A hosted development project can use the same SQL with its HTTPS URL and publishable key.
5. Run `npm run web` for the browser or `npm start` for a phone running an Expo SDK 58 compatible client. Restart Expo after editing the environment. Run `npm run typecheck` to check TypeScript.

All ten stages are available as tags. Tags 1–8 run the local catalogue UI without Expo environment variables. The final version loads its catalogue from Supabase.

## Milestones

| Tag | Change |
| --- | --- |
| [assignment-1](https://github.com/AkshatKushwaha-exe/react-native-assignments/tree/assignment-1) | Built the safe-area Home screen with a campus location, search input and category introduction. |
| [assignment-2](https://github.com/AkshatKushwaha-exe/react-native-assignments/tree/assignment-2) | Added a controlled search preview and six reusable illustrated category cards. Tap a card to see its name. |
| [assignment-3](https://github.com/AkshatKushwaha-exe/react-native-assignments/tree/assignment-3) | Added Home and Explore tabs and a Stack route for each shelf, with a separate unknown-category view. |
| [assignment-4](https://github.com/AkshatKushwaha-exe/react-native-assignments/tree/assignment-4) | Added fifteen products, category filtering and product-specific ADD alerts. |
| [assignment-5](https://github.com/AkshatKushwaha-exe/react-native-assignments/tree/assignment-5) | Replaced the mapped product list with a two-column FlatList, a real count, and separate empty and unknown shelf screens. |

## Browsing

Home → category card → product shelf → ADD opens a product-specific “Cart coming soon” alert. Back returns to Home. Explore shows the shop location and hours. Typing in Home previews the trimmed search text and Clear resets it.

| Folder | Responsibility |
| --- | --- |
| `src/app/(tabs)` | Home and Explore routes |
| `src/app/category/[id].tsx` | Look up the selected shelf and render its product grid |
| `src/components` | Reusable category and product cards, shelf artwork and status messages |
| `src/types` | Category and Product models. Both use string IDs in the app. Product includes `category_id`, a pack size and a numeric price. |
| `utils/supabase.ts` | Public client configuration and missing-configuration message |
| `database` | Schema, seed, SQL exercises, read policies and verification queries |
| `postman` | Guest REST collection with assertions and empty environment variables |

## Checks and screenshots

The final Expo production export succeeded for Android, iOS and web. Interactive tests ran in the Expo web preview in Chromium at a 390 × 844 phone viewport. The foundation also ran at 320 × 568. Search previews and clears, the original category alert, Stack navigation and Back, the Explore tab, the selected product’s ADD alert and category isolation were exercised at their respective tags. In A5, Campus Pop-up is a valid empty shelf and `/category/999` is an unknown route. Run `npm run typecheck` at any tag.

[Live Home and search](evidence/a10/search.png) · [Live product shelf](evidence/a10/products.png) · [Screenshots by milestone](evidence)

Catalogue illustrations are by [OpenMoji](https://openmoji.org/), used under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Images load from the pinned OpenMoji 17 release on jsDelivr. An unavailable image shows the first letter of the item name.

## Database milestones

| Tag | Change and verification |
| --- | --- |
| [assignment-6](https://github.com/AkshatKushwaha-exe/react-native-assignments/tree/assignment-6) | Created the local Supabase project. Each category can contain many products. The foreign key blocks orphan products and deletion of a referenced shelf. RLS is enabled on both tables. [Constraint test](evidence/a6/constraints.txt) · [Table definitions](evidence/a6/schema.png) · [Test output](evidence/a6/constraints.png). |
| [assignment-7](https://github.com/AkshatKushwaha-exe/react-native-assignments/tree/assignment-7) | Entered Paper Goods through Studio, then seeded five populated shelves with three products each and one empty pop-up shelf. Re-running the seed preserves existing rows. [Manual insertion](evidence/a7/manual-entry.png) · [Saved row](evidence/a7/saved-row.png) · [SQL results](evidence/a7/queries.txt). |
| [assignment-8](https://github.com/AkshatKushwaha-exe/react-native-assignments/tree/assignment-8) | Restricted both client roles to SELECT. Ran the Postman collection against the Data API, including the denied guest price update and follow-up read. [Requests and responses](evidence/a8/api.txt) · [API run](evidence/a8/api.png) · [Role and policy inspection](evidence/a8/roles.png). |
| [assignment-9](https://github.com/AkshatKushwaha-exe/react-native-assignments/tree/assignment-9) | Home reads live categories and normalizes IDs for navigation. Detail reads its category by database ID, matching the original shelf name only for its temporary local products. A renamed shelf or new shelf can show zero local products until A10. [Live search](evidence/a9/search.png) · [Empty response](evidence/a9/empty-home.png). |
| [assignment-10](https://github.com/AkshatKushwaha-exe/react-native-assignments/tree/assignment-10) | Replaced the last local products with parallel, server-filtered queries. Odd rows use an empty layout cell. [Live product grid](evidence/a10/products.png) · [Empty shelf](evidence/a10/empty-shelf.png) · [Live regression checks](evidence/a10/live-checks.txt). |


## Live catalogue and permissions

Home requests the category ID, name and image when it mounts. Opening a shelf requests the category and its products in parallel, filtering both on the server. Each shelf of three products ends with one card and a layout-only spacer. The product count comes directly from the returned rows.

PostgreSQL generates category and product IDs. Each product belongs to one category through `products.category_id`. Prices use a nonnegative numeric column. The seed resolves relationships by category name and its uniqueness constraints let it run again safely.

The Data API exposes the public schema. On these two tables, the `anon` and `authenticated` roles have SELECT permission. Row-level SELECT policies allow catalogue rows to be read. A database password or service-role key would give a mobile client privileged access. The app uses only the publishable key, and local environment files are ignored.

To reproduce the API checks, import [the Postman collection](postman/CampusStore.postman_collection.json), set local values for `projectUrl` and `publishableKey`, then run the requests in order. The collection takes IDs from read responses. It checks a price filter and sort, attempts a no-op PATCH, expects a permissions error, and reads the original price again. [Execution results](evidence/a8/api.txt)

To exercise the UI, open Paper Goods and press ADD on a notebook, return Home, and open Campus Pop-up for the empty state. Open `/category/999` for the unknown route. Edit a product in the development database, leave its shelf, and reopen it to see the new value. [Live checks](evidence/a10/live-checks.txt) · [Missing configuration](evidence/a9/missing-config.png)
