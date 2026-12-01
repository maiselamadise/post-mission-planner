# Post-Mission Planner

A single-page planner for the next chapter after a mission, covering spiritual and career goals in one place. It runs entirely in the browser with no build step and no server.

## Getting started

1. Open the folder in VS Code.
2. Open `index.html` in a browser, or right-click it and choose **Open with Live Server**.
3. Create an account and start adding goals.

## Features

- **Journey dashboard:** overall progress, Spiritual and Career tracks, a verse of the day, and reminders.
- **Spiritual:** spiritual goals, bishop meetings, calling, and Dating & FSY learning reports.
- **Career:** career goals, self-reliance plans, workouts, and BYU-Pathway deadlines.
- **Time zones:** a clock for your own zone plus any others you add.
- **Accounts:** register, log in, and edit name, email or password.

## Project structure

```
index.html        page shell and dialogs
css/styles.css    all styles
js/config.js      statuses, resource definitions, verses, deadlines
js/storage.js     localStorage, shared state, helpers
js/progress.js    progress scoring
js/auth.js        login, register, account settings, saved password
js/dashboard.js   Journey view
js/lists.js       list views, panels, add/edit form
js/timezones.js   time zone dialog
js/app.js         app shell, event wiring, startup
```

Scripts are plain `<script>` tags, not ES modules, so the app also works from a double-click (`file://`). They load in the order listed in `index.html`; keep that order if you add files.

## Data and passwords

- All data is stored in your browser's `localStorage` under the key `pmp-v1`. Nothing is sent to a server.
- Each browser, and each way of opening the app (`file://` versus Live Server), has its own separate data.
- The app stores only a salted hash of your password, never the password itself.
- **Remember me on this device** saves your email for prefill and asks the browser's password manager (via the `PasswordCredential` API) to save the password. Chrome and Edge support this; other browsers use their normal save prompt.

## Editing tips

- Add or rename sections in `RES` and `TRACKS` in `js/config.js`.
- Update BYU-Pathway deadlines in the `PW` list in `js/config.js`.
- Add or change verses in `VERSES` in `js/config.js`.
