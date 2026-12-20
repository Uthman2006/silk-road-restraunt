# Roadmap

Phases are small: each one is a slice of the app that can be built, checked
and merged on its own.

## Phase 1 — Home screen
- [ ] Remove the example code of the Expo template (`npm run reset-project`)
- [ ] Tab bar with Home, Menu and My Bookings
- [ ] Home screen as in `docs/wireframes/`: restaurant name, photo, opening
      hours, "Book a table" and "View menu" buttons

## Phase 2 — Menu
- [ ] Mock data for menu items, following the `MenuItem` class
- [ ] Menu screen grouped by category, with photo, name and price in UZS
- [ ] Dish details screen

## Phase 3 — Book a table
- [ ] Mock data for tables (number, seats, existing bookings), following the
      `Table` and `Booking` classes
- [ ] Book a table screen as in `docs/wireframes/`: restaurant map with free and
      busy tables, date, time and number of people
- [ ] `isFree(date, time)` check for each table, and `findFreeTable(date, time,
      guests)` that picks a table with enough seats
- [ ] If no table is free at that time, show a message and suggest another time
- [ ] Booking confirmed screen with a confirmation number, and the booking fee
      shown (no real payment)

## Phase 4 — Pre-order
- [ ] Dish details screen: choose a portion and add an allergies or preferences
      note, following the `OrderItem` class
- [ ] Pre-order screen: chosen dishes, quantities with + and − buttons, and the
      total in UZS from `total()`
- [ ] Calculate when the dishes will be ready with `kitchenStartTime()`, using the
      longest preparation time, and ask the guest to arrive at that time
- [ ] Connect the pre-order to a booking, as in the sequence diagram: booking and
      pre-order are created together and the pre-order is sent to the kitchen
      (simulated)

## Phase 5 — My Bookings
- [ ] My Bookings screen listing the guest's bookings with date, time, table,
      status and pre-order
- [ ] Booking status shown as requested, confirmed or cancelled
- [ ] Tab bar link to My Bookings works from every screen