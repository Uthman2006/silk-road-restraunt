# Requirements — Table availability and booking choices

## Status
Draft for review before implementation. This is Phase 5 of `specs/roadmap.md`.

## Scope
- Show a fictional restaurant floor plan with selectable tables.
- Let a signed-in guest choose a date, time, guest count, and suitable free
  table.
- Use local mock tables and example bookings to show availability.
- Keep booking confirmation and pre-order commit in Phase 6.

## User-facing requirements
1. A guest can open Bookings, signed in or not, and see a simple top-down
   restaurant plan, date input, time choices, guest count, and booking review.
   Selecting a free table only selects it. The account prompt appears after
   the guest presses Proceed.
2. The plan shows six numbered tables and their capacities: T1 (4), T2 (2),
   T3 (4), T4 (6), T5 (2), and T6 (4).
3. The plan labels windows along the top wall and shows a WC area at the
   lower-right. These locations and the plan geometry are neutral fictional
   placeholders, not claims about the real restaurant.
4. A visible label identifies the map as a fictional prototype layout.
5. Table states are understandable without relying on color alone. Free tables
   with sufficient seats can be selected; busy tables and tables with too few
   seats cannot be selected.
6. The guest can choose 1–6 people, a date, and a time in 30-minute increments
   between 11:00 and 22:30.
7. Changing the date, time, or guest count refreshes availability and clears a
   prior table selection when it is no longer valid.
8. The guest can select a free, suitable table and review the date, time,
   guest count, and table number.
9. Availability is determined by `Table.isFree(date, time)` over fictional
   mock bookings. `findFreeTable(date, time, guests)` only returns a free table
   with enough seats.
10. If no suitable table is free, the app explains why and suggests the next
    available time in the mock schedule.
11. Mock data uses Friday, 2026-12-25 as the sample date. At 19:00, T2 and T5
    are busy. At 19:30, T1, T3, T4, and T6 are busy. At 20:00 all tables are
    free. These are fictional examples, not live availability.
12. This phase does not confirm or save a booking. Phase 6 adds Proceed,
    account access after Proceed when signed out, confirmation, and the
    all-or-nothing pre-order flow.
13. The UML class fields remain unchanged: `Table` has `number` and `seats`;
    `Booking` has `date`, `time`, `guests`, and `status`. Floor-plan position
    and mock availability data stay in separate presentation/mock data.
14. Use existing Expo and React Native packages with `StyleSheet`. Body text
    is at least 18 pt and interactive buttons are at least 56 px high.
15. The booking choices and floor plan work on Android and iPhone.

## Fictional floor plan

```text
                    WINDOWS (placeholder)
┌────────────────────────────────────────────┐
│   [T1 · 4]        [T2 · 2]       [T3 · 4]  │
│                                            │
│   [T4 · 6]        [T5 · 2]       [T6 · 4]  │
│                                            │
│                                      ┌────┐│
│                                      │ WC ││
└──────────────────────────────────────┴────┘
```

The drawing is schematic. It does not establish real dimensions, entrances,
accessibility, or the actual positions of windows or facilities.

## Mock booking defaults
- Date: Friday, 2026-12-25.
- Time choices: every 30 minutes from 11:00 to 22:30, inclusive.
- Guest count: 1–6.
- Busy example slots: T2 and T5 at 19:00; T1, T3, T4, and T6 at 19:30.
- Example next available slot: 20:00, when all six mock tables are free.
- All dates, table states, capacities, and times are fictional prototype data.

## Decisions
- Use the six table capacities and mock availability defaults listed above.
- Use an in-app schematic plan made from existing React Native layout
  primitives and text; do not add an image or UI dependency.
- Keep table geometry and labels separate from UML model objects.
- Keep addresses out of the booking flow.
- Do not change `docs/uml/`.

## Context and references
- Mission: `specs/mission.md`.
- Technology and data model: `specs/tech-stack.md`.
- Phase order: Phase 5 in `specs/roadmap.md`.
- Booking screen flow: `docs/wireframes/wireframe.png`.
- Class and sequence diagrams: `docs/uml/class_diagram.png` and
  `docs/uml/sequence_diagram.png`.

## Out of scope
- Booking confirmation, kitchen handoff, suggested arrival time, and
  pre-order commit or cancellation (Phase 6).
- Persisting bookings (Phase 8).
- Real restaurant floor measurements or live availability.
- Payments, address collection, or real guest communications.
