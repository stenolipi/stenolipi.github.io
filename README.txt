# StenoLipi Profile Add-on

This add-on is prepared for the public repository `stenolipi/stenolipi.github.io`.

## Files
- `profile.js` — profile menu, overview, edit profile, account settings, password reset and logout.
- `profile.css` — responsive styling.

## Important integration step
GitHub Pages is a static host. The add-on uses the Firebase Authentication and Firestore services already present in the current StenoLipi project. It does not create a new login system.

1. Upload `profile.js` and `profile.css` to the **root** of the repository, beside `index.html` and `auth.js`.
2. Open `index.html` in GitHub and choose Edit.
3. Find the existing script include for `auth.js` near the bottom of the file.
4. Immediately AFTER the `auth.js` script include, add:

```html
<script src="profile.js"></script>
```

5. Save/commit the change. `profile.js` automatically loads `profile.css`.
6. Refresh the website after GitHub Pages finishes deploying.

## What it does
- Adds a floating “My Account” button when a Firebase user is signed in.
- Shows account overview, email, account creation date, approval status and Firebase UID.
- Lets the user edit display name and profile photo URL.
- Sends Firebase password-reset email.
- Provides theme preference for the profile panel.
- Confirms before signing out through Firebase Authentication.
- Uses Firestore `users/{uid}` and merges only profile fields.

## Notes and limitations
- The add-on intentionally does not invent typing scores, dictation statistics, ranks or streaks. The current repository's test-history schema must be connected before those can be displayed as real statistics.
- The current login approval/device logic in `auth.js` is left unchanged.
- The existing Firebase project must have Authentication and Firestore configured and the site's Firebase compat SDK scripts loaded before `profile.js`.
- Firebase Firestore security rules must restrict each user to their own `users/{uid}` document. Do not make the whole database publicly readable or writable.
- The email address is not directly editable here; changing it safely requires a verified Firebase email-change flow.
- Account deletion is not included because it requires a deliberate re-authentication and a matching data-retention policy.
