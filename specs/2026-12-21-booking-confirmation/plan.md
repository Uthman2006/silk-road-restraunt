# Plan — Booking and pre-order confirmation

## Task group 1 — Continue from booking choices
1. Show a Proceed button after the guest selects a free, suitable table.
2. If signed out, open login from Proceed and return to the same booking
   choices after successful login or signup.
3. If signed in, proceed to a final review of the booking and optional
   pre-order.
4. Keep the selected table, date, time, guest count, cart items, and note
   available through the flow without adding fields to UML classes.

## Task group 2 — Confirm the booking and optional pre-order together
1. Review table, date, time, guest count, dishes, notes, and total before
   confirmation.
2. For a booking less than two hours away, show a short-notice cooking warning
   and let the guest continue.
3. Calculate kitchen timing from the longest dish preparation time using
   `PreOrder.kitchenStartTime()`.
4. On confirmation, create the confirmed booking and optional pre-order as one
   in-memory operation, and simulate sending the pre-order to the kitchen.
5. Do not charge the guest or ask for payment.

## Task group 3 — Show the booked confirmation
1. Show a success screen after confirmation with booking date, time, table,
   guest count, booking status, and any pre-order summary and total.
2. Show suggested arrival or kitchen timing based on the longest dish prep
   duration when a pre-order is present.
3. Clear the cart after successful booking. If the guest abandons the booking
   flow before confirmation, clear the whole pre-order, including its note.
4. Keep booking data in memory in this phase; device persistence is Phase 8.

## Task group 4 — Check the slice
1. Run `npx tsc --noEmit` and `git diff --check`.
2. Inspect booking Proceed, login return, final review, warning, and success
   screen on Android and iPhone or available simulator coverage.
3. Verify a booking without a pre-order and a booking with a pre-order.
4. Verify abandoning a booking clears the entire pre-order and successful
   confirmation clears it after attaching it to the booking result.
5. Confirm the UML and dependencies are unchanged.
