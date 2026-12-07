# CampusStore

CampusStore is a student-union shop catalogue for North Quad. The Expo app runs on Android, iOS and the web. This repository follows the instructor’s [first brief](https://github.com/mrinal1224/React-Native-2028/blob/main/assignments/1.md) and [second brief](https://github.com/mrinal1224/React-Native-2028/blob/main/assignments/2.md).

## Run

Use Node 24.3 or a newer 24.x release and npm. Run `npm ci`, then `npm start` and choose a device with the matching Expo SDK. For a browser preview use `npm run web`. Run `npm run typecheck` to check the TypeScript source.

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
| `src/data` | Typed local catalogue. Category has a string ID, name and image. Product links to a category by string ID and adds name, image, pack size and numeric price. |

## Checks and screenshots

The Expo web preview was exercised in Chromium at a 390 × 844 phone viewport. The foundation also ran at 320 × 568. Search previews and clears, the original category alert, Stack navigation and Back, the Explore tab, the selected product’s ADD alert and category isolation were exercised at their respective tags. In A5, Campus Pop-up is a valid empty shelf and `/category/999` is an unknown route. Run `npm run typecheck` at any tag.

[Home and search](evidence/a5/search.png) · [Product shelf](evidence/a5/products.png) · [Screenshots by milestone](evidence)

Catalogue illustrations are by [OpenMoji](https://openmoji.org/), used under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Images load from the pinned OpenMoji 17 release on jsDelivr. An unavailable image shows the first letter of the item name.

## Database milestones

| Tag | Change and verification |
| --- | --- |
| [assignment-6](https://github.com/AkshatKushwaha-exe/react-native-assignments/tree/assignment-6) | Created the local Supabase project. Each category can contain many products. The foreign key blocks orphan products and deletion of a referenced shelf. RLS is enabled on both tables. [Constraint test](evidence/a6/constraints.txt) · [Table definitions](evidence/a6/schema.png) · [Test output](evidence/a6/constraints.png). |
| [assignment-7](https://github.com/AkshatKushwaha-exe/react-native-assignments/tree/assignment-7) | Entered Paper Goods through Studio, then seeded five populated shelves with three products each and one empty pop-up shelf. Re-running the seed preserves existing rows. [Manual insertion](evidence/a7/manual-entry.png) · [Saved row](evidence/a7/saved-row.png) · [SQL results](evidence/a7/queries.txt). |
| [assignment-8](https://github.com/AkshatKushwaha-exe/react-native-assignments/tree/assignment-8) | Restricted both client roles to SELECT. Ran the Postman collection against the Data API, including the denied guest price update and follow-up read. [Requests and responses](evidence/a8/api.txt) · [API run](evidence/a8/api.png) · [Role and policy inspection](evidence/a8/roles.png). |
| [assignment-9](https://github.com/AkshatKushwaha-exe/react-native-assignments/tree/assignment-9) | Home reads live categories and normalizes IDs for navigation. Detail reads its category by database ID, matching the original shelf name only for its temporary local products. A renamed shelf or new shelf can show zero local products until A10. [Live search](evidence/a9/search.png) · [Empty response](evidence/a9/empty-home.png). |
