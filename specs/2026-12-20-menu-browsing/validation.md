# Validation — Menu browsing

## Automated checks
- `npx tsc --noEmit` completes successfully.
- `git diff --check` reports no whitespace errors.
- No dependency was added or changed for this phase.

## Manual checks
- Start the app with `npx expo start` and open it in Expo Go on Android and
  iPhone (or use the available simulator/device).
- Open the Menu tab and verify six items are grouped into Main dishes, Salads,
  and Pastries.
- Verify each item shows its neutral local image placeholder, name, and UZS
  price.
- Verify the screen clearly identifies all sample menu values as fictional
  and non-final.
- Open each dish and verify its placeholder image, name, category, and price
  match the selected menu item.
- Verify the layout remains readable with body text at least 18 pt on Android
  and iPhone screen sizes.

## Merge criteria
- All automated and manual checks above pass.
- The feature spec has been approved before implementation.
- Work is limited to Phase 2 menu browsing.
