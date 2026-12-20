# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early, and the agent writes better code with them |
| Framework | React Native with **Expo** | One codebase for Android and iPhone (Aziza's requirement) |
| Navigation | Expo Router (file-based, tabs) | Comes with the default Expo template |
| Data | Mock data in TypeScript files, no server yet | Menu items, tables and a few example bookings live in `data/` and follow the class diagram, so a real server can replace them later |
| Saving bookings | AsyncStorage on the phone | Bookings and pre-orders survive closing the app, with no server needed |
| Styling | React Native `StyleSheet` | Warm brand colours, body text at least 18 pt and buttons at least 56 px high, so older guests can use it easily |

## Data model
The data model follows the class diagram in `docs/uml/`.
- `Customer`: id, name, phone
- `Table`: number, seats
- `Booking`: id, date, time, guests, status (`requested`, `confirmed` or
  `cancelled`), table, customer, optional pre-order
- `PreOrder`: notes, list of order items
- `OrderItem`: quantity, menu item
- `MenuItem`: name, category, price in UZS (whole number), preparation time in
  minutes

## Running the app
- `npx expo start`, then scan the QR code with the Expo Go app,
  or press `w` to open the app in a web browser.

## What we are not using
- No backend server or database in the first version
- No real payments and no real SMS (both are simulated)
- No state-management library such as Redux; React state and AsyncStorage are
  enough
- No extra UI libraries; only what comes with Expo
