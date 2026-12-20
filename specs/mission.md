# Mission

## Why
Silk Road Kitchen loses money on busy evenings when guests reserve tables and
do not arrive. Guests also wait too long for dishes that take a long time to
cook. The app should help guests commit to a reservation and let the kitchen
prepare selected dishes before guests arrive.

## What the app does
A mobile app where guests browse the menu, choose dishes for a pre-order, book
a table, and receive a booking confirmation. The app calculates a suggested
arrival time from the longest dish preparation time. Kitchen delivery is
simulated in the first version.

## Who it serves
- **Guests** — browse dishes and prices, choose a date and time, reserve a
  suitable table, and optionally pre-order food.
- **Kitchen staff** — prepare dishes from pre-orders sent by the app. The MVP
  simulates sending the pre-order; staff do not have an app screen.
- **Owner** — wants fewer no-shows and shorter waits on busy evenings.
- **Users** — guests with an account. Guests sign up with a phone number and
  password, then enter a fixed test SMS code. Login uses the phone number and
  password. Booking and pre-order confirmation require login.

## Scope of the first version (MVP)
- Browse the menu with photos and prices in UZS.
- See dish details and choose a portion size, with a note for allergies or
  preferences.
- Add dishes to a pre-order, set quantities, and see the total in UZS.
- Book a table by choosing from the restaurant map, a date, a time, and the
  number of people.
- Check whether a table is free for the chosen date and time; if none is free,
  suggest another time.
- Calculate the suggested arrival time using the longest preparation time in
  the pre-order.
- When the booking is less than two hours away, allow the pre-order and warn
  guests that they may need to wait for the meals to finish cooking.
- Simulate sending the pre-order to the kitchen.
- Sign up and log in with a phone number and password. Use a fixed test SMS
  code during signup; do not send real SMS messages.
- Show a booking confirmation screen with the confirmed booking details.
- Show a profile with active bookings and a Bookings tab with booking statuses.
- Persist bookings and pre-orders on the device.

## Not in the first version
- Booking fees or online payment.
- Real SMS codes.
- Screens for staff or the manager.
- Cancelling or changing a booking in the app.
- Languages other than English.
- Push notifications or reminders.
- A backend server or database.

## What success looks like
- No-shows (guests who book but do not come) drop by at least half.
- Guests with a pre-order wait no more than 10 minutes for their dishes after
  arriving, except when they accept the short-notice warning.
- At least 30% of bookings include a pre-order.
- A guest can book a table with a pre-order in under 3 minutes.
