# Requirements — Booking and pre-order confirmation

## Status
Approved and implemented. This is Phase 6 of `specs/roadmap.md`.

## Scope
- Add Proceed after a free table has been selected.
- Ask signed-out guests to log in from Proceed, then return them to their
  selected booking choices.
- Review and confirm the booking with the optional cart pre-order.
- Show a successful booking screen and simulate the kitchen handoff.
- Keep booking data in memory until Phase 8.

## User-facing requirements
1. A guest can select a free, suitable table without an account prompt.
2. A Proceed button appears after a table is selected and shows the selected
   date, time, guest count, and table in the booking review.
3. Pressing Proceed while signed out opens login. After successful login or
   signup, the guest returns to the same selected booking choices and can
   continue.
4. Pressing Proceed while signed in opens a final review of booking details
   and the optional pre-order. If no dishes are in the cart, the review is for
   the booking alone.
5. The final review shows the table, date, time, guest count, each pre-ordered
   dish and portion, the note, and whole UZS total when a pre-order is present.
6. If the booking is less than two hours away, the guest sees a clear warning
   that pre-ordered meals may still be cooking at arrival and can choose to
   continue or go back.
7. Pre-order timing uses the longest `MenuItem.prepMinutes` through
   `PreOrder.kitchenStartTime()`. The confirmation shows the booked arrival
   time and the calculated kitchen start time when a pre-order exists.
8. Confirming creates a `Booking` with `confirmed` status and its optional
   `PreOrder` together. The app simulates sending the pre-order to the kitchen.
9. A successful confirmation opens a booked success screen with date, time,
   table number, guest count, booking status, and pre-order summary/total when
   present. It does not request payment.
10. If the guest abandons the booking before confirmation by backing out or
    navigating to another tab, the whole pre-order, including its note, is
    cleared. After successful confirmation, the cart is cleared because the
    pre-order now belongs to the confirmed booking.
11. The booking and pre-order remain in app memory only in this phase; Phase 8
    adds device persistence.
12. Keep UML class fields and relationships unchanged. Use existing packages
    and React Native `StyleSheet`; body text is at least 18 pt and interactive
    buttons are at least 56 px high.
13. The confirmation flow works on Android and iPhone.

## Decisions
- Prompt for an account only when the guest presses Proceed with a selected
  table, or opens Profile while signed out.
- Keep a selected booking choice through login/signup.
- Treat leaving the booking flow before confirming as abandonment; clear the
  entire in-memory pre-order.
- Confirm the booking and optional pre-order together, following the UML
  sequence diagram.
- Use only fictional local data; do not change UML or add dependencies.
- No address collection or payment.

## Context and references
- Mission: `specs/mission.md`.
- Technology and data model: `specs/tech-stack.md`.
- Phase order: Phase 6 in `specs/roadmap.md`.
- Booking and pre-order wireframe: `docs/wireframes/wireframe.png`.
- Class and sequence diagrams: `docs/uml/class_diagram.png` and
  `docs/uml/sequence_diagram.png`.

## Out of scope
- Device persistence for bookings and pre-orders (Phase 8).
- Real kitchen service, payments, notifications, or server requests.
- Booking cancellation after confirmation.
