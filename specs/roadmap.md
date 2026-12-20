# Roadmap

Each phase is a small, reviewable slice that follows the guest flow in
`docs/wireframes/` and the booking/pre-order interactions in
`docs/uml/sequence_diagram.png`. Complete and validate one phase before starting
the next. Each feature phase needs its approved `plan.md`, `requirements.md`,
and `validation.md` before implementation.

## Phase 1 — App shell and Home
- [ ] Remove the example code from the Expo template using its reset script.
- [ ] Add Expo Router navigation with Home, Menu, Bookings, and Profile tabs.
- [ ] Build the Home screen from the wireframe: restaurant name and photo,
      opening hours, and Book a table and View menu buttons.
- [ ] Make each Home button open the matching flow entry point.

## Phase 2 — Menu browsing
- [ ] Add mock menu data that follows the `MenuItem` class in the class diagram.
- [ ] Show menu items grouped by category, with a presentation photo, name,
      and price in UZS.
- [ ] Make a menu item open its dish details screen.

## Phase 3 — Dish details and pre-order cart
- [ ] Show dish photo, name, price, and preparation time on the details screen.
- [ ] Let a guest choose a portion and add the dish to a pre-order as an
      `OrderItem`.
- [ ] Let guests add an allergies or preferences note to the pre-order.
- [ ] Show chosen dishes, quantities, and per-item subtotals in the pre-order.
- [ ] Add plus and minus quantity controls and an Add more dishes action.
- [ ] Calculate and show the total in whole UZS using `total()`.

## Phase 4 — Account access
- [ ] Add signup with phone number and password.
- [ ] Add the two-factor signup screen with a fixed test SMS code; do not send
      real SMS.
- [ ] Add login with phone number and password.
- [ ] Gate booking and pre-order confirmation on login, following the user flow.
- [ ] Return a guest to the action they were trying to complete after login.

## Phase 5 — Table availability and booking choices
- [ ] Add mock tables and example bookings using the `Table` and `Booking`
      classes without adding fields to the class diagram.
- [ ] Build the Book a table screen with the restaurant map, table seat counts,
      free/busy/selected states, date, time, and guest count.
- [ ] Implement `isFree(date, time)` for mock table availability.
- [ ] Implement `findFreeTable(date, time, guests)` to find a free table with
      enough seats.
- [ ] Let the guest select a table and review the booking details.
- [ ] If no table is free, explain that and suggest another available time.

## Phase 6 — Booking and pre-order together
- [ ] Connect the cart to the selected date, time, table, and guest count.
- [ ] If the booking is less than two hours away, allow the pre-order and show
      a warning that guests may wait for meals to finish cooking.
- [ ] Calculate the suggested arrival time using the longest dish preparation
      time in the pre-order, through `kitchenStartTime()`.
- [ ] On confirmation, create the booking and optional pre-order together as
      shown in the sequence diagram.
- [ ] Simulate sending the pre-order to the kitchen.
- [ ] Show successful booking details and the suggested arrival time. Do not
      charge a fee or request payment.

## Phase 7 — Profile and booking list
- [ ] Show a Profile screen with the guest's active bookings.
- [ ] Show a Bookings screen with each booking's date, time, table, guest count,
      status, and pre-order summary when present.
- [ ] Show booking status using `requested`, `confirmed`, or `cancelled`.
- [ ] Keep the Bookings and Profile tabs available from every screen.

## Phase 8 — Save bookings on the device
- [ ] Save bookings and their pre-orders with AsyncStorage.
- [ ] Restore saved bookings when the app starts again.
- [ ] Keep menu items, tables, and availability inputs as mock data.
