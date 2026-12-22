// One entry per operation in garmin-manifest.json (Garmin's OpenAPI spec). Risk levels
// follow .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { garminSchemaEntry } from './openapi-schema';
import { createGarminOperation as op } from './operations';
import {
	garminSummariesEndpoints,
	garminSummariesMeta,
	garminSummariesSchemas,
} from './summaries';

export const garminEndpointsNested = {
	activities: {
		download: op('activities.download'),
		get: op('activities.get'),
		listWorkouts: op('activities.listWorkouts'),
		search: op('activities.search'),
	},
	activityTypes: {
		list: op('activityTypes.list'),
	},
	bodyBattery: {
		listDaily: op('bodyBattery.listDaily'),
	},
	dailySummaries: {
		get: op('dailySummaries.get'),
		list: op('dailySummaries.list'),
	},
	fitnessAge: {
		get: op('fitnessAge.get'),
	},
	heartRate: {
		getDaily: op('heartRate.getDaily'),
	},
	heartRateZones: {
		get: op('heartRateZones.get'),
	},
	hrv: {
		get: op('hrv.get'),
		listDaily: op('hrv.listDaily'),
	},
	hydration: {
		listDaily: op('hydration.listDaily'),
	},
	menstrualCycle: {
		getDay: op('menstrualCycle.getDay'),
		getSummary: op('menstrualCycle.getSummary'),
	},
	nutrition: {
		getDailyLog: op('nutrition.getDailyLog'),
	},
	sleep: {
		getDaily: op('sleep.getDaily'),
		listDailySummaries: op('sleep.listDailySummaries'),
	},
	spo2: {
		getDaily: op('spo2.getDaily'),
	},
	steps: {
		listDaily: op('steps.listDaily'),
	},
	stress: {
		listDaily: op('stress.listDaily'),
	},
	// Garmin sign-in accounts: data Garmin pushed to Corsair Hub (summaries.ts).
	summaries: garminSummariesEndpoints,
	userSettings: {
		get: op('userSettings.get'),
	},
	vo2Max: {
		listDaily: op('vo2Max.listDaily'),
	},
	weight: {
		listEntries: op('weight.listEntries'),
		listSummaries: op('weight.listSummaries'),
	},
	weightGoals: {
		list: op('weightGoals.list'),
	},
	wellnessActivities: {
		list: op('wellnessActivities.list'),
	},
} as const;

export const garminEndpointSchemas = {
	'activities.download': garminSchemaEntry('activities.download'),
	'activities.get': garminSchemaEntry('activities.get'),
	'activities.listWorkouts': garminSchemaEntry('activities.listWorkouts'),
	'activities.search': garminSchemaEntry('activities.search'),
	'activityTypes.list': garminSchemaEntry('activityTypes.list'),
	'bodyBattery.listDaily': garminSchemaEntry('bodyBattery.listDaily'),
	'dailySummaries.get': garminSchemaEntry('dailySummaries.get'),
	'dailySummaries.list': garminSchemaEntry('dailySummaries.list'),
	'fitnessAge.get': garminSchemaEntry('fitnessAge.get'),
	'heartRate.getDaily': garminSchemaEntry('heartRate.getDaily'),
	'heartRateZones.get': garminSchemaEntry('heartRateZones.get'),
	'hrv.get': garminSchemaEntry('hrv.get'),
	'hrv.listDaily': garminSchemaEntry('hrv.listDaily'),
	'hydration.listDaily': garminSchemaEntry('hydration.listDaily'),
	'menstrualCycle.getDay': garminSchemaEntry('menstrualCycle.getDay'),
	'menstrualCycle.getSummary': garminSchemaEntry('menstrualCycle.getSummary'),
	'nutrition.getDailyLog': garminSchemaEntry('nutrition.getDailyLog'),
	'sleep.getDaily': garminSchemaEntry('sleep.getDaily'),
	'sleep.listDailySummaries': garminSchemaEntry('sleep.listDailySummaries'),
	'spo2.getDaily': garminSchemaEntry('spo2.getDaily'),
	'steps.listDaily': garminSchemaEntry('steps.listDaily'),
	'stress.listDaily': garminSchemaEntry('stress.listDaily'),
	...garminSummariesSchemas,
	'userSettings.get': garminSchemaEntry('userSettings.get'),
	'vo2Max.listDaily': garminSchemaEntry('vo2Max.listDaily'),
	'weight.listEntries': garminSchemaEntry('weight.listEntries'),
	'weight.listSummaries': garminSchemaEntry('weight.listSummaries'),
	'weightGoals.list': garminSchemaEntry('weightGoals.list'),
	'wellnessActivities.list': garminSchemaEntry('wellnessActivities.list'),
} satisfies RequiredPluginEndpointSchemas<typeof garminEndpointsNested>;

export const garminEndpointMeta = {
	'activities.download': {
		riskLevel: 'read',
		description:
			"Download an activity file in its original format. Returns the activity's original file (a zip holding the FIT file) as `contentBase64` with its `contentType`. A file too large to return inline comes back with `fileId` when the host stored it, or with `contentOmitted` when it could not; an answer that isn't a zip (an error page) is refused.",
	},
	'activities.get': {
		riskLevel: 'read',
		description:
			'Retrieves one recorded activity in full (an `activityId` from activities.search): summary metrics, metadata, measurements and split summaries. Activity images with an expiring link (`expirationTimestamp` set) come back without their URLs; the timestamp stays. Sensor serial numbers are left out.',
	},
	'activities.listWorkouts': {
		riskLevel: 'read',
		description: 'Retrieves workouts performed during an activity.',
	},
	'activities.search': {
		riskLevel: 'read',
		description:
			"Lists the user's recorded activities and workouts (runs, trail runs, rides, hikes, swims, strength sessions), newest first. Filter by `startDate`/`endDate`, `activityType` (a parent type such as `running`), `activitySubType` (such as `trail_running`) or `search` text. Each summary carries distance, duration, pace, heart rate with time in each heart-rate zone (`hrTimeInZone_1` to `hrTimeInZone_5`), cadence, aerobic and anaerobic training effect, training load, VO2 max and `splitSummaries` (including run/walk detection splits `RWD_RUN`, `RWD_WALK`, `RWD_STAND`). Pages with `start` (offset) and `limit` (99 by default). Other people's names and photos (likes, comments) are left out of each activity.",
	},
	'activityTypes.list': {
		riskLevel: 'read',
		description:
			'Returns every activity type Garmin Connect supports, in a simplified form, sorted alphabetically by parent key, then by activity type key.',
	},
	'bodyBattery.listDaily': {
		riskLevel: 'read',
		description:
			'Returns daily Body Battery reports for a date range, up to a maximum of 31 days.',
	},
	'dailySummaries.get': {
		riskLevel: 'read',
		description:
			'Get user summary data for a specific date. User summary data includes steps, calories, stress, Body Battery, and other wellness metrics for the given date.',
	},
	'dailySummaries.list': {
		riskLevel: 'read',
		description:
			'Get user daily summaries for a date range, up to a maximum of 1 year.',
	},
	'fitnessAge.get': {
		riskLevel: 'read',
		description:
			'Returns the lastest Fitness Age information as of the target calendar date.',
	},
	'heartRate.getDaily': {
		riskLevel: 'read',
		description: 'Returns daily heart rate data for a given date.',
	},
	'heartRateZones.get': {
		riskLevel: 'read',
		description: "Retrieve the user's heart rate zone configuration.",
	},
	'hrv.get': {
		riskLevel: 'read',
		description:
			'Get HRV data for a specific date. Answers `{ noData: true, reason }` when Garmin has no HRV data for the date (HTTP 204).',
	},
	'hrv.listDaily': {
		riskLevel: 'read',
		description:
			'Get HRV daily summaries for a date range. Answers `{ noData: true, reason }` when Garmin has no HRV data for the range (HTTP 204).',
	},
	'hydration.listDaily': {
		riskLevel: 'read',
		description:
			'Get daily hydration data for a date range, up to a maximum of 31 days.',
	},
	'menstrualCycle.getDay': {
		riskLevel: 'read',
		description:
			"Returns detailed menstrual cycle information for a single calendar day, combining the user's logged daily data (symptoms, flow, mood, etc.), the cycle summary for that day, and (for pregnancy tracking) weekly weight goal ranges. Women's health data the user logged in Garmin Connect.",
	},
	'menstrualCycle.getSummary': {
		riskLevel: 'read',
		description:
			"Returns a summary of the user's menstrual cycle. Women's health data the user logged in Garmin Connect.",
	},
	'nutrition.getDailyLog': {
		riskLevel: 'read',
		description:
			"Retrieves the user's daily nutrition summary for a specific calendar date. This includes the user's nutrition goals, nutrients consumed, and discrete events for the day. The response can optionally include meal-by-meal breakdowns of calories and other nutrients consumed by the user on the given date.",
	},
	'sleep.getDaily': {
		riskLevel: 'read',
		description: 'Retrieves daily sleep data for a calendar date.',
	},
	'sleep.listDailySummaries': {
		riskLevel: 'read',
		description:
			'Retrieves daily sleep summaries data for a date range, up to a maximum of 31 days.',
	},
	'spo2.getDaily': {
		riskLevel: 'read',
		description: 'Returns daily SpO2 readings data for a given calendar date.',
	},
	'steps.listDaily': {
		riskLevel: 'read',
		description:
			'Get daily steps data for a date range, up to a maximum of 28 days.',
	},
	'stress.listDaily': {
		riskLevel: 'read',
		description:
			'Get daily stress data for a date range, up to a maximum of 28 days.',
	},
	...garminSummariesMeta,
	'userSettings.get': {
		riskLevel: 'read',
		description: 'Retrieve the user profile settings.',
	},
	'vo2Max.listDaily': {
		riskLevel: 'read',
		description: 'Get daily VO2 Max data for the given time range.',
	},
	'weight.listEntries': {
		riskLevel: 'read',
		description:
			'Retrieve all weight entries for a specified date range up to a maximum of 364 days.',
	},
	'weight.listSummaries': {
		riskLevel: 'read',
		description:
			'Retrieve weight summaries for a date range, including daily latest weights, the range average, and adjacent weights.',
	},
	'weightGoals.list': {
		riskLevel: 'read',
		description:
			"Returns the authenticated user's effective weight goals and weight goal ranges for the requested date interval.",
	},
	'wellnessActivities.list': {
		riskLevel: 'read',
		description:
			'Returns wellness activity summaries (all-day wellness tracking) for the given date range. The fromDate and untilDate are inclusive. Recorded runs, rides, hikes and other workouts are not here; use activities.search for those.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof garminEndpointsNested>;
