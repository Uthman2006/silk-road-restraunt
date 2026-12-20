# Plan — App shell and Home

## Task group 1 — Reset and preserve the starter project
1. Review the reset script's file moves before running it.
2. Run `npm run reset-project` and choose `Y` so the current `src/`, `scripts/`,
   and listed Expo demo images move under `example/` rather than being deleted.
3. Confirm `package.json`, lockfile, `app.json`, TypeScript configuration, and
   non-demo assets remain in place.

## Task group 2 — Add the four-tab app shell
1. Configure Expo Router tabs for Home, Menu, Bookings, and Profile.
2. Use the installed Expo Router and React Native components; add no libraries.
3. Make every tab open its own screen entry point, with simple placeholder
   content for flows scheduled in later phases.

## Task group 3 — Build the Home screen
1. Follow the Home wireframe's simple layout and the tech stack's warm styling,
   minimum 18 pt body text, and minimum 56 px button height.
2. Show the Silk Road Kitchen name, a restaurant image, daily hours of
   11:00–23:00, and the restaurant address directly below the hours.
3. Use an existing restaurant image if one is found; otherwise use a neutral
   placeholder that can be replaced with a supplied local image. No restaurant
   image is currently present in the repository.
4. Use the exact restaurant address supplied by the owner. The repository does
   not contain the address, so do not invent it or treat a placeholder as the
   final value.
5. Add Book a table and View menu buttons that open the corresponding tab
   entry points.

## Task group 4 — Check the slice
1. Run `npx tsc --noEmit`.
2. Start the app and inspect Home and each tab entry point.
3. Check layout and button use on Android and iPhone, including readable text
   and the 56 px minimum button height.
