// One entry per operation in fitbit-manifest.json (Fitbit's OpenAPI spec). Risk levels
// follow .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { fitbitSchemaEntry } from './openapi-schema';
import { createFitbitOperation as op } from './operations';

export const fitbitEndpointsNested = {
	dataPoints: {
		create: op('dataPoints.create'),
		dailyRollUp: op('dataPoints.dailyRollUp'),
		deleteMany: op('dataPoints.deleteMany'),
		exportTcx: op('dataPoints.exportTcx'),
		get: op('dataPoints.get'),
		list: op('dataPoints.list'),
		reconcile: op('dataPoints.reconcile'),
		rollUp: op('dataPoints.rollUp'),
		update: op('dataPoints.update'),
	},
	identity: {
		get: op('identity.get'),
	},
	irnProfile: {
		get: op('irnProfile.get'),
	},
	pairedDevices: {
		get: op('pairedDevices.get'),
		list: op('pairedDevices.list'),
	},
	profile: {
		get: op('profile.get'),
		update: op('profile.update'),
	},
	settings: {
		get: op('settings.get'),
		update: op('settings.update'),
	},
} as const;

export const fitbitEndpointSchemas = {
	'dataPoints.create': fitbitSchemaEntry('dataPoints.create'),
	'dataPoints.dailyRollUp': fitbitSchemaEntry('dataPoints.dailyRollUp'),
	'dataPoints.deleteMany': fitbitSchemaEntry('dataPoints.deleteMany'),
	'dataPoints.exportTcx': fitbitSchemaEntry('dataPoints.exportTcx'),
	'dataPoints.get': fitbitSchemaEntry('dataPoints.get'),
	'dataPoints.list': fitbitSchemaEntry('dataPoints.list'),
	'dataPoints.reconcile': fitbitSchemaEntry('dataPoints.reconcile'),
	'dataPoints.rollUp': fitbitSchemaEntry('dataPoints.rollUp'),
	'dataPoints.update': fitbitSchemaEntry('dataPoints.update'),
	'identity.get': fitbitSchemaEntry('identity.get'),
	'irnProfile.get': fitbitSchemaEntry('irnProfile.get'),
	'pairedDevices.get': fitbitSchemaEntry('pairedDevices.get'),
	'pairedDevices.list': fitbitSchemaEntry('pairedDevices.list'),
	'profile.get': fitbitSchemaEntry('profile.get'),
	'profile.update': fitbitSchemaEntry('profile.update'),
	'settings.get': fitbitSchemaEntry('settings.get'),
	'settings.update': fitbitSchemaEntry('settings.update'),
} satisfies RequiredPluginEndpointSchemas<typeof fitbitEndpointsNested>;

export const fitbitEndpointMeta = {
	'dataPoints.create': {
		riskLevel: 'write',
		description:
			"Logs one data point for the user (a weight, body fat, hydration or nutrition entry, an exercise or sleep record); the body holds exactly one data field, the one named after `dataType` (`body-fat` takes `bodyFat`, `nutrition-log` takes `nutritionLog`). Returns a long-running Operation. A 403 about scopes means this sign-in lacks the write scope of that data type, such as `nutrition.writeonly`. Corsair's one-click sign-in doesn't ask for it, so that takes the person's own Google OAuth app. With their own app, add the scope and sign in again.",
	},
	'dataPoints.dailyRollUp': {
		riskLevel: 'read',
		description:
			"Totals or averages a data type (steps, distance, calories, heart rate, body weight, body fat, hydration) per civil day (`windowSizeDays`) across a civil `range` in the user's time zone; only calculates. A 403 about scopes on hydration, nutrition or food data means this sign-in lacks `nutrition.readonly`, and on ECG data `ecg.readonly`. Corsair's one-click sign-in asks for activity, health metrics and sleep only, so that takes the person's own Google OAuth app. With their own app, add the scope and sign in again.",
	},
	'dataPoints.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes up to 10,000 identifiable data points by their full `names` (`users/me/dataTypes/body-fat/dataPoints/1234567890`). Deleted health data can't be restored. A 403 about scopes means this sign-in lacks the write scope of that data type, such as `nutrition.writeonly`. Corsair's one-click sign-in doesn't ask for it, so that takes the person's own Google OAuth app. With their own app, add the scope and sign in again.",
	},
	'dataPoints.exportTcx': {
		riskLevel: 'read',
		description:
			'Exports one exercise (`dataType: exercise`) as a TCX document in `tcxData`, with its GPS track when the exercise recorded one (needs the location scope too). `partialData: true` keeps track points that have no GPS fix.',
	},
	'dataPoints.get': {
		riskLevel: 'read',
		description:
			"Gets one data point of an identifiable data type (one with records, such as an exercise, a sleep or a weight entry). A 403 about scopes on hydration, nutrition or food data means this sign-in lacks `nutrition.readonly`, and on ECG data `ecg.readonly`. Corsair's one-click sign-in asks for activity, health metrics and sleep only, so that takes the person's own Google OAuth app. With their own app, add the scope and sign in again.",
	},
	'dataPoints.list': {
		riskLevel: 'read',
		description:
			'Lists the user\'s raw data points of one data type, newest first, a page at a time: logs and readings of body weight (`weight`), body fat (`body-fat`) and height, including what a smart scale synced; steps, distance, active calories, active minutes, exercise (workouts) and VO2 max; heart rate, resting heart rate, heart rate variability (HRV), blood oxygen saturation (SPO2), breathing rate and blood glucose; sleep; hydration (water) and nutrition (food). `filter` takes Google\'s filter syntax on the type\'s time field, for example `steps.interval.civil_start_time >= "2026-03-04T00:00:00"`, `body_fat.sample_time.physical_time >= "2026-03-01T00:00:00Z"` or `sleep.interval.civil_end_time >= "2026-03-03"` (https://developers.google.com/health/filters). `dataSourceFamily` limits the sources (`users/me/dataSourceFamilies/google-wearables` for trackers only). A 403 about scopes on hydration, nutrition or food data means this sign-in lacks `nutrition.readonly`, and on ECG data `ecg.readonly`. Corsair\'s one-click sign-in asks for activity, health metrics and sleep only, so that takes the person\'s own Google OAuth app. With their own app, add the scope and sign in again.',
	},
	'dataPoints.reconcile': {
		riskLevel: 'read',
		description:
			'Lists one data stream merged from every source of the type (overlapping tracker and phone intervals counted once), such as body weight, body fat, steps, heart rate or sleep; the view Google recommends after a webhook notification. `filter` takes Google\'s filter syntax on the type\'s time field, for example `steps.interval.civil_start_time >= "2026-03-04T00:00:00"`, `body_fat.sample_time.physical_time >= "2026-03-01T00:00:00Z"` or `sleep.interval.civil_end_time >= "2026-03-03"` (https://developers.google.com/health/filters). A 403 about scopes on hydration, nutrition or food data means this sign-in lacks `nutrition.readonly`, and on ECG data `ecg.readonly`. Corsair\'s one-click sign-in asks for activity, health metrics and sleep only, so that takes the person\'s own Google OAuth app. With their own app, add the scope and sign in again.',
	},
	'dataPoints.rollUp': {
		riskLevel: 'read',
		description:
			"Totals or averages a data type (steps, distance, calories, heart rate, body weight, body fat, hydration) over fixed physical-time windows (`windowSize`, for example `3600s`) across `range`; only calculates. A 403 about scopes on hydration, nutrition or food data means this sign-in lacks `nutrition.readonly`, and on ECG data `ecg.readonly`. Corsair's one-click sign-in asks for activity, health metrics and sleep only, so that takes the person's own Google OAuth app. With their own app, add the scope and sign in again.",
	},
	'dataPoints.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Replaces one identifiable data point the app can write, with exactly the data field named after `dataType`; the request fails when no data point has that id. The old values can't be restored, so the call needs approval. A 403 about scopes means this sign-in lacks the write scope of that data type, such as `nutrition.writeonly`. Corsair's one-click sign-in doesn't ask for it, so that takes the person's own Google OAuth app. With their own app, add the scope and sign in again.",
	},
	'identity.get': {
		riskLevel: 'read',
		description:
			"Gets the user's identity: `healthUserId` (the Google Health user id that webhook notifications name, so the plugin stores it when the account signs in) and `legacyUserId` (the Fitbit user id of the retired Fitbit Web API), to map identifiers between the two systems.",
	},
	'irnProfile.get': {
		riskLevel: 'read',
		description:
			"Returns the user's irregular rhythm notifications (IRN) profile: whether they have onboarded and are enrolled, and when analyzable data last synced. A 403 about scopes means this sign-in lacks `irn.readonly`. Corsair's one-click sign-in doesn't ask for it, so that takes the person's own Google OAuth app. With their own app, add the scope and sign in again.",
	},
	'pairedDevices.get': {
		riskLevel: 'read',
		description:
			"Returns one paired device, including its `macAddress`. A 403 about scopes means this sign-in lacks `settings.readonly`. Corsair's one-click sign-in doesn't ask for it, so that takes the person's own Google OAuth app. With their own app, add the scope and sign in again.",
	},
	'pairedDevices.list': {
		riskLevel: 'read',
		description:
			"Returns the user's paired Fitbit trackers, scales and Pixel Watches with battery, last sync and features. The list leaves out each device's `macAddress`; pairedDevices.get returns it. A 403 about scopes means this sign-in lacks `settings.readonly`. Corsair's one-click sign-in doesn't ask for it, so that takes the person's own Google OAuth app. With their own app, add the scope and sign in again.",
	},
	'profile.get': {
		riskLevel: 'read',
		description:
			"Returns the user's profile: age, membership start date and walking and running stride lengths (configured and automatic). A 403 about scopes means this sign-in lacks `profile.readonly`. Corsair's one-click sign-in doesn't ask for it, so that takes the person's own Google OAuth app. With their own app, add the scope and sign in again.",
	},
	'profile.update': {
		riskLevel: 'write',
		description:
			"Updates the user's configured walking or running stride length. Name the fields in `updateMask` (`userConfiguredWalkingStrideLengthMm`); `age` can't be updated. A 403 about scopes means this sign-in lacks `profile.writeonly`. Corsair's one-click sign-in doesn't ask for it, so that takes the person's own Google OAuth app. With their own app, add the scope and sign in again.",
	},
	'settings.get': {
		riskLevel: 'read',
		description:
			"Returns the user's account settings: time zone and UTC offset, locale and the units it displays measurements in. A 403 about scopes means this sign-in lacks `settings.readonly`. Corsair's one-click sign-in doesn't ask for it, so that takes the person's own Google OAuth app. With their own app, add the scope and sign in again.",
	},
	'settings.update': {
		riskLevel: 'destructive',
		description:
			"Updates the user's account settings (time zone, locale, units, stride length type). Name the fields in `updateMask`; setting an enum to its `*_UNSPECIFIED` value returns INVALID_ARGUMENT. Changing `timeZone` or `utcOffset` moves the civil day every later daily total and daily roll-up is counted in, so the call needs approval. A 403 about scopes means this sign-in lacks `settings.writeonly`. Corsair's one-click sign-in doesn't ask for it, so that takes the person's own Google OAuth app. With their own app, add the scope and sign in again.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof fitbitEndpointsNested>;
