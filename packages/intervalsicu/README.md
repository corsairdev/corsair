# Intervals.icu for Corsair

Analyze activities, plan workouts and manage wellness records, gear and training calendars with Intervals.icu.

```sh
pnpm add corsair @corsair-dev/intervalsicu
```

Create an app in [Intervals.icu settings](https://forum.intervals.icu/t/intervals-icu-oauth-support/2759) and wait for approval. Register your exact callback URL. Use `intervalsicu({authType: 'oauth_2'})` and OAuth authorization code with PKCE. Exchange the code within two minutes. Keep the access token in the connected account. There is no refresh token, so sign in again if access is revoked. Never ask an athlete for a personal API key.

Request only the scopes you need. WRITE includes READ. Use ACTIVITY for completed activities, routes and analysis, WELLNESS for wellness records, CALENDAR for planned events, CHATS for messages and groups, LIBRARY for workout folders, and SETTINGS for athlete, sport, gear and weather settings. The full plugin requests WRITE on all six, separated by commas. The athlete can limit consent.

Use athlete ID `0` for the current user. Start with `activities.list` and use a returned activity ID for details. Pass local dates as YYYY-MM-DD. Move the date window to load earlier results and request fields explicitly for smaller responses. For CSV where offered, set the path suffix to `.csv`. Workouts use `.fit`, `.erg`, `.mrc` or `.zwo`. File uploads accept a URL or a Corsair file.

The [API terms](https://www.intervals.icu/api-terms/) require transparent, permission-based processing and respect for source restrictions. Strava activities can be empty stubs. API keys, friend invite tokens and folder share tokens are omitted. The application webhook uses a shared value in the payload without a signature, so it is excluded.

## Examples

**List rides and runs since June 1**

```ts
await corsair.intervalsicu.api.activities.list({"id": "0", "oldest": "2026-06-01", "fields": ["id", "name"]})
```

**Record resting heart rate and weight**

```ts
await corsair.intervalsicu.api.wellness.update({"id": "0", "date": "2026-06-01", "body": {"id": "2026-06-01", "restingHR": 51, "weight": 71.5}})
```

