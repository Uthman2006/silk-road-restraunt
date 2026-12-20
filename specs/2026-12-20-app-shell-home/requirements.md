# Requirements — App shell and Home

## Status
Draft for review before implementation. This feature is Phase 1 of
`specs/roadmap.md`.

## Scope
- Reset Expo starter examples while preserving them under `example/`.
- Provide four navigation tabs: Home, Menu, Bookings, and Profile.
- Build the Home screen to match `docs/wireframes/wireframe.png` and the Home
  screen shown in `docs/wireframes/wireframe(1).png`.
- Show the restaurant name, restaurant image, daily opening hours, address,
  and Book a table and View menu actions.
- Provide simple tab entry screens for later roadmap phases.

## User-facing requirements
1. A guest can reach Home, Menu, Bookings, or Profile from the tab bar.
2. Home shows “Silk Road Kitchen” and daily opening hours of 11:00–23:00.
3. Home shows a restaurant photo. Use an existing local restaurant image if
   available; otherwise use a neutral placeholder until an image is supplied.
   The current repository contains no restaurant photo.
4. Home shows the restaurant address directly below the opening hours. The
   exact address is not in the repository and must be supplied by the owner
   before implementation is approved; do not invent an address.
5. “Book a table” opens the Bookings tab entry point. “View menu” opens the
   Menu tab entry point.
6. Text and controls follow `specs/tech-stack.md`: React Native `StyleSheet`,
   body text at least 18 pt, and buttons at least 56 px high.
7. The app shell works on Android and iPhone using the existing Expo setup.

## Decisions
- Follow the wireframe layout and use four tabs: Home, Menu, Bookings, Profile.
- Include the existing reset script in the phase. Choose its “move files to
  `/example`” option so starter files and listed demo assets are retained.
- Preserve project configuration, lockfile, and assets; do not add a library.
- Use the existing local restaurant image if present, otherwise a replaceable
  placeholder. No suitable restaurant image is currently present.
- Display opening hours as 11:00–23:00 daily.
- Obtain the actual restaurant address from the owner before implementation;
  no address is stated in README or other current project files.
- Buttons route to the corresponding tab entry points. Their booking and menu
  flows are implemented in later phases.

## Context and references
- Mission: `specs/mission.md`.
- Technology and accessibility: `specs/tech-stack.md`.
- Phase order: Phase 1 in `specs/roadmap.md`.
- Visual design: `docs/wireframes/wireframe.png` and
  `docs/wireframes/wireframe(1).png`.
- Current reset behavior: `scripts/reset-project.js` moves `src/`, `scripts/`,
  and listed Expo demo images under `example/` when the user chooses `Y`.

## Out of scope
- Menu browsing and dish details.
- Table availability, booking, authentication, pre-orders, and persistence.
- Staff tools, payment, or backend services.
- Replacing the placeholder image before a restaurant image is supplied.
