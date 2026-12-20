# Requirements — Menu browsing

## Status
Draft for review before implementation. This is Phase 2 of `specs/roadmap.md`.

## Scope
- Add six fictional sample menu items using the `MenuItem` model.
- Browse items grouped by category with a neutral local image placeholder,
  name, and price in UZS.
- Open a dish screen from a menu item.
- State clearly in the app that sample menu values are fictional and non-final.

## User-facing requirements
1. A guest can open the Menu tab from the app tab bar.
2. Menu items are grouped under their category.
3. Each menu item shows a neutral local image placeholder, name, and whole
   price in UZS.
4. The Menu screen clearly says that the dishes and their values are fictional
   prototype samples and are not the restaurant's final menu.
5. Tapping a menu item opens a dish screen with the same item's placeholder
   image, name, category, and price.
6. Body text is at least 18 pt and styling uses React Native `StyleSheet`.
7. The menu works on Android and iPhone using the existing Expo setup.

## Fictional prototype data

All rows below are invented for prototype use, not owner-approved menu or
pricing. Prices are whole Uzbekistani soʻm (UZS); preparation times are minutes.

| Name | Category | Price (UZS) | Prep minutes |
|---|---|---:|---:|
| Plov | Main dishes | 55,000 | 60 |
| Manti | Main dishes | 42,000 | 45 |
| Shashlik | Main dishes | 58,000 | 35 |
| Lagman | Main dishes | 48,000 | 40 |
| Achichuk salad | Salads | 18,000 | 10 |
| Samsa | Pastries | 15,000 | 25 |

The data must follow the `MenuItem` fields in `specs/tech-stack.md`. Do not add
image, identifier, or other presentation fields to that class. Image
placeholders are presentation resources kept separate from menu data.

## Decisions
- Use six fictional sample dishes with the names, categories, prices, and
  preparation times in this spec.
- Make the fictional/non-final status visible on the Menu screen.
- Use neutral local placeholders for dish imagery until real photos are
  supplied.
- Keep the dish screen limited to the item information available in this
  phase. Portion selection, prep-time display, and pre-order interactions
  belong to Phase 3.
- Add no dependency.

## Context and references
- Mission: `specs/mission.md`.
- Technology and data model: `specs/tech-stack.md`.
- Phase order: Phase 2 in `specs/roadmap.md`.
- Visual design: `docs/wireframes/wireframe.png` and
  `docs/wireframes/wireframe(1).png`.
- Class diagram: `docs/uml/class_diagram.png`.

## Out of scope
- Portion selection, allergies/preferences, cart, or order totals.
- Authentication, table availability, bookings, and pre-order confirmation.
- Real menu data or real dish photography.
- Backend services, online payments, and new libraries.
