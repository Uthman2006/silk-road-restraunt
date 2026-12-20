# Requirements — Account access

## Status
Draft for review before implementation. This is Phase 4 of `specs/roadmap.md`.

## Scope
- Sign up with a phone number and password.
- Verify signup using the visible fixed test code `123456`; do not send SMS.
- Log in with the saved phone number and password.
- Prompt for login after a guest presses Proceed from a selected booking, and
  show sign-in and account creation actions on Profile for signed-out guests.
- Save mock accounts on the device with AsyncStorage; use no backend.

## User-facing requirements
1. A guest can open signup and enter a phone number and password.
2. Signup opens a two-factor verification screen that clearly identifies
   `123456` as the fixed test code.
3. A wrong code leaves the account uncreated and shows a clear error. A
   correct code stores the mock account locally, signs the guest in, and
   returns them to the action they started.
4. A guest can log in with the phone number and password they registered.
5. Incorrect login details show a clear error without losing the entered
   phone number.
6. Guests can browse and select a free table while signed out. Pressing Proceed
   opens login; after successful login or signup, the guest returns to the
   booking choice. Opening Profile while signed out shows sign-in and
   account creation actions; account access returns the guest to Profile.
   Starting booking from Home or proceeding from the cart does not prompt for
   an account.
7. Mock accounts remain available after closing and reopening the app. No
   real SMS, server request, payment, or backend is used.
8. Authentication data stays separate from the UML domain classes; do not add
   fields to `Customer`, `Booking`, `PreOrder`, `OrderItem`, or `MenuItem`.
9. Text and controls use the existing React Native `StyleSheet` approach,
   body text of at least 18 pt, and buttons of at least 56 px.
10. The signup, verification, and login flow works on Android and iPhone.

## Decisions
- Use fixed verification code `123456` and display it as test guidance.
- Save mock account records with the AsyncStorage technology named in
  `specs/tech-stack.md`.
- Keep account storage local; do not send real SMS or connect to a backend.
- Preserve the originally requested action through login and signup.
- Keep account credentials outside the UML booking/menu model.
- Do not add a dependency outside the approved technology stack.

## Context and references
- Mission: `specs/mission.md`.
- Technology and data model: `specs/tech-stack.md`.
- Phase order: Phase 4 in `specs/roadmap.md`.
- User flow: `docs/wireframes/wireframe.png`.
- UML model: `docs/uml/class_diagram.png`.

## Out of scope
- Server authentication, real SMS, email accounts, social login, and payments.
- Booking availability and booking confirmation details (later phases).
- Profile and booking-history screens (Phase 7).
