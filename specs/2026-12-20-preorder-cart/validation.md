# Validation — Dish portions and pre-order cart

## Automated checks
- `npx tsc --noEmit` completes successfully.
- `git diff --check` reports no whitespace errors.
- No dependency was added or changed for this phase.

## Manual checks
- Start the app with `npx expo start` and open it in Expo Go on Android and
  iPhone (or use the available simulator/device).
- Open Menu, tap a dish, and verify the detail screen shows its image
  placeholder, name, price, and preparation time.
- Select Regular and Large and verify the selected state and price update.
- Tap Add to Pre-order and verify the cart opens with the selected portion.
- Add the same portion more than once and verify its quantity increases.
- Use plus/minus controls and verify item subtotals and the whole UZS total
  update; verify quantity zero removes the item.
- Enter an allergies or preferences note, leave the cart, return, and verify
  the note remains for the current app session.
- Use Add more dishes and verify it returns to Menu without losing cart data.
- Verify a visible fictional-data notice on Menu, dish, and cart screens.
- Verify the tab bar remains visible and usable throughout the flow.
- Verify readable text and 56 px minimum button height on Android and iPhone
  screen sizes.

## Merge criteria
- All automated and manual checks above pass.
- The feature spec has been approved before implementation.
- The UML class fields remain unchanged.
- Work is limited to Phase 3 dish portions and pre-order cart.
