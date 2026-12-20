# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early and make the code easier to check. |
| Framework | React Native with Expo | One codebase for Android and iPhone. |
| Navigation | Expo Router (file-based, tabs) | Comes with the default Expo template and supports the four navigation tabs in the wireframe. |
| Data | Mock data in TypeScript files, no server | Menu items, tables, and example bookings follow the class diagram and can be replaced by a server later. |
| Saving bookings | AsyncStorage on the phone | Bookings and pre-orders survive closing the app, with no server needed. |
| Styling | React Native `StyleSheet` | Warm brand colours, body text at least 18 pt, and buttons at least 56 px high for accessibility. |

## Data model
Use the classes, attributes, relationships, and operations shown in
`docs/uml/class_diagram.png`. Do not add fields to those classes in the MVP.
In particular, image assets are presentation resources and are not `MenuItem`
class fields. Defer any additional fields until a later approved change to the
model.

- `Customer`: `name: String`, `phone: String`; `makeBooking(): Booking`.
- `Table`: `number: int`, `seats: int`; `isFree(date, time): bool`.
- `Booking`: `date: Date`, `time: Time`, `guests: int`, `status: BookingStatus`;
  `confirm()` and `cancel()`.
- `BookingStatus`: `requested`, `confirmed`, or `cancelled`.
- `PreOrder`: `notes: String`; `total(): int` and `kitchenStartTime(): Time`.
- `OrderItem`: `quantity: int`, with a reference to one `MenuItem`;
  `subtotal(): int`.
- `MenuItem`: `name: String`, `category: String`, `price: int (UZS)`, and
  `prepMinutes: int`; `getPrice(): int` and `getPrepMinutes(): int`.

The diagram relates one customer to many bookings, each booking to one table,
and each booking to zero or one pre-order. A pre-order contains one or more
order items, and each order item refers to one menu item. Booking status uses
the `BookingStatus` enumeration.

## Simulated behavior
- Signup shows a two-factor screen with a fixed test code. No SMS is sent.
- No booking fee is charged and no payment is taken.
- The app simulates sending a confirmed pre-order to the kitchen; there is no
  staff screen or kitchen service.
- Table availability uses mock bookings and the class diagram's
  `isFree(date, time)` operation.

## Running the app
- Run `npx expo start`, then scan the QR code with Expo Go or press `w` to open
  the app in a web browser.

## What we are not using
- No backend server or database in the first version.
- No real payments or SMS.
- No state-management library such as Redux; React state and AsyncStorage are
  enough.
- No extra UI libraries; only what comes with Expo.
