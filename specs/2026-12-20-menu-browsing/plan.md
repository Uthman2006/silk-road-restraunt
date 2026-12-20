# Plan — Menu browsing

## Task group 1 — Add fictional mock menu data
1. Add six clearly labeled prototype `MenuItem` values in a TypeScript data file.
2. Use only the `MenuItem` fields from the class diagram: `name`, `category`,
   `price`, and `prepMinutes`. Do not add IDs or image fields to the class.
3. Use a separate presentation mapping for dish image placeholders. Keep all
   sample values marked as fictional and non-final.

## Task group 2 — Build the Menu screen
1. Group dishes by category.
2. Show each dish's neutral local image placeholder, name, and whole UZS price.
3. Show a visible notice that the menu values are fictional prototype samples.
4. Follow the warm `StyleSheet` design and 18 pt minimum body text. Add no
   libraries.

## Task group 3 — Open a dish entry screen
1. Make each menu item open a dish screen for that sample.
2. Show the sample's placeholder image, name, category, and price there.
3. Keep portion choice, preparation-time display, and pre-order actions for
   Phase 3.

## Task group 4 — Check the slice
1. Run `npx tsc --noEmit` and `git diff --check`.
2. Start the app and inspect Menu and a dish screen on Android and iPhone, or
   use available simulator/device coverage.
3. Confirm all six sample items appear in their categories and the fictional
   sample notice is visible.
4. Confirm no dependency was added or changed.
