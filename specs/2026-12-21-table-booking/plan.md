# Plan — Table availability and booking choices

## Task group 1 — Add mock tables and availability
1. Represent the six tables with the UML `Table` fields: table number and
   seats. Keep the UML unchanged.
2. Use a separate presentation layout for table positions, windows, and WC
   markers. These are fictional local placeholders, not a measured restaurant
   plan.
3. Implement `isFree(date, time)` using fictional example bookings.
4. Implement `findFreeTable(date, time, guests)` to find a free table with
   enough seats.

## Task group 2 — Draw a selectable restaurant plan
1. Show a simple top-down restaurant plan on the Bookings screen.
2. Label the top wall `WINDOWS` and show a clearly marked `WC` area in the
   lower-right corner.
3. Show T1 (4 seats), T2 (2), T3 (4), T4 (6), T5 (2), and T6 (4) in fixed
   placeholder positions.
4. Show free, busy, and selected table states with labels and accessible
   contrast. A busy table cannot be selected. Selecting a free table updates
   the review selection.
5. Mark the floor plan as a fictional prototype layout.

## Task group 3 — Choose and review a booking slot
1. Let the guest choose a date, a time, and 1–6 guests. Use native controls or
   simple existing components; do not add a date-picker dependency.
2. Offer 30-minute time slots from 11:00 through 22:30.
3. Refresh table states when date, time, or guest count changes. Disable tables
   that are busy or too small for the selected group.
4. Show the selected table and booking choices in a review area.
5. If no suitable table is free, explain the issue and suggest the next
   available mock slot.
6. Keep confirmation and committing a pre-order for Phase 6.

## Task group 4 — Check the slice
1. Run `npx tsc --noEmit` and `git diff --check`.
2. Inspect the floor plan, table states, date/time/guest controls, and
   no-availability suggestion on Android and iPhone or available simulator
   coverage.
3. Verify sample busy slots, table capacity filtering, and selection updates.
4. Confirm the UML and dependencies are unchanged.
