# Validation — Account access

## Automated checks
- `npx tsc --noEmit` completes successfully.
- `git diff --check` reports no whitespace errors.
- No dependency was added outside the approved tech stack.

## Manual checks
- Start the app with `npx expo start` and open it in Expo Go on Android and
  iPhone (or use the available simulator/device).
- Signup with a new phone number and password; verify that the app opens the
  two-factor screen and displays the fixed code `123456`.
- Enter a wrong code and verify that no account is created and an error is
  shown.
- Enter `123456` and verify that the account is saved, the guest is signed in,
  and the original action resumes.
- Close and reopen the app. Verify the saved account can log in with its phone
  number and password.
- Try incorrect login details and verify that a helpful error appears.
- Start booking and pre-order confirmation while signed out; verify login is
  required and successful access returns to the intended action.
- Verify no SMS or backend request occurs.
- Verify body text is at least 18 pt and buttons are at least 56 px high.

## Merge criteria
- All automated and manual checks above pass.
- The feature spec has been approved before implementation.
- Work is limited to Phase 4 account access.
