# Validation — Table availability and booking choices

## Automated checks
- `npx tsc --noEmit` passes.
- `git diff --check` passes.

## Functional checks
- Open Bookings while signed in and verify the fictional plan label, windows,
  WC, and all six capacity labels are visible.
- Verify the table map marks free, busy, and selected states with text or
  symbols as well as color.
- At 2026-12-25 19:00, verify T2 and T5 are unavailable and the other tables
  are free subject to guest capacity.
- At 2026-12-25 19:30, verify T1, T3, T4, and T6 are unavailable; T2 and T5
  remain available subject to guest capacity.
- Choose 20:00 and verify all six tables are free.
- Change the guest count and confirm tables without enough seats cannot be
  selected.
- Select a free suitable table and verify the review details update.
- Verify that changing date, time, or guest count clears an invalid selection.
- Verify the no-suitable-table message suggests the next free mock time.
- Verify this phase does not confirm or persist a booking or alter the cart.

## Device and design checks
- Inspect the booking screen and floor plan on Android and iPhone or available
  simulator coverage.
- Check readable labels, tap targets, layout, and table-state contrast.
- Confirm no dependency or UML change was introduced.
