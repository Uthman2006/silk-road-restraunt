# Requirements — Dish portions and pre-order cart

## Status
Draft for review before implementation. This is Phase 3 of `specs/roadmap.md`.

## Scope
- Show dish details and Regular/Large portion choices for fictional prototype
  menu items.
- Add the chosen portion to an in-memory pre-order.
- Provide a cart screen with notes, quantities, subtotals, and a whole UZS
  total.
- Keep the UML model unchanged by representing each portion as a separate
  `MenuItem` variant.

## User-facing requirements
1. A guest can open a dish from Menu and see its placeholder image, name,
   price, and preparation time.
2. A guest can choose Regular or Large. The screen shows the selected
   variant's price and clearly indicates which portion is selected.
3. Tapping Add to Pre-order adds the selected variant as an `OrderItem` with
   quantity one. Adding the same variant again increases its quantity.
4. A cart icon on Menu and dish screens opens the pre-order cart. The four
   navigation tabs remain visible throughout these screens.
5. The cart shows each chosen dish, portion, quantity, unit price, and item
   subtotal. Plus and minus controls adjust quantities; quantity zero removes
   that item.
6. The cart has an allergies or preferences note input saved as
   `PreOrder.notes` for the current in-memory pre-order.
7. Add more dishes returns the guest to Menu.
8. The cart total equals the sum of item subtotals, using whole UZS values.
9. With an empty cart, the screen explains that no dishes have been added and
   offers a View menu action.
10. A visible notice identifies menu items, portions, prices, and preparation
    times as fictional prototype values, not the restaurant's final menu.
11. Body text is at least 18 pt, buttons are at least 56 px high, and styling
    uses React Native `StyleSheet` with the existing Expo packages.
12. The flow works on Android and iPhone.

## Fictional portion variants

The Regular prices and preparation times reuse the Phase 2 fictional samples.
Large variants are also fictional and for prototype use only. All prices are
whole UZS. Portion is represented through separate `MenuItem` objects, not a
new UML field. A presentation mapping provides the base dish name and portion
label for display; the selected variant remains the `MenuItem` referenced by
the `OrderItem`.

| Base dish | Portion | MenuItem name | Category | Price (UZS) | Prep minutes |
|---|---|---|---|---:|---:|
| Plov | Regular | Plov — Regular | Main dishes | 55,000 | 60 |
| Plov | Large | Plov — Large | Main dishes | 80,000 | 60 |
| Manti | Regular | Manti — Regular | Main dishes | 42,000 | 45 |
| Manti | Large | Manti — Large | Main dishes | 62,000 | 45 |
| Shashlik | Regular | Shashlik — Regular | Main dishes | 58,000 | 35 |
| Shashlik | Large | Shashlik — Large | Main dishes | 85,000 | 35 |
| Lagman | Regular | Lagman — Regular | Main dishes | 48,000 | 40 |
| Lagman | Large | Lagman — Large | Main dishes | 70,000 | 40 |
| Achichuk salad | Regular | Achichuk salad — Regular | Salads | 18,000 | 10 |
| Achichuk salad | Large | Achichuk salad — Large | Salads | 26,000 | 10 |
| Samsa | Regular | Samsa — Regular | Pastries | 15,000 | 25 |
| Samsa | Large | Samsa — Large | Pastries | 22,000 | 25 |

## Decisions
- Use Regular and Large as the portion options shown in the wireframe.
- Keep the class diagram unchanged. Portion variants are separate `MenuItem`
  records; do not add fields to `MenuItem`, `OrderItem`, or `PreOrder`.
- Use the Phase 2 neutral local photo placeholders and keep presentation data
  separate from `MenuItem`.
- Keep cart state in React memory for this phase. Persisting pre-orders is
  deferred to Phase 8.
- Keep booking, authentication, kitchen delivery, and payment out of scope.
- Do not add a dependency.

## Context and references
- Mission: `specs/mission.md`.
- Technology and data model: `specs/tech-stack.md`.
- Phase order: Phase 3 in `specs/roadmap.md`.
- Visual design: `docs/wireframes/wireframe.png` and
  `docs/wireframes/wireframe(1).png`.
- Class diagram: `docs/uml/class_diagram.png`.

## Out of scope
- Signup, login, and authentication gating.
- Table availability, booking, confirmation, and suggested arrival time.
- Persisting the pre-order between app launches.
- Real menu data, real dish photos, or payment.
