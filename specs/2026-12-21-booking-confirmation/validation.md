# Validation — Booking and pre-order confirmation

## Automated checks
- `npx tsc --noEmit` passes.
- `git diff --check` passes.

## Functional checks
- Select a table while signed out and verify no login appears before Proceed.
- Press Proceed signed out; verify login opens and successful login/signup
  returns to the selected booking choices.
- Press Proceed while signed in and verify the final review matches the
  selected table/date/time/guest count and current cart.
- Confirm a booking with an empty cart and verify the success screen.
- Confirm a booking with a pre-order and verify dishes, note, total, kitchen
  timing, and success details.
- Verify a booking less than two hours away shows the short-notice warning and
  offers a way back and a way to continue.
- Leave the booking before confirmation and verify the full pre-order and note
  are cleared.
- Confirm the app does not request payment, change UML, or add dependencies.

## Device and design checks
- Inspect Proceed, final review, warning, and success screens on Android and
  iPhone or available simulator coverage.
- Check readable text, button size, route return, and navigation behavior.
