# Plan — Account access

## Task group 1 — Add local mock account storage
1. Store mock accounts on the device with AsyncStorage. Do not add account or
   password fields to UML domain classes.
2. Keep the logged-in phone number available to the app while the account is
   signed in.
3. Do not connect to a server or send SMS messages.

## Task group 2 — Build signup and fixed-code verification
1. Add signup fields for phone number and password.
2. After signup, show a two-factor verification screen with the fixed test
   code `123456` visible as test guidance.
3. Create and store the account only after the correct code is entered.
4. Sign the guest in and return them to the action they started.

## Task group 3 — Build login and protected actions
1. Add login with phone number and password, checked against local mock
   accounts.
2. Allow guests to choose a table while signed out; gate the booking only
   after they press Proceed from a selected table.
3. Keep the intended destination while a guest moves through login or signup;
   return them to that action after successful access.
4. Show clear errors for empty fields, wrong credentials, duplicate phone
   numbers, and an incorrect verification code.

## Task group 4 — Check the slice
1. Run `npx tsc --noEmit` and `git diff --check`.
2. Start the app and inspect signup, verification, login, and gated actions on
   Android and iPhone, or use available simulator/device coverage.
3. Verify account data survives closing and reopening the app, and no SMS or
   network request is made.
4. Confirm no dependency was added outside the approved tech stack.
