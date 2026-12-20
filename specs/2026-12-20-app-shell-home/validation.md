# Validation — App shell and Home

## Automated checks
- `npx tsc --noEmit` completes successfully.
- `git diff --check` reports no whitespace errors.
- No dependency was added or changed for this phase.

## Manual checks
- Start the app with `npx expo start` and open it in Expo Go on Android and
  iPhone (or use the available simulator/device).
- Home opens first and shows Silk Road Kitchen, a restaurant image or neutral
  placeholder, daily hours of 11:00–23:00, and the owner-provided address
  directly below the hours.
- Home's Book a table button opens the Bookings tab entry point.
- Home's View menu button opens the Menu tab entry point.
- Home, Menu, Bookings, and Profile tabs are visible and each opens its own
  screen entry point.
- Body text is at least 18 pt and both Home buttons are at least 56 px high.
- The layout remains readable and usable on Android and iPhone screen sizes.
- The reset script's retained files are under `example/`; project config,
  lockfile, and non-demo assets remain in their original locations.

## Merge criteria
- All automated and manual checks above pass.
- The exact restaurant address has been supplied and is displayed; a temporary
  placeholder address does not satisfy this criterion.
- The feature spec has been approved before implementation, and the work is
  limited to Phase 1.
