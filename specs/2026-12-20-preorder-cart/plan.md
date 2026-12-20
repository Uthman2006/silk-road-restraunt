# Plan — Dish portions and pre-order cart

## Task group 1 — Represent fictional portions without changing the UML
1. Keep the approved `MenuItem`, `OrderItem`, and `PreOrder` fields unchanged.
2. Add Regular and Large fictional `MenuItem` variants for each of the six
   prototype dishes. Each variant has its own name, category, price, and
   preparation time.
3. Keep display names and portion labels in presentation data separate from
   the UML model fields.

## Task group 2 — Add portions and Add to Pre-order
1. Show the dish placeholder, name, price, and preparation time on its detail
   screen.
2. Show Regular and Large portion choices with the selected portion's price.
3. Add an Add to Pre-order button. Add the chosen variant as an `OrderItem`;
   adding the same variant again increases its quantity.
4. Show a cart icon on Menu and dish screens. It opens the pre-order cart.
5. Keep the four navigation tabs visible while the guest moves between Menu,
   dish details, and the cart.

## Task group 3 — Build the pre-order cart
1. Show each chosen dish, selected portion, quantity, unit price, and subtotal.
2. Add plus and minus quantity controls. Remove an item when its quantity
   reaches zero.
3. Add an allergies or preferences note and keep it as `PreOrder.notes`.
4. Add an Add more dishes action that returns to Menu.
5. Calculate the cart total in whole UZS as the sum of item subtotals.
6. Show a useful empty-cart message and a View menu action when no items have
   been added.

## Task group 4 — Check the slice
1. Run `npx tsc --noEmit` and `git diff --check`.
2. Start the app and inspect Menu, dish details, and cart on Android and iPhone,
   or use available simulator/device coverage.
3. Verify portion selection, repeated additions, quantity changes, subtotals,
   notes, total, and Add more dishes.
4. Confirm no dependency was added or changed.
