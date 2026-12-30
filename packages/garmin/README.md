# @corsair-dev/garmin

Read Garmin Connect activities, sleep, heart rate, HRV, stress, Body Battery, steps, weight and nutrition, with a Personal API key (28 operations) or by signing in with Garmin (data Garmin sends to Corsair Hub after each sync).

## Install

```bash
pnpm add @corsair-dev/garmin
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activities.download` | `garmin.api.activities.download` | `read` | Download an activity file in its original format. Returns the activity's original file (a zip holding the FIT file) as `contentBase64` with its `contentType`. A file too large to return inline comes back with `fileId` when the host stored it, or with `contentOmitted` when it could not; an answer that isn't a zip (an error page) is refused. |
| `activities.get` | `garmin.api.activities.get` | `read` | Retrieves one recorded activity in full (an `activityId` from activities.search): summary metrics, metadata, measurements and split summaries. Activity images with an expiring link (`expirationTimestamp` set) come back without their URLs; the timestamp stays. Sensor serial numbers are left out. |
| `activities.listWorkouts` | `garmin.api.activities.listWorkouts` | `read` | Retrieves workouts performed during an activity. |
| `activities.search` | `garmin.api.activities.search` | `read` | Lists the user's recorded activities and workouts (runs, trail runs, rides, hikes, swims, strength sessions), newest first. Filter by `startDate`/`endDate`, `activityType` (a parent type such as `running`), `activitySubType` (such as `trail_running`) or `search` text. Each summary carries distance, duration, pace, heart rate with time in each heart-rate zone (`hrTimeInZone_1` to `hrTimeInZone_5`), cadence, aerobic and anaerobic training effect, training load, VO2 max and `splitSummaries` (including run/walk detection splits `RWD_RUN`, `RWD_WALK`, `RWD_STAND`). Pages with `start` (offset) and `limit` (99 by default). Other people's names and photos (likes, comments) are left out of each activity. |
| `activityTypes.list` | `garmin.api.activityTypes.list` | `read` | Returns every activity type Garmin Connect supports, in a simplified form, sorted alphabetically by parent key, then by activity type key. |
| `bodyBattery.listDaily` | `garmin.api.bodyBattery.listDaily` | `read` | Returns daily Body Battery reports for a date range, up to a maximum of 31 days. |
| `dailySummaries.get` | `garmin.api.dailySummaries.get` | `read` | Get user summary data for a specific date. User summary data includes steps, calories, stress, Body Battery, and other wellness metrics for the given date. |
| `dailySummaries.list` | `garmin.api.dailySummaries.list` | `read` | Get user daily summaries for a date range, up to a maximum of 1 year. |
| `fitnessAge.get` | `garmin.api.fitnessAge.get` | `read` | Returns the lastest Fitness Age information as of the target calendar date. |
| `heartRate.getDaily` | `garmin.api.heartRate.getDaily` | `read` | Returns daily heart rate data for a given date. |
| `heartRateZones.get` | `garmin.api.heartRateZones.get` | `read` | Retrieve the user's heart rate zone configuration. |
| `hrv.get` | `garmin.api.hrv.get` | `read` | Get HRV data for a specific date. Answers `{ noData: true, reason }` when Garmin has no HRV data for the date (HTTP 204). |
| `hrv.listDaily` | `garmin.api.hrv.listDaily` | `read` | Get HRV daily summaries for a date range. Answers `{ noData: true, reason }` when Garmin has no HRV data for the range (HTTP 204). |
| `hydration.listDaily` | `garmin.api.hydration.listDaily` | `read` | Get daily hydration data for a date range, up to a maximum of 31 days. |
| `menstrualCycle.getDay` | `garmin.api.menstrualCycle.getDay` | `read` | Returns detailed menstrual cycle information for a single calendar day, combining the user's logged daily data (symptoms, flow, mood, etc.), the cycle summary for that day, and (for pregnancy tracking) weekly weight goal ranges. Women's health data the user logged in Garmin Connect. |
| `menstrualCycle.getSummary` | `garmin.api.menstrualCycle.getSummary` | `read` | Returns a summary of the user's menstrual cycle. Women's health data the user logged in Garmin Connect. |
| `nutrition.getDailyLog` | `garmin.api.nutrition.getDailyLog` | `read` | Retrieves the user's daily nutrition summary for a specific calendar date. This includes the user's nutrition goals, nutrients consumed, and discrete events for the day. The response can optionally include meal-by-meal breakdowns of calories and other nutrients consumed by the user on the given date. |
| `sleep.getDaily` | `garmin.api.sleep.getDaily` | `read` | Retrieves daily sleep data for a calendar date. |
| `sleep.listDailySummaries` | `garmin.api.sleep.listDailySummaries` | `read` | Retrieves daily sleep summaries data for a date range, up to a maximum of 31 days. |
| `spo2.getDaily` | `garmin.api.spo2.getDaily` | `read` | Returns daily SpO2 readings data for a given calendar date. |
| `steps.listDaily` | `garmin.api.steps.listDaily` | `read` | Get daily steps data for a date range, up to a maximum of 28 days. |
| `stress.listDaily` | `garmin.api.stress.listDaily` | `read` | Get daily stress data for a date range, up to a maximum of 28 days. |
| `summaries.list` | `garmin.api.summaries.list` | `read` | Reads Garmin data for an account that signed in with Garmin, newest first. Garmin sends each summary to Corsair after the user's watch or phone app syncs, so the data covers only the time since the user connected Garmin to Corsair; older history can't be fetched, and a new day's data appears only after the next sync. Pick `type` by the question: `sleeps` for sleep duration, stages and sleep score; `dailies` for steps, calories, resting heart rate, intensity minutes, stress averages and Body Battery; `epochs` for 15-minute activity slices through the day; `stressDetails` for stress and Body Battery through the day; `hrv` for overnight heart rate variability; `pulseox` for blood oxygen (SpO2); `allDayRespiration` for breathing rate; `bodyComps` for weight, BMI and body fat; `userMetrics` for VO2 max and fitness age; `healthSnapshot` for Health Snapshot sessions; `bloodPressures`, `skinTemp`, `nutrition`, `hydration` and `breathingVariations` for those readings; `activities` for workouts such as runs, rides, swims and strength sessions (distance, duration, heart rate, pace); `activityDetails` for each workout's per-sample data (heart rate, GPS, pace over time); `manuallyUpdatedActivities` for workouts the user entered or edited by hand; `moveIQActivities` for activities the device detected on its own; `mct` for menstrual cycle tracking (cycle day, phase, predicted cycle and period length). `startDate` and `endDate` take YYYY-MM-DD or an ISO time. Up to `limit` records a page (50 by default, 200 at most; a page of large records can hold fewer); while `nextCursor` isn't null, pass it back as `cursor`, with the same `type` and dates, for the next page. Each record is Garmin's summary with its `summaryType`. An empty answer carries a `note` on when data arrives. Credit Garmin as the source when you use this data. Personal API key accounts use the other Garmin operations instead. |
| `summaries.status` | `garmin.api.summaries.status` | `read` | Shows what Garmin has sent Corsair for an account that signed in with Garmin: the Garmin user id, the data the user agreed to share (`permissions`), when Garmin last sent data (`lastPushAt`) and, per summary type, how many records there are and the oldest and newest. Use it to explain missing data: Garmin's data starts when the user connects and arrives after each device sync, and a `note` says so when nothing has arrived or some data isn't shared. Credit Garmin as the source. Personal API key accounts use the other Garmin operations instead. |
| `userSettings.get` | `garmin.api.userSettings.get` | `read` | Retrieve the user profile settings. |
| `vo2Max.listDaily` | `garmin.api.vo2Max.listDaily` | `read` | Get daily VO2 Max data for the given time range. |
| `weight.listEntries` | `garmin.api.weight.listEntries` | `read` | Retrieve all weight entries for a specified date range up to a maximum of 364 days. |
| `weight.listSummaries` | `garmin.api.weight.listSummaries` | `read` | Retrieve weight summaries for a date range, including daily latest weights, the range average, and adjacent weights. |
| `weightGoals.list` | `garmin.api.weightGoals.list` | `read` | Returns the authenticated user's effective weight goals and weight goal ranges for the requested date interval. |
| `wellnessActivities.list` | `garmin.api.wellnessActivities.list` | `read` | Returns wellness activity summaries (all-day wellness tracking) for the given date range. The fromDate and untilDate are inclusive. Recorded runs, rides, hikes and other workouts are not here; use activities.search for those. |

## Auth

Auth: API key, OAuth 2.0, Managed OAuth (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/garmin

## License

Apache-2.0
