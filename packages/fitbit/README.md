# @corsair-dev/fitbit

Read and log Fitbit and Pixel Watch health and fitness data (steps, sleep, heart rate, weight, exercise and 45 more data types) through the Google Health API v4 (17 operations).

## Install

```bash
pnpm add @corsair-dev/fitbit
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `dataPoints.create` | `fitbit.api.dataPoints.create` | `write` | Logs one data point for the user (a weight, body fat, hydration or nutrition entry, an exercise or sleep record); the body holds exactly one data field, the one named after `dataType` (`body-fat` takes `bodyFat`, `nutrition-log` takes `nutritionLog`). Returns a long-running Operation. |
| `dataPoints.dailyRollUp` | `fitbit.api.dataPoints.dailyRollUp` | `read` | Totals or averages a data type per civil day (`windowSizeDays`) across a civil `range` in the user's time zone; only calculates. |
| `dataPoints.deleteMany` | `fitbit.api.dataPoints.deleteMany` | `destructive` | Deletes up to 10,000 identifiable data points by their full `names` (`users/me/dataTypes/body-fat/dataPoints/1234567890`). Deleted health data can't be restored. |
| `dataPoints.exportTcx` | `fitbit.api.dataPoints.exportTcx` | `read` | Exports one exercise (`dataType: exercise`) as a TCX document in `tcxData`, with its GPS track when the exercise recorded one (needs the location scope too). `partialData: true` keeps track points that have no GPS fix. |
| `dataPoints.get` | `fitbit.api.dataPoints.get` | `read` | Gets one data point of an identifiable data type (one with records, such as an exercise, a sleep or a weight entry). |
| `dataPoints.list` | `fitbit.api.dataPoints.list` | `read` | Lists the user's raw data points of one data type, newest first, a page at a time. `filter` takes Google's filter syntax on the type's time field, for example `steps.interval.civil_start_time >= "2026-03-04T00:00:00"`, `body_fat.sample_time.physical_time >= "2026-03-01T00:00:00Z"` or `sleep.interval.civil_end_time >= "2026-03-03"` (https://developers.google.com/health/filters). `dataSourceFamily` limits the sources (`users/me/dataSourceFamilies/google-wearables` for trackers only). |
| `dataPoints.reconcile` | `fitbit.api.dataPoints.reconcile` | `read` | Lists one data stream merged from every source of the type (overlapping tracker and phone intervals counted once), the view Google recommends after a webhook notification. `filter` takes Google's filter syntax on the type's time field, for example `steps.interval.civil_start_time >= "2026-03-04T00:00:00"`, `body_fat.sample_time.physical_time >= "2026-03-01T00:00:00Z"` or `sleep.interval.civil_end_time >= "2026-03-03"` (https://developers.google.com/health/filters). |
| `dataPoints.rollUp` | `fitbit.api.dataPoints.rollUp` | `read` | Totals or averages a data type over fixed physical-time windows (`windowSize`, for example `3600s`) across `range`; only calculates. |
| `dataPoints.update` | `fitbit.api.dataPoints.update` | `destructive` | Replaces one identifiable data point the app can write, with exactly the data field named after `dataType`; the request fails when no data point has that id. The old values can't be restored, so the call needs approval. |
| `identity.get` | `fitbit.api.identity.get` | `read` | Gets the user's identity: `healthUserId` (the Google Health user id that webhook notifications name, so the plugin stores it when the account signs in) and `legacyUserId` (the Fitbit user id of the retired Fitbit Web API), to map identifiers between the two systems. |
| `irnProfile.get` | `fitbit.api.irnProfile.get` | `read` | Returns the user's irregular rhythm notifications (IRN) profile: whether they have onboarded and are enrolled, and when analyzable data last synced. |
| `pairedDevices.get` | `fitbit.api.pairedDevices.get` | `read` | Returns one paired device, including its `macAddress`. |
| `pairedDevices.list` | `fitbit.api.pairedDevices.list` | `read` | Returns the user's paired Fitbit trackers, scales and Pixel Watches with battery, last sync and features. The list leaves out each device's `macAddress`; pairedDevices.get returns it. |
| `profile.get` | `fitbit.api.profile.get` | `read` | Returns the user's profile: age, membership start date and walking and running stride lengths (configured and automatic). |
| `profile.update` | `fitbit.api.profile.update` | `write` | Updates the user's configured walking or running stride length. Name the fields in `updateMask` (`userConfiguredWalkingStrideLengthMm`); `age` can't be updated. |
| `settings.get` | `fitbit.api.settings.get` | `read` | Returns the user's account settings: time zone and UTC offset, locale and the units for distance, weight, height, water, swim, glucose and temperature. |
| `settings.update` | `fitbit.api.settings.update` | `destructive` | Updates the user's account settings (time zone, locale, units, stride length type). Name the fields in `updateMask`; setting an enum to its `*_UNSPECIFIED` value returns INVALID_ARGUMENT. Changing `timeZone` or `utcOffset` moves the civil day every later daily total and daily roll-up is counted in, so the call needs approval. |

## Auth

Auth: OAuth 2.0. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/fitbit

## License

Apache-2.0
