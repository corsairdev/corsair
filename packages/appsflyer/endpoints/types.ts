import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part or is encoded already, such as a slash, ".." or %2F. */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) =>
			!/^\.{1,2}$|\[set\]|[\\/%?#\s\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** The reply of a change that may also stay blank. It has to carry one of the names the API documents. */
const told = <S extends z.ZodRawShape>(shape: S) =>
	z
		.looseObject(shape)
		.refine(
			(value) => Object.keys(shape).some((name) => name in value),
			'Not a documented reply',
		);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

/** A day, or a day with a time, as AppsFlyer writes it, checked against the calendar. */
const stamp = () =>
	z.string().refine((value) => {
		const parts = /^(\d{4}-\d{2}-\d{2})(?: (\d{2}:\d{2})(:\d{2})?)?$/.exec(
			value,
		);
		if (!parts) return false;
		const text = `${parts[1]}T${parts[2] ?? '00:00'}${parts[3] ?? ':00'}`;
		const at = new Date(`${text}Z`);
		// JavaScript turns 30 February into 1 March.
		return !Number.isNaN(at.getTime()) && at.toISOString().startsWith(text);
	}, 'Use a real day or moment such as 2026-12-01 or 2026-12-01 21:45');
/** The moment of an event, to the second or the millisecond. */
const moment = () =>
	z.string().refine((value) => {
		const at = new Date(`${value.replace(' ', 'T')}Z`);
		return (
			/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}(\.\d{3})?$/.test(value) &&
			!Number.isNaN(at.getTime()) &&
			at.toISOString().startsWith(value.replace(' ', 'T'))
		);
	}, 'Use a real moment in UTC such as 2026-12-01 21:45:23');
/** AppsFlyer puts the present in place of a time it does not take. */
const recent = () =>
	z
		.number()
		.int()
		.refine((value) => {
			const age = Date.now() - value;
			return age <= 96 * 3_600_000 && age > -60_000;
		}, 'Give a time of the last 96 hours, in milliseconds');
/** AppsFlyer turns a lifetime it does not take into 31 days. */
const lifetime = () =>
	z.string().refine((value) => {
		const [, count, unit] = /^(\d{1,7})([dhm]?)$/.exec(value) ?? [];
		const days = Number(count) / (unit === 'h' ? 24 : unit === 'm' ? 1440 : 1);
		return days > 0 && days <= 730;
	}, 'Use a time up to 730d, such as 10m, 20h or 14d');
/** The audit log writes a moment with a T and with seconds. */
const logTime = () =>
	z.union([
		z.iso.date(),
		z.iso
			.datetime({ local: true, precision: 0 })
			.refine((value) => !value.endsWith('Z'), 'Leave the Z out'),
	]);
const hour = () =>
	z.string().refine((value) => {
		const at = new Date(`${value}:00:00Z`);
		return (
			/^\d{4}-\d{2}-\d{2}T\d{2}$/.test(value) &&
			!Number.isNaN(at.getTime()) &&
			at.toISOString().startsWith(value)
		);
	}, 'Use a real hour such as 2026-12-01T10');
/** Days and moments sort as text. A day alone counts to its end. */
const ordered = (first?: string, last?: string) =>
	first === undefined || last === undefined || first <= `${last}~`;
const ORDER = 'The last day is before the first';
const TOGETHER = 'Give media_source and category together, or neither';
const together = (value: { media_source?: string; category?: string }) =>
	(value.media_source === undefined) === (value.category === undefined);
/** Shares of an audience: for all partners or for none, and 100 in total. */
const shared = ({
	connections,
}: {
	connections?: { split_ratio?: number }[];
}) => {
	const given = (connections ?? []).flatMap((one) => one.split_ratio ?? []);
	return (
		!given.length ||
		(given.length === connections?.length &&
			given.reduce((sum, ratio) => sum + ratio, 0) === 100)
	);
};

export const appsflyerEndpointInputSchemas = {
	'apps.list': z.strictObject({
		capabilities: z
			.enum(['protect_360', 'cost'])
			.optional()
			.describe('Only for ad networks: apps with this permission'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many to return'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip. Go on while the reply has links.next'),
	}),
	'apps.create': z
		.strictObject({
			platform: z.enum(['android', 'ios', 'windowsphone']).describe('Platform'),
			status: z
				.enum(['available', 'pending', 'out_of_store'])
				.describe(
					'available: in the App Store, Google Play or the Windows Phone Store. pending: not published yet. out_of_store: Android app outside Google Play',
				),
			time_zone: z
				.string()
				.min(1)
				.describe(
					'As the Add app page of AppsFlyer writes it: UTC, or country and city such as Andorra - Andorra',
				),
			currency: z
				.string()
				.regex(/^[A-Z]{3}$/)
				.describe('Currency code'),
			app_name: z.string().min(1).optional().describe('A name of your own'),
			app_url: z
				.url({ protocol: /^https$/ })
				.optional()
				.describe('Address in the store'),
			app_id: id.optional().describe('App ID, for pending and out_of_store'),
			country: z
				.string()
				.min(1)
				.optional()
				.describe('Country of the store, for a pending iOS app'),
			channel_name: z
				.string()
				.min(1)
				.optional()
				.describe('Store the app is in, for out_of_store'),
			kidsPrivacy: z
				.boolean()
				.optional()
				.describe(
					'The app is directed at children, fully or in part. Ask the user, this changes how data is handled',
				),
		})
		.refine(
			(value) =>
				value.status === 'available'
					? value.app_url && !value.app_id
					: value.app_id,
			'An app in a store needs app_url and no app_id; any other needs app_id',
		)
		.refine(
			(value) =>
				value.status !== 'out_of_store' || value.platform === 'android',
			'Only Android apps can be out_of_store',
		),
	'apps.updateSettings': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			platform: z
				.enum(['android', 'ios', 'windowsphone'])
				.describe('Platform of the app'),
			enableProbabilisticViewThroughAttribution: z
				.boolean()
				.optional()
				.describe('Probabilistic view-through attribution'),
			enableIpMasking: z.boolean().optional().describe('Hide IP addresses'),
			minTimeBetweenSessions: z
				.number()
				.int()
				.min(60)
				.max(86400)
				.optional()
				.describe(
					'Seconds between sessions: whole minutes from 60 to 3540, or whole hours from 3600 to 86400',
				),
			reAttributionWindow: z
				.number()
				.int()
				.min(30)
				.max(730)
				.optional()
				.describe(
					'Days in which a reinstall is not a new install: whole months from 30 to 690, or 730',
				),
			reEngagementAttribution: z
				.strictObject({
					isEnabled: z.boolean(),
					minTimeBetweenReEngagements: z
						.number()
						.int()
						.min(0)
						.max(2592000)
						.optional(),
				})
				.optional()
				.describe(
					'Retargeting attribution, and the seconds between two re-engagements: whole hours to 82800, or whole days to 2592000',
				),
			enableSeoAppAttribution: z
				.boolean()
				.optional()
				.describe('Organic search attribution, iOS and Android'),
			enableAggregatedAdvancedPrivacy: z
				.boolean()
				.optional()
				.describe('Aggregated Advanced Privacy, iOS only'),
			enableReinstallDetection: z
				.boolean()
				.optional()
				.describe('Find reinstalls without advertising IDs, iOS only'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['app_id', 'platform'].includes(name) && v !== undefined,
				),
			'Give at least one setting to change',
		),
	'apps.delete': z.strictObject({
		app_id: segment.describe(
			'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
		),
		platform: z
			.enum([
				'android',
				'ios',
				'windowsphone',
				'roku',
				'smartcast',
				'tizen',
				'webos',
				'playstation',
				'vidaa',
				'steam',
				'quest',
				'battlenet',
				'web',
				'switch',
				'xbox',
				'epic',
				'nativepc',
				'chatgpt',
			])
			.describe('Platform of the app'),
	}),
	'rawReports.installs': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: stamp().describe(
				'First moment of the report, as 2026-12-01 or 2026-12-01 21:45',
			),
			to: stamp().describe(
				'Last moment of the report, as 2026-12-02 or 2026-12-02 21:45',
			),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, twitter for twitter, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'twitter'])
				.optional()
				.describe('Kind of media_source'),
			agency: z.string().min(1).optional().describe('Only this agency'),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Time zone in the settings of the app, such as Europe/Paris. Without it, times are UTC',
				),
			geo: z
				.string()
				.regex(/^[A-Z]{2}$/)
				.optional()
				.describe('One country code'),
			maximum_rows: z
				.union([z.literal(200_000), z.literal(1_000_000)])
				.optional()
				.describe('Most rows to return: 200000, the default, or 1000000'),
			additional_fields: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Extra columns, such as device_model, match_type, gp_referrer, blocked_reason or custom_data',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER),
	'rawReports.inAppEvents': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: stamp().describe(
				'First moment of the report, as 2026-12-01 or 2026-12-01 21:45',
			),
			to: stamp().describe(
				'Last moment of the report, as 2026-12-02 or 2026-12-02 21:45',
			),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, twitter for twitter, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'twitter'])
				.optional()
				.describe('Kind of media_source'),
			event_name: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe('Only these in-app events'),
			from_install_time: stamp()
				.optional()
				.describe('Only users who installed from this moment'),
			to_install_time: stamp()
				.optional()
				.describe('Only users who installed until this moment'),
			agency: z.string().min(1).optional().describe('Only this agency'),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Time zone in the settings of the app, such as Europe/Paris. Without it, times are UTC',
				),
			geo: z
				.string()
				.regex(/^[A-Z]{2}$/)
				.optional()
				.describe('One country code'),
			maximum_rows: z
				.union([z.literal(200_000), z.literal(1_000_000)])
				.optional()
				.describe('Most rows to return: 200000, the default, or 1000000'),
			additional_fields: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Extra columns, such as device_model, match_type, gp_referrer, blocked_reason or custom_data',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER)
		.refine(
			(value) => ordered(value.from_install_time, value.to_install_time),
			ORDER,
		),
	'rawReports.uninstalls': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: stamp().describe(
				'First moment of the report, as 2026-12-01 or 2026-12-01 21:45',
			),
			to: stamp().describe(
				'Last moment of the report, as 2026-12-02 or 2026-12-02 21:45',
			),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, twitter for twitter, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'twitter'])
				.optional()
				.describe('Kind of media_source'),
			from_install_time: stamp()
				.optional()
				.describe('Only users who installed from this moment'),
			to_install_time: stamp()
				.optional()
				.describe('Only users who installed until this moment'),
			agency: z.string().min(1).optional().describe('Only this agency'),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Time zone in the settings of the app, such as Europe/Paris. Without it, times are UTC',
				),
			geo: z
				.string()
				.regex(/^[A-Z]{2}$/)
				.optional()
				.describe('One country code'),
			maximum_rows: z
				.union([z.literal(200_000), z.literal(1_000_000)])
				.optional()
				.describe('Most rows to return: 200000, the default, or 1000000'),
			additional_fields: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Extra columns, such as device_model, match_type, gp_referrer, blocked_reason or custom_data',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER)
		.refine(
			(value) => ordered(value.from_install_time, value.to_install_time),
			ORDER,
		),
	'rawReports.reinstalls': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: stamp().describe(
				'First moment of the report, as 2026-12-01 or 2026-12-01 21:45',
			),
			to: stamp().describe(
				'Last moment of the report, as 2026-12-02 or 2026-12-02 21:45',
			),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, twitter for twitter, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'twitter'])
				.optional()
				.describe('Kind of media_source'),
			from_install_time: stamp()
				.optional()
				.describe('Only users who installed from this moment'),
			to_install_time: stamp()
				.optional()
				.describe('Only users who installed until this moment'),
			agency: z.string().min(1).optional().describe('Only this agency'),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Time zone in the settings of the app, such as Europe/Paris. Without it, times are UTC',
				),
			geo: z
				.string()
				.regex(/^[A-Z]{2}$/)
				.optional()
				.describe('One country code'),
			maximum_rows: z
				.union([z.literal(200_000), z.literal(1_000_000)])
				.optional()
				.describe('Most rows to return: 200000, the default, or 1000000'),
			additional_fields: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Extra columns, such as device_model, match_type, gp_referrer, blocked_reason or custom_data',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER)
		.refine(
			(value) => ordered(value.from_install_time, value.to_install_time),
			ORDER,
		),
	'rawReports.organicInstalls': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: stamp().describe(
				'First moment of the report, as 2026-12-01 or 2026-12-01 21:45',
			),
			to: stamp().describe(
				'Last moment of the report, as 2026-12-02 or 2026-12-02 21:45',
			),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, twitter for twitter, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'twitter'])
				.optional()
				.describe('Kind of media_source'),
			agency: z.string().min(1).optional().describe('Only this agency'),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Time zone in the settings of the app, such as Europe/Paris. Without it, times are UTC',
				),
			geo: z
				.string()
				.regex(/^[A-Z]{2}$/)
				.optional()
				.describe('One country code'),
			maximum_rows: z
				.union([z.literal(200_000), z.literal(1_000_000)])
				.optional()
				.describe('Most rows to return: 200000, the default, or 1000000'),
			additional_fields: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Extra columns, such as device_model, match_type, gp_referrer, blocked_reason or custom_data',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER),
	'rawReports.organicInAppEvents': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: stamp().describe(
				'First moment of the report, as 2026-12-01 or 2026-12-01 21:45',
			),
			to: stamp().describe(
				'Last moment of the report, as 2026-12-02 or 2026-12-02 21:45',
			),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, twitter for twitter, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'twitter'])
				.optional()
				.describe('Kind of media_source'),
			event_name: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe('Only these in-app events'),
			from_install_time: stamp()
				.optional()
				.describe('Only users who installed from this moment'),
			to_install_time: stamp()
				.optional()
				.describe('Only users who installed until this moment'),
			agency: z.string().min(1).optional().describe('Only this agency'),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Time zone in the settings of the app, such as Europe/Paris. Without it, times are UTC',
				),
			geo: z
				.string()
				.regex(/^[A-Z]{2}$/)
				.optional()
				.describe('One country code'),
			maximum_rows: z
				.union([z.literal(200_000), z.literal(1_000_000)])
				.optional()
				.describe('Most rows to return: 200000, the default, or 1000000'),
			additional_fields: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Extra columns, such as device_model, match_type, gp_referrer, blocked_reason or custom_data',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER)
		.refine(
			(value) => ordered(value.from_install_time, value.to_install_time),
			ORDER,
		),
	'rawReports.organicUninstalls': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: stamp().describe(
				'First moment of the report, as 2026-12-01 or 2026-12-01 21:45',
			),
			to: stamp().describe(
				'Last moment of the report, as 2026-12-02 or 2026-12-02 21:45',
			),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, twitter for twitter, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'twitter'])
				.optional()
				.describe('Kind of media_source'),
			from_install_time: stamp()
				.optional()
				.describe('Only users who installed from this moment'),
			to_install_time: stamp()
				.optional()
				.describe('Only users who installed until this moment'),
			agency: z.string().min(1).optional().describe('Only this agency'),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Time zone in the settings of the app, such as Europe/Paris. Without it, times are UTC',
				),
			geo: z
				.string()
				.regex(/^[A-Z]{2}$/)
				.optional()
				.describe('One country code'),
			maximum_rows: z
				.union([z.literal(200_000), z.literal(1_000_000)])
				.optional()
				.describe('Most rows to return: 200000, the default, or 1000000'),
			additional_fields: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Extra columns, such as device_model, match_type, gp_referrer, blocked_reason or custom_data',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER)
		.refine(
			(value) => ordered(value.from_install_time, value.to_install_time),
			ORDER,
		),
	'rawReports.organicReinstalls': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: stamp().describe(
				'First moment of the report, as 2026-12-01 or 2026-12-01 21:45',
			),
			to: stamp().describe(
				'Last moment of the report, as 2026-12-02 or 2026-12-02 21:45',
			),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, twitter for twitter, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'twitter'])
				.optional()
				.describe('Kind of media_source'),
			from_install_time: stamp()
				.optional()
				.describe('Only users who installed from this moment'),
			to_install_time: stamp()
				.optional()
				.describe('Only users who installed until this moment'),
			agency: z.string().min(1).optional().describe('Only this agency'),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Time zone in the settings of the app, such as Europe/Paris. Without it, times are UTC',
				),
			geo: z
				.string()
				.regex(/^[A-Z]{2}$/)
				.optional()
				.describe('One country code'),
			maximum_rows: z
				.union([z.literal(200_000), z.literal(1_000_000)])
				.optional()
				.describe('Most rows to return: 200000, the default, or 1000000'),
			additional_fields: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Extra columns, such as device_model, match_type, gp_referrer, blocked_reason or custom_data',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER)
		.refine(
			(value) => ordered(value.from_install_time, value.to_install_time),
			ORDER,
		),
	'rawReports.retargetingConversions': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: stamp().describe(
				'First moment of the report, as 2026-12-01 or 2026-12-01 21:45',
			),
			to: stamp().describe(
				'Last moment of the report, as 2026-12-02 or 2026-12-02 21:45',
			),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, twitter for twitter, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'twitter'])
				.optional()
				.describe('Kind of media_source'),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Time zone in the settings of the app, such as Europe/Paris. Without it, times are UTC',
				),
			geo: z
				.string()
				.regex(/^[A-Z]{2}$/)
				.optional()
				.describe('One country code'),
			maximum_rows: z
				.union([z.literal(200_000), z.literal(1_000_000)])
				.optional()
				.describe('Most rows to return: 200000, the default, or 1000000'),
			additional_fields: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Extra columns, such as device_model, match_type, gp_referrer, blocked_reason or custom_data',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER),
	'rawReports.retargetingInAppEvents': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: stamp().describe(
				'First moment of the report, as 2026-12-01 or 2026-12-01 21:45',
			),
			to: stamp().describe(
				'Last moment of the report, as 2026-12-02 or 2026-12-02 21:45',
			),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, twitter for twitter, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'twitter'])
				.optional()
				.describe('Kind of media_source'),
			event_name: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe('Only these in-app events'),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Time zone in the settings of the app, such as Europe/Paris. Without it, times are UTC',
				),
			geo: z
				.string()
				.regex(/^[A-Z]{2}$/)
				.optional()
				.describe('One country code'),
			maximum_rows: z
				.union([z.literal(200_000), z.literal(1_000_000)])
				.optional()
				.describe('Most rows to return: 200000, the default, or 1000000'),
			additional_fields: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Extra columns, such as device_model, match_type, gp_referrer, blocked_reason or custom_data',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER),
	'rawReports.adRevenue': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: stamp().describe(
				'First moment of the report, as 2026-12-01 or 2026-12-01 21:45',
			),
			to: stamp().describe(
				'Last moment of the report, as 2026-12-02 or 2026-12-02 21:45',
			),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, twitter for twitter, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'twitter'])
				.optional()
				.describe('Kind of media_source'),
			from_install_time: stamp()
				.optional()
				.describe('Only users who installed from this moment'),
			to_install_time: stamp()
				.optional()
				.describe('Only users who installed until this moment'),
			agency: z.string().min(1).optional().describe('Only this agency'),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			geo: z
				.string()
				.regex(/^[A-Z]{2}$/)
				.optional()
				.describe('One country code'),
			maximum_rows: z
				.union([z.literal(200_000), z.literal(1_000_000)])
				.optional()
				.describe('Most rows to return: 200000, the default, or 1000000'),
			additional_fields: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Extra columns, such as device_model, match_type, gp_referrer, blocked_reason or custom_data',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER)
		.refine(
			(value) => ordered(value.from_install_time, value.to_install_time),
			ORDER,
		),
	'rawReports.organicAdRevenue': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: stamp().describe(
				'First moment of the report, as 2026-12-01 or 2026-12-01 21:45',
			),
			to: stamp().describe(
				'Last moment of the report, as 2026-12-02 or 2026-12-02 21:45',
			),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, twitter for twitter, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'twitter'])
				.optional()
				.describe('Kind of media_source'),
			from_install_time: stamp()
				.optional()
				.describe('Only users who installed from this moment'),
			to_install_time: stamp()
				.optional()
				.describe('Only users who installed until this moment'),
			agency: z.string().min(1).optional().describe('Only this agency'),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			geo: z
				.string()
				.regex(/^[A-Z]{2}$/)
				.optional()
				.describe('One country code'),
			maximum_rows: z
				.union([z.literal(200_000), z.literal(1_000_000)])
				.optional()
				.describe('Most rows to return: 200000, the default, or 1000000'),
			additional_fields: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Extra columns, such as device_model, match_type, gp_referrer, blocked_reason or custom_data',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER)
		.refine(
			(value) => ordered(value.from_install_time, value.to_install_time),
			ORDER,
		),
	'rawReports.retargetingAdRevenue': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: stamp().describe(
				'First moment of the report, as 2026-12-01 or 2026-12-01 21:45',
			),
			to: stamp().describe(
				'Last moment of the report, as 2026-12-02 or 2026-12-02 21:45',
			),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, twitter for twitter, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'twitter'])
				.optional()
				.describe('Kind of media_source'),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			geo: z
				.string()
				.regex(/^[A-Z]{2}$/)
				.optional()
				.describe('One country code'),
			maximum_rows: z
				.union([z.literal(200_000), z.literal(1_000_000)])
				.optional()
				.describe('Most rows to return: 200000, the default, or 1000000'),
			additional_fields: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Extra columns, such as device_model, match_type, gp_referrer, blocked_reason or custom_data',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER),
	'rawReports.blockedInstalls': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: stamp().describe(
				'First moment of the report, as 2026-12-01 or 2026-12-01 21:45',
			),
			to: stamp().describe(
				'Last moment of the report, as 2026-12-02 or 2026-12-02 21:45',
			),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, twitter for twitter, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'twitter'])
				.optional()
				.describe('Kind of media_source'),
			agency: z.string().min(1).optional().describe('Only this agency'),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Time zone in the settings of the app, such as Europe/Paris. Without it, times are UTC',
				),
			geo: z
				.string()
				.regex(/^[A-Z]{2}$/)
				.optional()
				.describe('One country code'),
			maximum_rows: z
				.union([z.literal(200_000), z.literal(1_000_000)])
				.optional()
				.describe('Most rows to return: 200000, the default, or 1000000'),
			additional_fields: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Extra columns, such as device_model, match_type, gp_referrer, blocked_reason or custom_data',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER),
	'rawReports.blockedInAppEvents': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: stamp().describe(
				'First moment of the report, as 2026-12-01 or 2026-12-01 21:45',
			),
			to: stamp().describe(
				'Last moment of the report, as 2026-12-02 or 2026-12-02 21:45',
			),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, twitter for twitter, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'twitter'])
				.optional()
				.describe('Kind of media_source'),
			event_name: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe('Only these in-app events'),
			from_install_time: stamp()
				.optional()
				.describe('Only users who installed from this moment'),
			to_install_time: stamp()
				.optional()
				.describe('Only users who installed until this moment'),
			agency: z.string().min(1).optional().describe('Only this agency'),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Time zone in the settings of the app, such as Europe/Paris. Without it, times are UTC',
				),
			geo: z
				.string()
				.regex(/^[A-Z]{2}$/)
				.optional()
				.describe('One country code'),
			maximum_rows: z
				.union([z.literal(200_000), z.literal(1_000_000)])
				.optional()
				.describe('Most rows to return: 200000, the default, or 1000000'),
			additional_fields: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Extra columns, such as device_model, match_type, gp_referrer, blocked_reason or custom_data',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER)
		.refine(
			(value) => ordered(value.from_install_time, value.to_install_time),
			ORDER,
		),
	'rawReports.blockedClicks': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: stamp().describe(
				'First moment of the report, as 2026-12-01 or 2026-12-01 21:45',
			),
			to: stamp().describe(
				'Last moment of the report, as 2026-12-02 or 2026-12-02 21:45',
			),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, twitter for twitter, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'twitter'])
				.optional()
				.describe('Kind of media_source'),
			from_install_time: stamp()
				.optional()
				.describe('Only users who installed from this moment'),
			to_install_time: stamp()
				.optional()
				.describe('Only users who installed until this moment'),
			agency: z.string().min(1).optional().describe('Only this agency'),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Time zone in the settings of the app, such as Europe/Paris. Without it, times are UTC',
				),
			geo: z
				.string()
				.regex(/^[A-Z]{2}$/)
				.optional()
				.describe('One country code'),
			maximum_rows: z
				.union([z.literal(200_000), z.literal(1_000_000)])
				.optional()
				.describe('Most rows to return: 200000, the default, or 1000000'),
			additional_fields: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Extra columns, such as device_model, match_type, gp_referrer, blocked_reason or custom_data',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER)
		.refine(
			(value) => ordered(value.from_install_time, value.to_install_time),
			ORDER,
		),
	'rawReports.blockedInstallPostbacks': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: stamp().describe(
				'First moment of the report, as 2026-12-01 or 2026-12-01 21:45',
			),
			to: stamp().describe(
				'Last moment of the report, as 2026-12-02 or 2026-12-02 21:45',
			),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, twitter for twitter, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'twitter'])
				.optional()
				.describe('Kind of media_source'),
			from_install_time: stamp()
				.optional()
				.describe('Only users who installed from this moment'),
			to_install_time: stamp()
				.optional()
				.describe('Only users who installed until this moment'),
			agency: z.string().min(1).optional().describe('Only this agency'),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Time zone in the settings of the app, such as Europe/Paris. Without it, times are UTC',
				),
			geo: z
				.string()
				.regex(/^[A-Z]{2}$/)
				.optional()
				.describe('One country code'),
			maximum_rows: z
				.union([z.literal(200_000), z.literal(1_000_000)])
				.optional()
				.describe('Most rows to return: 200000, the default, or 1000000'),
			additional_fields: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Extra columns, such as device_model, match_type, gp_referrer, blocked_reason or custom_data',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER)
		.refine(
			(value) => ordered(value.from_install_time, value.to_install_time),
			ORDER,
		),
	'rawReports.fraudulentInstalls': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: stamp().describe(
				'First moment of the report, as 2026-12-01 or 2026-12-01 21:45',
			),
			to: stamp().describe(
				'Last moment of the report, as 2026-12-02 or 2026-12-02 21:45',
			),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, twitter for twitter, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'twitter'])
				.optional()
				.describe('Kind of media_source'),
			agency: z.string().min(1).optional().describe('Only this agency'),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Time zone in the settings of the app, such as Europe/Paris. Without it, times are UTC',
				),
			geo: z
				.string()
				.regex(/^[A-Z]{2}$/)
				.optional()
				.describe('One country code'),
			maximum_rows: z
				.union([z.literal(200_000), z.literal(1_000_000)])
				.optional()
				.describe('Most rows to return: 200000, the default, or 1000000'),
			additional_fields: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Extra columns, such as device_model, match_type, gp_referrer, blocked_reason or custom_data',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER),
	'rawReports.fraudulentInAppEvents': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: stamp().describe(
				'First moment of the report, as 2026-12-01 or 2026-12-01 21:45',
			),
			to: stamp().describe(
				'Last moment of the report, as 2026-12-02 or 2026-12-02 21:45',
			),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, twitter for twitter, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'twitter'])
				.optional()
				.describe('Kind of media_source'),
			event_name: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe('Only these in-app events'),
			from_install_time: stamp()
				.optional()
				.describe('Only users who installed from this moment'),
			to_install_time: stamp()
				.optional()
				.describe('Only users who installed until this moment'),
			agency: z.string().min(1).optional().describe('Only this agency'),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Time zone in the settings of the app, such as Europe/Paris. Without it, times are UTC',
				),
			geo: z
				.string()
				.regex(/^[A-Z]{2}$/)
				.optional()
				.describe('One country code'),
			maximum_rows: z
				.union([z.literal(200_000), z.literal(1_000_000)])
				.optional()
				.describe('Most rows to return: 200000, the default, or 1000000'),
			additional_fields: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Extra columns, such as device_model, match_type, gp_referrer, blocked_reason or custom_data',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER)
		.refine(
			(value) => ordered(value.from_install_time, value.to_install_time),
			ORDER,
		),
	'rawReports.installPostbacks': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: stamp().describe(
				'First moment of the report, as 2026-12-01 or 2026-12-01 21:45',
			),
			to: stamp().describe(
				'Last moment of the report, as 2026-12-02 or 2026-12-02 21:45',
			),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, twitter for twitter, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'twitter'])
				.optional()
				.describe('Kind of media_source'),
			from_install_time: stamp()
				.optional()
				.describe('Only users who installed from this moment'),
			to_install_time: stamp()
				.optional()
				.describe('Only users who installed until this moment'),
			agency: z.string().min(1).optional().describe('Only this agency'),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Time zone in the settings of the app, such as Europe/Paris. Without it, times are UTC',
				),
			geo: z
				.string()
				.regex(/^[A-Z]{2}$/)
				.optional()
				.describe('One country code'),
			maximum_rows: z
				.union([z.literal(200_000), z.literal(1_000_000)])
				.optional()
				.describe('Most rows to return: 200000, the default, or 1000000'),
			additional_fields: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Extra columns, such as device_model, match_type, gp_referrer, blocked_reason or custom_data',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER)
		.refine(
			(value) => ordered(value.from_install_time, value.to_install_time),
			ORDER,
		),
	'rawReports.inAppEventPostbacks': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: stamp().describe(
				'First moment of the report, as 2026-12-01 or 2026-12-01 21:45',
			),
			to: stamp().describe(
				'Last moment of the report, as 2026-12-02 or 2026-12-02 21:45',
			),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, twitter for twitter, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'twitter'])
				.optional()
				.describe('Kind of media_source'),
			event_name: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe('Only these in-app events'),
			from_install_time: stamp()
				.optional()
				.describe('Only users who installed from this moment'),
			to_install_time: stamp()
				.optional()
				.describe('Only users who installed until this moment'),
			agency: z.string().min(1).optional().describe('Only this agency'),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Time zone in the settings of the app, such as Europe/Paris. Without it, times are UTC',
				),
			geo: z
				.string()
				.regex(/^[A-Z]{2}$/)
				.optional()
				.describe('One country code'),
			maximum_rows: z
				.union([z.literal(200_000), z.literal(1_000_000)])
				.optional()
				.describe('Most rows to return: 200000, the default, or 1000000'),
			additional_fields: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Extra columns, such as device_model, match_type, gp_referrer, blocked_reason or custom_data',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER)
		.refine(
			(value) => ordered(value.from_install_time, value.to_install_time),
			ORDER,
		),
	'rawReports.retargetingPostbacks': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: stamp().describe(
				'First moment of the report, as 2026-12-01 or 2026-12-01 21:45',
			),
			to: stamp().describe(
				'Last moment of the report, as 2026-12-02 or 2026-12-02 21:45',
			),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, twitter for twitter, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'twitter'])
				.optional()
				.describe('Kind of media_source'),
			from_install_time: stamp()
				.optional()
				.describe('Only users who installed from this moment'),
			to_install_time: stamp()
				.optional()
				.describe('Only users who installed until this moment'),
			agency: z.string().min(1).optional().describe('Only this agency'),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Time zone in the settings of the app, such as Europe/Paris. Without it, times are UTC',
				),
			geo: z
				.string()
				.regex(/^[A-Z]{2}$/)
				.optional()
				.describe('One country code'),
			maximum_rows: z
				.union([z.literal(200_000), z.literal(1_000_000)])
				.optional()
				.describe('Most rows to return: 200000, the default, or 1000000'),
			additional_fields: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Extra columns, such as device_model, match_type, gp_referrer, blocked_reason or custom_data',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER)
		.refine(
			(value) => ordered(value.from_install_time, value.to_install_time),
			ORDER,
		),
	'rawReports.retargetingInAppEventPostbacks': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: stamp().describe(
				'First moment of the report, as 2026-12-01 or 2026-12-01 21:45',
			),
			to: stamp().describe(
				'Last moment of the report, as 2026-12-02 or 2026-12-02 21:45',
			),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, twitter for twitter, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'twitter'])
				.optional()
				.describe('Kind of media_source'),
			event_name: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe('Only these in-app events'),
			from_install_time: stamp()
				.optional()
				.describe('Only users who installed from this moment'),
			to_install_time: stamp()
				.optional()
				.describe('Only users who installed until this moment'),
			agency: z.string().min(1).optional().describe('Only this agency'),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Time zone in the settings of the app, such as Europe/Paris. Without it, times are UTC',
				),
			geo: z
				.string()
				.regex(/^[A-Z]{2}$/)
				.optional()
				.describe('One country code'),
			maximum_rows: z
				.union([z.literal(200_000), z.literal(1_000_000)])
				.optional()
				.describe('Most rows to return: 200000, the default, or 1000000'),
			additional_fields: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Extra columns, such as device_model, match_type, gp_referrer, blocked_reason or custom_data',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER)
		.refine(
			(value) => ordered(value.from_install_time, value.to_install_time),
			ORDER,
		),
	'reports.partners': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: z.iso.date().describe('First day'),
			to: z.iso.date().describe('Last day'),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'organic'])
				.optional()
				.describe('Kind of media_source. facebook adds ad set and ad columns'),
			attribution_touch_type: z
				.enum(['impression'])
				.optional()
				.describe('Give impression for view-through attribution'),
			reattr: z
				.enum(['True'])
				.optional()
				.describe(
					'Give True for retargeting campaigns instead of user acquisition',
				),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Time zone in the settings of the app, such as Europe/Paris. Without it, times are UTC',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER),
	'reports.partnersDaily': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: z.iso.date().describe('First day'),
			to: z.iso.date().describe('Last day'),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'organic'])
				.optional()
				.describe('Kind of media_source. facebook adds ad set and ad columns'),
			attribution_touch_type: z
				.enum(['impression'])
				.optional()
				.describe('Give impression for view-through attribution'),
			reattr: z
				.enum(['True'])
				.optional()
				.describe(
					'Give True for retargeting campaigns instead of user acquisition',
				),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Time zone in the settings of the app, such as Europe/Paris. Without it, times are UTC',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER),
	'reports.daily': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: z.iso.date().describe('First day'),
			to: z.iso.date().describe('Last day'),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'organic'])
				.optional()
				.describe('Kind of media_source. facebook adds ad set and ad columns'),
			attribution_touch_type: z
				.enum(['impression'])
				.optional()
				.describe('Give impression for view-through attribution'),
			reattr: z
				.enum(['True'])
				.optional()
				.describe(
					'Give True for retargeting campaigns instead of user acquisition',
				),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Time zone in the settings of the app, such as Europe/Paris. Without it, times are UTC',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER),
	'reports.geo': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: z.iso.date().describe('First day'),
			to: z.iso.date().describe('Last day'),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'organic'])
				.optional()
				.describe('Kind of media_source. facebook adds ad set and ad columns'),
			attribution_touch_type: z
				.enum(['impression'])
				.optional()
				.describe('Give impression for view-through attribution'),
			reattr: z
				.enum(['True'])
				.optional()
				.describe(
					'Give True for retargeting campaigns instead of user acquisition',
				),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Time zone in the settings of the app, such as Europe/Paris. Without it, times are UTC',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER),
	'reports.geoDaily': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			from: z.iso.date().describe('First day'),
			to: z.iso.date().describe('Last day'),
			media_source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'One media source. Needs category too: facebook for facebook, standard for all others',
				),
			category: z
				.enum(['standard', 'facebook', 'organic'])
				.optional()
				.describe('Kind of media_source. facebook adds ad set and ad columns'),
			attribution_touch_type: z
				.enum(['impression'])
				.optional()
				.describe('Give impression for view-through attribution'),
			reattr: z
				.enum(['True'])
				.optional()
				.describe(
					'Give True for retargeting campaigns instead of user acquisition',
				),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Time zone in the settings of the app, such as Europe/Paris. Without it, times are UTC',
				),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(together, TOGETHER),
	'reports.master': z
		.strictObject({
			app_ids: z
				.array(z.string().min(1))
				.min(1)
				.max(100)
				.describe('App IDs, from apps.list, or ["all"]'),
			from: z.iso.date().describe('First day'),
			to: z.iso.date().describe('Last day'),
			groupings: z
				.array(
					z.enum([
						'app_id',
						'pid',
						'af_prt',
						'c',
						'af_adset',
						'af_ad',
						'af_channel',
						'af_siteid',
						'af_keywords',
						'is_primary',
						'af_c_id',
						'af_adset_id',
						'af_ad_id',
						'install_time',
						'attributed_touch_type',
						'geo',
					]),
				)
				.min(1)
				.max(16)
				.describe(
					'What each row stands for. pid is the media source and c the campaign',
				),
			kpis: z
				.array(z.string())
				.min(1)
				.max(100)
				.describe(
					'Figures, such as impressions, clicks, installs, sessions, cost, revenue, roi, average_ecpi, uninstalls, retention_day_7, event_counter_af_purchase or activity_average_dau',
				),
			pid: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe('Only these media sources'),
			c: z.string().min(1).optional().describe('Only this campaign'),
			af_prt: z.string().min(1).optional().describe('Only this agency'),
			af_channel: z.string().min(1).optional().describe('Only this channel'),
			af_siteid: z
				.string()
				.min(1)
				.optional()
				.describe('Only this publisher ID'),
			geo: z.string().min(1).optional().describe('Only this country code'),
			currency: z
				.enum(['preferred', 'USD'])
				.optional()
				.describe('preferred gives the currency of the app'),
			timezone: z
				.enum(['preferred'])
				.optional()
				.describe('Give preferred for the time zone of the app'),
			format: z.literal('json').optional().describe('Always json'),
		})
		.refine((value) => ordered(value.from, value.to), ORDER)
		.refine(
			(value) =>
				Date.parse(value.to) - Date.parse(value.from) <= 30 * 86_400_000,
			'One report covers 31 days at most',
		),
	'reports.lastMasterUpdate': z.strictObject({}),
	'reports.cohort': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			cohort_type: z
				.enum(['user_acquisition', 'retargeting', 'unified'])
				.describe('unified counts an event for retargeting when both apply'),
			from: stamp().describe(
				'First day, up to 720 days ago. With granularity hour also a time, as 2026-12-01 21:45',
			),
			to: stamp().describe('Last day'),
			kpis: z
				.array(z.string())
				.min(1)
				.max(50)
				.describe(
					'Figures: users, ecpi, cost, revenue, roas, roi, sessions, uninstalls, or event_name',
				),
			aggregation_type: z
				.enum(['cumulative', 'on_day'])
				.describe('cumulative adds each day to the ones before'),
			groupings: z
				.array(
					z.enum([
						'af_ad',
						'af_ad_id',
						'c',
						'af_c_id',
						'af_channel',
						'pid',
						'af_sub1',
						'af_keywords',
						'af_prt',
						'cohort_type',
						'site_id',
						'attributed_touch_type',
						'af_adset',
						'af_adset_id',
						'geo',
						'date',
					]),
				)
				.min(1)
				.max(16)
				.describe(
					'What each row stands for. pid is the media source and c the campaign',
				),
			min_cohort_size: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Leave out groups with fewer users'),
			granularity: z
				.enum(['day', 'hour'])
				.optional()
				.describe('hour works for the last 72 hours'),
			partial_data: z
				.boolean()
				.optional()
				.describe(
					'Also give days that are not complete yet. Only with cumulative',
				),
			filters: z
				.strictObject({
					af_ad: z.array(z.string()).min(1).max(100).optional(),
					af_ad_id: z.array(id).min(1).max(100).optional(),
					c: z.array(z.string()).min(1).max(100).optional(),
					af_c_id: z.array(id).min(1).max(100).optional(),
					af_channel: z.array(z.string()).min(1).max(100).optional(),
					pid: z.array(z.string()).min(1).max(100).optional(),
					af_sub1: z.array(z.string()).min(1).max(100).optional(),
					af_keywords: z.array(z.string()).min(1).max(100).optional(),
					af_prt: z.array(z.string()).min(1).max(100).optional(),
					site_id: z.array(id).min(1).max(100).optional(),
					af_adset: z.array(z.string()).min(1).max(100).optional(),
					af_adset_id: z.array(id).min(1).max(100).optional(),
					geo: z
						.array(z.string().regex(/^[A-Z]{2}$/))
						.min(1)
						.max(100)
						.optional()
						.describe('Two-letter country codes'),
					cohort_type: z
						.array(z.enum(['user_acquisition', 'retargeting', 'unified']))
						.min(1)
						.optional(),
					revenue_type: z
						.array(z.enum(['regular', 'ad_monetization']))
						.min(1)
						.optional(),
					attributed_touch_type: z
						.array(z.enum(['click', 'impression', 'TV', 'pre-installed']))
						.min(1)
						.optional(),
					period: z.number().int().min(0).max(720).optional(),
				})
				.optional()
				.describe('Only these values'),
			preferred_currency: z
				.boolean()
				.optional()
				.describe('Currency of the app instead of USD'),
			preferred_timezone: z
				.boolean()
				.optional()
				.describe('Time zone of the app instead of UTC'),
			per_user: z
				.boolean()
				.optional()
				.describe('Divide by the number of users'),
		})
		.refine((value) => ordered(value.from, value.to), ORDER),
	'skan.getPerformance': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			start_date: z.iso.date().describe('First day'),
			end_date: z.iso.date().describe('Last day'),
			date_type: z
				.enum(['install', 'arrival'])
				.optional()
				.describe(
					'Whether the days are those of the install or of the postback',
				),
			view_type: z.enum(['acquisition', 'retargeting', 'unified']).optional(),
			modeled_conversion_values: z
				.boolean()
				.optional()
				.describe('Add values AppsFlyer estimated'),
		})
		.refine((value) => ordered(value.start_date, value.end_date), ORDER),
	'skan.getPostbacks': z
		.strictObject({
			app_id: segment.describe(
				'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
			),
			start_date: z.iso.date().describe('First day'),
			end_date: z.iso.date().describe('Last day'),
			ad_network_name: z
				.string()
				.min(1)
				.optional()
				.describe('One media source'),
			geo: z
				.string()
				.regex(/^[A-Z]{2}$/)
				.optional()
				.describe('One country code'),
			skad_redownload: z
				.boolean()
				.optional()
				.describe('Only downloads by people who had the app before'),
			skad_source_app_id: id.optional().describe('One app the ad ran in'),
			ad_network_campaign_id: id
				.optional()
				.describe('Campaign ID of the ad network'),
			modeled_conversion_values: z
				.boolean()
				.optional()
				.describe('Fill the count with values AppsFlyer estimated'),
		})
		.refine((value) => ordered(value.start_date, value.end_date), ORDER),
	'skan.exportConversionSchema': z.strictObject({
		app_id: segment.describe(
			'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
		),
	}),
	'skan.getConversionSchema': z.strictObject({
		app_id: segment.describe(
			'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
		),
	}),
	'skan.copyConversionSchema': z.strictObject({
		from_app_id: segment.describe('App to copy from'),
		to_app_id: segment.describe('App to copy to'),
	}),
	'skan.listPartnerSchemas': z.strictObject({
		app_id: z
			.array(id)
			.min(1)
			.max(100)
			.optional()
			.describe(
				'iOS apps, such as id123456789. Without them, all apps this account can reach',
			),
	}),
	'skan.listPartnerSchemasV4': z.strictObject({
		app_id: z
			.array(id)
			.min(1)
			.max(100)
			.optional()
			.describe(
				'iOS apps, such as id123456789. Without them, all apps this account can reach',
			),
	}),
	'links.create': z.strictObject({
		onelink_id: segment.describe(
			'ID of the OneLink template, from the OneLink page in AppsFlyer',
		),
		shortlink_id: z
			.string()
			.regex(/^[\w-]{1,50}$/)
			.optional()
			.describe(
				'Last part of the link. Without it, AppsFlyer picks one. One that is in use is refused',
			),
		ttl: lifetime()
			.optional()
			.describe(
				'How long the link works, up to 730d, such as 10m, 20h or 14d. A number alone counts days. Each click or update starts the time again. Without it, 31 days',
			),
		brand_domain: z
			.string()
			.min(1)
			.optional()
			.describe('Branded domain of the template'),
		data: z
			.record(z.string().min(1), z.union([z.string(), z.number(), z.boolean()]))
			.refine(
				(value) => String(value.pid ?? '').length > 0,
				'Give pid, the media source',
			)
			.describe(
				'Parameters of the link, up to 3000 characters. pid, the media source, is needed; others are c for the campaign, af_dp, af_web_dp, deep_link_value and af_sub1',
			),
	}),
	'links.get': z.strictObject({
		onelink_id: segment.describe(
			'ID of the OneLink template, from the OneLink page in AppsFlyer',
		),
		shortlink_id: segment.describe(
			'Last part of the short link: qwer9876 in myapp.onelink.me/abc123/qwer9876',
		),
	}),
	'links.update': z.strictObject({
		onelink_id: segment.describe(
			'ID of the OneLink template, from the OneLink page in AppsFlyer',
		),
		shortlink_id: segment.describe(
			'Last part of the short link: qwer9876 in myapp.onelink.me/abc123/qwer9876',
		),
		ttl: lifetime().describe(
			'How long the link works, up to 730d, such as 10m, 20h or 14d. A number alone counts days. Each click or update starts the time again',
		),
		brand_domain: z
			.string()
			.min(1)
			.optional()
			.describe('Branded domain of the template'),
		data: z
			.record(z.string().min(1), z.union([z.string(), z.number(), z.boolean()]))
			.refine(
				(value) => String(value.pid ?? '').length > 0,
				'Give pid, the media source',
			)
			.describe(
				'Parameters of the link, up to 3000 characters. pid, the media source, is needed; others are c for the campaign, af_dp, af_web_dp, deep_link_value and af_sub1',
			),
	}),
	'links.delete': z.strictObject({
		onelink_id: segment.describe(
			'ID of the OneLink template, from the OneLink page in AppsFlyer',
		),
		shortlink_id: segment.describe(
			'Last part of the short link: qwer9876 in myapp.onelink.me/abc123/qwer9876',
		),
	}),
	'links.getQrCode': z.strictObject({
		onelink_id: segment.describe(
			'ID of the OneLink template, from the OneLink page in AppsFlyer',
		),
		shortlink_id: segment.describe(
			'Last part of the short link: qwer9876 in myapp.onelink.me/abc123/qwer9876',
		),
		size: z
			.number()
			.int()
			.min(1)
			.max(3000)
			.optional()
			.describe('Width and height in pixels. Without it, 300'),
		format: z.enum(['png', 'jpg', 'jpeg']).optional(),
		brand_domain: z
			.string()
			.min(1)
			.optional()
			.describe('Branded domain of the template'),
		margin: z.boolean().optional().describe('Leave a white border'),
	}),
	'links.getQuota': z.strictObject({
		account_id: segment.describe(
			'Account ID, from the account profile in AppsFlyer',
		),
	}),
	'events.sendInApp': z
		.strictObject({
			app_id: segment
				.refine(
					(value) => !/^\d+$/.test(String(value)),
					'An iOS app ID starts with id, such as id123456789. AppsFlyer drops the event without it',
				)
				.describe(
					'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
				),
			appsflyer_id: id.describe('ID AppsFlyer gave this install'),
			eventName: z.string().min(1).describe('Name of the event'),
			eventValue: z
				.record(z.string(), z.json())
				.describe(
					'Details, such as af_revenue and af_content_id. Give {} for none. af_revenue is a plain number such as 6.72, negative for a refund, and needs eventCurrency',
				),
			eventCurrency: z
				.string()
				.regex(/^[A-Z]{3}$/)
				.optional()
				.describe('Currency of the revenue'),
			eventTime: moment()
				.optional()
				.describe(
					'When it happened, in UTC, as 2026-12-01 21:45:23 or with .123 for milliseconds. Without it, now. An event that arrives after 02:00 UTC of the next day counts at the time it arrives',
				),
			customer_user_id: id.optional().describe('Your own ID of the user'),
			ip: z.ipv4().optional().describe('IP address of the device'),
			advertising_id: id.optional().describe('Google advertising ID'),
			oaid: z.string().optional(),
			amazon_aid: z.string().optional(),
			imei: z.string().optional(),
			idfa: z.string().optional(),
			idfv: z.string().optional(),
			att: z
				.number()
				.int()
				.min(0)
				.max(3)
				.optional()
				.describe('App Tracking Transparency answer on iOS'),
			bundleIdentifier: z
				.string()
				.min(1)
				.optional()
				.describe('Bundle ID of the app'),
			app_version_name: z.string().optional(),
			app_store: z.string().optional(),
			os: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Version of the operating system. AppsFlyer asks for it on iOS 14.5 and later',
				),
			ua: z.string().optional(),
			aie: z
				.boolean()
				.optional()
				.describe('The user allows the use of the advertising ID'),
			email_hashed: z
				.string()
				.regex(/^[a-f0-9]{64}$/)
				.optional()
				.describe('Email address, as a SHA-256 hash in small letters'),
			phone_number_hashed: z
				.string()
				.regex(/^[a-f0-9]{64}$/)
				.optional()
				.describe('Phone number, as a SHA-256 hash in small letters'),
			phone_number_e164_hashed: z
				.string()
				.regex(/^[a-f0-9]{64}$/)
				.optional()
				.describe(
					'Phone number with + and country code, as a SHA-256 hash in small letters',
				),
			first_name_hashed: z
				.string()
				.regex(/^[a-f0-9]{64}$/)
				.optional()
				.describe('First name, as a SHA-256 hash in small letters'),
			last_name_hashed: z
				.string()
				.regex(/^[a-f0-9]{64}$/)
				.optional()
				.describe('Last name, as a SHA-256 hash in small letters'),
			fb_login_id: id.optional(),
			sharing_filter: z
				.array(z.string())
				.min(1)
				.max(100)
				.optional()
				.describe('Ad partners that must not get this event, or ["all"]'),
			custom_data: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Values of your own. They show as custom_data in the raw data',
				),
			consent_data: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Consent of the user as the AppsFlyer documentation writes it',
				),
		})
		.refine(
			(value) =>
				value.eventValue.af_revenue === undefined ||
				value.eventCurrency !== undefined,
			'Give eventCurrency with af_revenue',
		),
	'events.sendFirstOpen': z.strictObject({
		platform: z
			.enum([
				'roku',
				'smartcast',
				'tizen',
				'webos',
				'playstation',
				'vidaa',
				'steam',
				'quest',
				'battlenet',
				'epic',
				'switch',
				'xbox',
				'nativepc',
				'vega',
			])
			.describe('Platform of the device'),
		app_id: segment.describe(
			'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
		),
		timestamp: recent()
			.optional()
			.describe(
				'Unix time in milliseconds, at most 96 hours ago. Without it, now',
			),
		request_id: id.optional().describe('Your own ID of this request'),
		ip: z.ipv4().describe('IP address of the device'),
		device_ids: z
			.array(
				z.strictObject({
					type: z.enum([
						'custom',
						'rida',
						'vida',
						'tifa',
						'lgudid',
						'vidaaid',
						'steamid',
						'epicid',
						'psid',
						'vegaid',
					]),
					value: z.string().min(1),
				}),
			)
			.min(1)
			.max(20)
			.describe('IDs of the device'),
		user_agent: z.string().min(1).optional(),
		device_os_version: z.string().min(1).optional(),
		device_model: z.string().min(1).optional(),
		limit_ad_tracking: z
			.boolean()
			.optional()
			.describe('The user limits ad tracking'),
		customer_user_id: id.optional().describe('Your own ID of the user'),
		app_version: z.string().min(1).optional(),
		sharing_filter: z
			.array(z.string())
			.min(1)
			.max(100)
			.optional()
			.describe('Ad partners that must not get this event, or ["all"]'),
	}),
	'events.sendSession': z.strictObject({
		platform: z
			.enum([
				'roku',
				'smartcast',
				'tizen',
				'webos',
				'playstation',
				'vidaa',
				'steam',
				'quest',
				'battlenet',
				'epic',
				'switch',
				'xbox',
				'nativepc',
				'vega',
			])
			.describe('Platform of the device'),
		app_id: segment.describe(
			'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
		),
		timestamp: recent()
			.optional()
			.describe(
				'Unix time in milliseconds, at most 96 hours ago. Without it, now',
			),
		request_id: id.optional().describe('Your own ID of this request'),
		ip: z.ipv4().describe('IP address of the device'),
		device_ids: z
			.array(
				z.strictObject({
					type: z.enum([
						'custom',
						'rida',
						'vida',
						'tifa',
						'lgudid',
						'vidaaid',
						'steamid',
						'epicid',
						'psid',
						'vegaid',
					]),
					value: z.string().min(1),
				}),
			)
			.min(1)
			.max(20)
			.describe('IDs of the device'),
		user_agent: z.string().min(1).optional(),
		device_os_version: z.string().min(1).optional(),
		device_model: z.string().min(1),
		limit_ad_tracking: z
			.boolean()
			.optional()
			.describe('The user limits ad tracking'),
		customer_user_id: id.optional().describe('Your own ID of the user'),
		app_version: z.string().min(1).optional(),
		sharing_filter: z
			.array(z.string())
			.min(1)
			.max(100)
			.optional()
			.describe('Ad partners that must not get this event, or ["all"]'),
	}),
	'events.sendDeviceEvent': z.strictObject({
		platform: z
			.enum([
				'roku',
				'smartcast',
				'tizen',
				'webos',
				'playstation',
				'vidaa',
				'steam',
				'quest',
				'battlenet',
				'epic',
				'switch',
				'xbox',
				'nativepc',
				'vega',
			])
			.describe('Platform of the device'),
		app_id: segment.describe(
			'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
		),
		timestamp: recent()
			.optional()
			.describe(
				'Unix time in milliseconds, at most 96 hours ago. Without it, now',
			),
		request_id: id.optional().describe('Your own ID of this request'),
		ip: z.ipv4().describe('IP address of the device'),
		device_ids: z
			.array(
				z.strictObject({
					type: z.enum([
						'custom',
						'rida',
						'vida',
						'tifa',
						'lgudid',
						'vidaaid',
						'steamid',
						'epicid',
						'psid',
						'vegaid',
					]),
					value: z.string().min(1),
				}),
			)
			.min(1)
			.max(20)
			.describe('IDs of the device'),
		user_agent: z.string().min(1).optional(),
		device_os_version: z.string().min(1).optional(),
		device_model: z.string().min(1).optional(),
		limit_ad_tracking: z
			.boolean()
			.optional()
			.describe('The user limits ad tracking'),
		customer_user_id: id.optional().describe('Your own ID of the user'),
		app_version: z.string().min(1).optional(),
		sharing_filter: z
			.array(z.string())
			.min(1)
			.max(100)
			.optional()
			.describe('Ad partners that must not get this event, or ["all"]'),
		event_name: z.string().min(1).describe('Name of the event'),
		event_parameters: z
			.strictObject({
				af_revenue: z.number().optional(),
				af_currency: z
					.string()
					.regex(/^[A-Z]{3}$/)
					.optional(),
			})
			.refine(
				(value) =>
					value.af_revenue === undefined || value.af_currency !== undefined,
				'Give af_currency with af_revenue',
			)
			.optional()
			.describe('Revenue as a plain number, and its currency'),
		event_custom_parameters: z
			.record(z.string(), z.json())
			.optional()
			.describe('Values of your own'),
	}),
	'events.getInstallData': z.strictObject({
		app_id: segment.describe(
			'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
		),
		device_id: id.describe('AppsFlyer ID of the install'),
	}),
	'pushApi.get': z.strictObject({
		app_id: segment.describe(
			'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
		),
	}),
	'pushApi.update': z.strictObject({
		app_id: segment.describe(
			'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
		),
		endpoints: z
			.array(
				z.strictObject({
					method: z.enum(['GET', 'POST']),
					url: z.url({ protocol: /^https?$/ }),
					event_types: z
						.array(
							z.enum([
								'install',
								'organic-install',
								'install-in-app-event',
								'organic-install-in-app-event',
								're-engagement',
								're-attribution',
								're-engagement-in-app-event',
								're-attribution-in-app-event',
								'reinstall',
								'organic-reinstall',
								're-download',
								'in-app-event',
								'postback',
								'postbacks-copy',
							]),
						)
						.min(1),
					selected_fields: z
						.union([
							z.enum(['all', 'default']),
							z.array(z.string().min(1)).min(1),
						])
						.optional(),
					selected_inapps: z
						.union([z.literal('all'), z.array(z.string().min(1)).min(1)])
						.optional(),
					enabled: z.boolean(),
					attributing_entity: z.enum(['appsflyer', 'skadnetwork']),
				}),
			)
			.min(1)
			.max(50)
			.describe(
				'All addresses with their events. selected_fields is all, default or names from pushApi.listFields; selected_inapps is all or event names',
			),
	}),
	'pushApi.testUrl': z.strictObject({
		url: z.url({ protocol: /^https?$/ }).describe('Address to test'),
		method: z.enum(['POST', 'GET']),
	}),
	'pushApi.listEventTypes': z.strictObject({
		attributing_entity: z
			.enum(['appsflyer', 'skadnetwork'])
			.describe('appsflyer, or skadnetwork for iOS postbacks'),
	}),
	'pushApi.listFields': z.strictObject({
		platform: z.enum(['android', 'ios', 'windowsphone']).describe('Platform'),
	}),
	'pushApi.deleteToken': z.strictObject({
		app_id: segment.describe(
			'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
		),
	}),
	'integrations.list': z.strictObject({}),
	'integrations.getSettings': z.strictObject({
		app_id: segment.describe(
			'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
		),
	}),
	'integrations.getRequiredSettings': z.strictObject({
		pid: segment.describe('Partner ID in AppsFlyer, such as facebook_int'),
		platform: z
			.enum(['ios', 'android', 'roku', 'windowsphone'])
			.describe('Platform'),
	}),
	'integrations.copy': z.strictObject({
		pid: z.string().min(1).describe('Partner ID in AppsFlyer'),
		copy_from_app_id: id.describe('App to copy from'),
		copy_to_app_id: id.describe('App to copy to'),
		general_params: z
			.record(z.string(), z.json())
			.optional()
			.describe('Settings that differ, from integrations.getRequiredSettings'),
		in_app_postbacks_params: z
			.record(z.string(), z.json())
			.optional()
			.describe('Event settings that differ'),
		mact_tos_accepted: z
			.boolean()
			.optional()
			.describe(
				'The user accepted the terms of the partner. Set it only when they said so',
			),
	}),
	'adRevenue.listIntegrations': z.strictObject({
		app_ids: z
			.array(z.string().regex(/^[^,\\/]+$/))
			.min(1)
			.max(100)
			.describe('App IDs, from apps.list, or ["all"]'),
	}),
	'adRevenue.deleteIntegrations': z.strictObject({
		app_ids: z
			.array(z.string().regex(/^(?!all$)[^,\\/]+$/i, 'Name each app'))
			.min(1)
			.max(100)
			.describe('App IDs, from apps.list'),
		network: z
			.array(
				z.enum([
					'ironsource',
					'applovinmax',
					'fyber',
					'topon',
					'toponpte',
					'tradplus',
					'admost',
					'appodeal',
					'chartboost',
					'custom_mediation',
					'tapjoy',
					'odeeo',
					'yandex',
					'googleadmob',
					'applovin',
					'vungle',
					'mintegral',
					'bytedance',
					'bytedanceglobal',
					'unityads',
				]),
			)
			.min(1)
			.max(20)
			.describe('Networks to stop'),
	}),
	'adRevenue.deleteAllIntegrations': z.strictObject({
		app_ids: z
			.array(z.string().regex(/^(?!all$)[^,\\/]+$/i, 'Name each app'))
			.min(1)
			.max(100)
			.describe('App IDs, from apps.list'),
	}),
	'netRevenue.listCommissionRates': z.strictObject({
		app_ids: z
			.array(z.string().regex(/^[^,\\/]+$/))
			.min(1)
			.max(100)
			.describe('App IDs, from apps.list, or ["all"]'),
	}),
	'netRevenue.deleteCommissionRates': z.strictObject({
		app_ids: z
			.array(z.string().regex(/^(?!all$)[^,\\/]+$/i, 'Name each app'))
			.min(1)
			.max(100)
			.describe('App IDs, from apps.list'),
	}),
	'netRevenue.setCommissionRates': z.strictObject({
		rates: z
			.array(
				z.strictObject({
					app_id: z.string().min(1),
					store_commission_rate: z.number().min(1).max(30),
					store_commission_reason: z.enum([
						'apple_sbp',
						'google_15pct_tier_first_1m',
						'google_media_experience',
						'other',
					]),
				}),
			)
			.min(1)
			.max(100)
			.describe(
				'One entry per app. The rate is a percentage from 1 to 30; apple_sbp is the App Store Small Business Program',
			),
	}),
	'netRevenue.listTaxRates': z.strictObject({
		app_id: segment.describe(
			'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
		),
		tax_name: z
			.string()
			.min(1)
			.optional()
			.describe('Name of the tax on the invoice'),
		tax_rate: z
			.number()
			.min(0)
			.max(100)
			.optional()
			.describe('Percentage, up to 4 decimal places'),
		country: z
			.string()
			.regex(/^[A-Z]{2}$/)
			.optional()
			.describe('Country code'),
		subdivision: z.string().min(1).optional().describe('Region code'),
		postal_code: z.string().min(1).optional(),
		tax_exclusive: z
			.boolean()
			.optional()
			.describe('The tax comes on top of the price'),
		deduction_order: z
			.number()
			.int()
			.min(0)
			.max(2)
			.optional()
			.describe('Order in which it is taken off: 0, 1 or 2'),
	}),
	'netRevenue.createTaxRates': z.strictObject({
		app_id: segment.describe(
			'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
		),
		taxes: z
			.array(
				z.strictObject({
					tax_name: z.string().min(1),
					tax_rate: z.number().min(0).max(100),
					country: z.string().regex(/^[A-Z]{2}$/),
					subdivision: z.string().min(1).optional(),
					postal_code: z.string().min(1).optional(),
					tax_exclusive: z.boolean().optional(),
					deduction_order: z.number().int().min(0).max(2).optional(),
				}),
			)
			.min(1)
			.max(500)
			.describe(
				'One entry per tax. country is a two-letter code and subdivision a code such as US-CA. deduction_order 1 takes the tax off first, 2 takes both off the whole amount',
			),
	}),
	'costs.upload': z.strictObject({
		app_id: segment.describe(
			'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
		),
		costs: z
			.array(
				z
					.strictObject({
						date: z.iso.date(),
						app_id: z.string().min(1),
						media_source: z.string().min(1).max(50),
						campaign_id: z.string().min(1).max(24),
						campaign_name: z.string().max(100),
						adset_id: z.string().max(24).optional(),
						adset_name: z.string().max(100).optional(),
						ad_id: z.string().max(24).optional(),
						ad_name: z.string().max(100).optional(),
						site_id: z.string().max(24).optional(),
						af_prt: z.string().max(50).optional(),
						geo: z
							.string()
							.regex(/^[A-Z]{2}$/)
							.optional(),
						currency: z.string().regex(/^[A-Z]{3}$/),
						spend: z.number().min(0),
						channel: z.string().max(20).optional(),
						keywords: z.string().max(100).optional(),
					})
					.refine(
						(row) =>
							(!row.adset_name || row.adset_id) && (!row.ad_name || row.ad_id),
						'A name of an ad set or ad needs its ID too',
					),
			)
			.min(1)
			.max(1000)
			.describe(
				'One entry per day and campaign, ad set or ad. The IDs, channel and af_prt must be those on the attribution links',
			),
	}),
	'costs.getUpload': z.strictObject({
		app_id: segment.describe(
			'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
		),
		job_id: segment.describe('Job ID, from costs.upload'),
	}),
	'users.list': z.strictObject({}),
	'users.create': z.strictObject({
		users: z
			.array(
				z.strictObject({
					email: z.email(),
					username: z.string().min(1),
					role: z.string().min(1),
					allow_access_to_all_future_apps: z.boolean(),
					app_ids: z.union([
						z.array(z.string().min(1)).min(1),
						z.literal('all'),
					]),
					geos: z
						.array(z.string().regex(/^[A-Z]{2}$/))
						.min(1)
						.optional(),
					media_sources: z.array(z.string().min(1)).min(1).optional(),
					department: z.string().optional(),
				}),
			)
			.min(1)
			.max(20)
			.describe(
				'Up to 20 people. role is a name from users.listRoles. app_ids lists the apps they may see; all stands for every app. Without geos or media_sources they see all of them',
			),
	}),
	'users.listRoles': z.strictObject({}),
	'users.delete': z.strictObject({
		emails: z
			.array(
				z
					.email()
					.refine(
						(value) => !value.includes(','),
						'Give one address per entry',
					),
			)
			.min(1)
			.max(20)
			.describe('Their email addresses, from users.list'),
	}),
	'auditLogs.list': z
		.strictObject({
			limit: z.number().int().min(1).describe('How many to return'),
			offset: z
				.number()
				.int()
				.min(0)
				.describe(
					'How many to skip. Go on by limit until pagination_metadata.total_results is reached',
				),
			from_date: logTime().describe(
				'First day, at most 180 days ago, or a moment such as 2026-12-01T21:45:00',
			),
			to_date: logTime().describe('Last day or moment'),
			services: z
				.array(z.string())
				.min(1)
				.max(50)
				.optional()
				.describe('Only these parts of AppsFlyer'),
		})
		.refine((value) => ordered(value.from_date, value.to_date), ORDER),
	'audiences.list': z.strictObject({}),
	'audiences.listPartners': z.strictObject({}),
	'audiences.listSplitPartners': z.strictObject({}),
	'audiences.getPartners': z.strictObject({
		audience_id: segment.describe(
			'Audience ID, from audiences.list or audiences.create',
		),
	}),
	'audiences.setPartners': z
		.strictObject({
			audience_id: segment.describe(
				'Audience ID, from audiences.list or audiences.create',
			),
			connections: z
				.array(
					z.strictObject({
						integration_id: z.union([
							z.number().int(),
							z.literal('control_group'),
						]),
						split_ratio: z.number().int().min(1).max(100).optional(),
					}),
				)
				.min(1)
				.max(115)
				.describe(
					'All partners that get it. integration_id is from audiences.listPartners, or control_group for people who get no ads. split_ratio is a percentage; the ratios add up to 100',
				),
		})
		.refine(
			shared,
			'Give split_ratio for every connection, 100 in total, or for none',
		),
	'audiences.removeAllPartners': z.strictObject({
		audience_id: segment.describe(
			'Audience ID, from audiences.list or audiences.create',
		),
	}),
	'audiences.getSplitPartners': z.strictObject({
		audience_id: segment.describe(
			'Audience ID, from audiences.list or audiences.create',
		),
	}),
	'audiences.setSplitPartners': z.strictObject({
		audience_id: segment.describe(
			'Audience ID, from audiences.list or audiences.create',
		),
		connections: z
			.array(z.strictObject({ integration_id: z.number().int() }))
			.min(1)
			.max(115)
			.describe(
				'Connections, from audiences.listSplitPartners. Shares are set with audiences.setPartners',
			),
	}),
	'audiences.create': z.strictObject({
		audience_name: z
			.string()
			.min(1)
			.describe('Name. One that exists is refused'),
		platform: z.enum(['android', 'ios']),
	}),
	'audiences.uploadNow': z.strictObject({
		audience_id: segment.describe(
			'Audience ID, from audiences.list or audiences.create',
		),
	}),
	'audiences.pause': z.strictObject({
		audience_ids: z
			.array(id)
			.min(1)
			.max(100)
			.describe('Audience IDs, from audiences.list'),
	}),
	'audiences.addPeople': z.strictObject({
		import_key: z
			.string()
			.min(1)
			.describe(
				'Import key of the audience, from audiences.create or its page in AppsFlyer',
			),
		platform: z.enum(['android', 'ios']),
		devices: z
			.array(
				z
					.strictObject({
						app_id: z.string().min(1),
						gaid: z.string().optional(),
						idfa: z.string().optional(),
						idfv: z.string().optional(),
						oaid: z.string().optional(),
						imei: z.string().optional(),
						cuid: z.string().optional(),
						emails: z.string().optional(),
						phone: z.string().optional(),
						phone_e164: z.string().optional(),
						braze_id: z.string().optional(),
						amplitude_id: z.string().optional(),
						ad_user_data_enabled: z.enum(['true', 'false']).optional(),
						ad_personalization_enabled: z.enum(['true', 'false']).optional(),
					})
					.refine(
						(value) =>
							Boolean(
								value.gaid ||
									value.idfa ||
									value.idfv ||
									value.oaid ||
									value.imei ||
									value.cuid ||
									value.braze_id ||
									value.amplitude_id,
							),
						'Give at least one ID of the person',
					),
			)
			.min(1)
			.max(10000)
			.describe(
				'Up to 10,000 people: the app and an ID each, such as gaid, idfa or cuid, your own user ID. ad_user_data_enabled and ad_personalization_enabled carry the consent of the person to Google, only for audiences that are sent as they are. Left out, Google gets Unspecified and is likely to leave out people in the EEA',
			),
	}),
	'audiences.removePeople': z.strictObject({
		import_key: z
			.string()
			.min(1)
			.describe(
				'Import key of the audience, from audiences.create or its page in AppsFlyer',
			),
		platform: z.enum(['android', 'ios']),
		devices: z
			.array(
				z
					.strictObject({
						app_id: z.string().min(1),
						gaid: z.string().optional(),
						idfa: z.string().optional(),
						idfv: z.string().optional(),
						oaid: z.string().optional(),
						imei: z.string().optional(),
						cuid: z.string().optional(),
						emails: z.string().optional(),
						phone: z.string().optional(),
						phone_e164: z.string().optional(),
						braze_id: z.string().optional(),
						amplitude_id: z.string().optional(),
						ad_user_data_enabled: z.enum(['true', 'false']).optional(),
						ad_personalization_enabled: z.enum(['true', 'false']).optional(),
					})
					.refine(
						(value) =>
							Boolean(
								value.gaid ||
									value.idfa ||
									value.idfv ||
									value.oaid ||
									value.imei ||
									value.cuid ||
									value.braze_id ||
									value.amplitude_id,
							),
						'Give at least one ID of the person',
					),
			)
			.min(1)
			.max(10000)
			.describe(
				'Up to 10,000 people: the app and an ID each, such as gaid, idfa or cuid, your own user ID. ad_user_data_enabled and ad_personalization_enabled carry the consent of the person to Google, only for audiences that are sent as they are. Left out, Google gets Unspecified and is likely to leave out people in the EEA',
			),
	}),
	'audiences.replacePeople': z.strictObject({
		import_key: z
			.string()
			.min(1)
			.describe(
				'Import key of the audience, from audiences.create or its page in AppsFlyer',
			),
		platform: z.enum(['android', 'ios']),
		devices: z
			.array(
				z
					.strictObject({
						app_id: z.string().min(1),
						gaid: z.string().optional(),
						idfa: z.string().optional(),
						idfv: z.string().optional(),
						oaid: z.string().optional(),
						imei: z.string().optional(),
						cuid: z.string().optional(),
						emails: z.string().optional(),
						phone: z.string().optional(),
						phone_e164: z.string().optional(),
						braze_id: z.string().optional(),
						amplitude_id: z.string().optional(),
						ad_user_data_enabled: z.enum(['true', 'false']).optional(),
						ad_personalization_enabled: z.enum(['true', 'false']).optional(),
					})
					.refine(
						(value) =>
							Boolean(
								value.gaid ||
									value.idfa ||
									value.idfv ||
									value.oaid ||
									value.imei ||
									value.cuid ||
									value.braze_id ||
									value.amplitude_id,
							),
						'Give at least one ID of the person',
					),
			)
			.min(1)
			.max(10000)
			.describe(
				'Up to 10,000 people: the app and an ID each, such as gaid, idfa or cuid, your own user ID. ad_user_data_enabled and ad_personalization_enabled carry the consent of the person to Google, only for audiences that are sent as they are. Left out, Google gets Unspecified and is likely to leave out people in the EEA',
			),
	}),
	'audiences.addIdentifiers': z.strictObject({
		app_id: segment.describe(
			'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
		),
		key_type: z
			.enum(['idfa', 'gaid', 'idfv', 'customer_user_id', 'imei', 'oaid'])
			.describe('Kind of ID in key_value'),
		data: z
			.array(
				z.strictObject({
					key_value: z.string().min(1),
					identifiers: z.strictObject({
						hashed_emails: z
							.array(z.string().regex(/^[a-f0-9]{64}$/))
							.min(1)
							.max(2)
							.optional(),
						phone_number_sha256: z
							.string()
							.regex(/^[a-f0-9]{64}$/)
							.optional(),
						phone_number_e164_sha256: z
							.string()
							.regex(/^[a-f0-9]{64}$/)
							.optional(),
					}),
				}),
			)
			.min(1)
			.max(1000)
			.describe('One entry per user, with SHA-256 hashes in small letters'),
	}),
	'audiences.removeIdentifiers': z.strictObject({
		app_id: segment.describe(
			'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
		),
		key_type: z
			.enum(['idfa', 'gaid', 'idfv', 'customer_user_id', 'imei', 'oaid'])
			.describe('Kind of ID in key_value'),
		data: z
			.array(
				z.strictObject({
					key_value: z.string().min(1),
					identifiers: z
						.array(
							z.enum([
								'hashed_emails',
								'phone_number_sha256',
								'phone_number_e164_sha256',
							]),
						)
						.min(1),
				}),
			)
			.min(1)
			.max(1000)
			.describe('One entry per user, with the kinds to remove'),
	}),
	'audiences.setUserAttributes': z.strictObject({
		import_key: z
			.string()
			.min(1)
			.describe('Import key of the user attributes, from AppsFlyer'),
		attributes_values: z
			.array(
				z
					.strictObject({
						device_id: z.string().optional(),
						customer_id: z.string().optional(),
						app_ids: z.array(z.string().min(1)).min(1),
						attributes: z
							.array(
								z.strictObject({
									attribute_key: z.string().min(1),
									attribute_value: z.union([
										z.string(),
										z.number(),
										z.boolean(),
									]),
								}),
							)
							.min(1),
					})
					.refine(
						(value) => Boolean(value.device_id || value.customer_id),
						'Give device_id or customer_id',
					),
			)
			.min(1)
			.max(1000)
			.describe('One entry per user'),
	}),
	'privacy.getSupported': z.strictObject({}),
	'privacy.requestData': z.strictObject({
		subject_request_type: z
			.enum(['access', 'portability', 'rectification'])
			.describe('What the person asked for'),
		subject_request_id: z
			.uuid()
			.describe('New random UUID. It names the request later, so keep it'),
		property_id: id.describe('App ID'),
		platform: z.string().min(1).describe('Platform of the app'),
		subject_identities: z
			.array(
				z.strictObject({
					identity_type: z.enum([
						'ios_advertising_id',
						'android_advertising_id',
						'fire_advertising_id',
						'microsoft_advertising_id',
						'appsflyer_id',
						'customer_user_id',
						'idfv',
					]),
					identity_value: z.string().min(1),
				}),
			)
			.min(1)
			.max(50)
			.describe('IDs of the person whose data it is about'),
		submitted_time: z.iso
			.datetime({ offset: true })
			.describe('When the person asked'),
		requester: z
			.email()
			.optional()
			.describe('Email address of the person who files the request'),
		status_callback_urls: z
			.array(z.url({ protocol: /^https$/ }))
			.min(1)
			.max(5)
			.optional()
			.describe('Addresses AppsFlyer tells when the state changes'),
	}),
	'privacy.requestErasure': z.strictObject({
		subject_request_id: z
			.uuid()
			.describe('New random UUID. It names the request later, so keep it'),
		property_id: id.describe('App ID'),
		platform: z.string().min(1).describe('Platform of the app'),
		subject_identities: z
			.array(
				z.strictObject({
					identity_type: z.enum([
						'ios_advertising_id',
						'android_advertising_id',
						'fire_advertising_id',
						'microsoft_advertising_id',
						'appsflyer_id',
						'customer_user_id',
						'idfv',
					]),
					identity_value: z.string().min(1),
				}),
			)
			.min(1)
			.max(50)
			.describe('IDs of the person whose data it is about'),
		submitted_time: z.iso
			.datetime({ offset: true })
			.describe('When the person asked'),
		requester: z
			.email()
			.optional()
			.describe('Email address of the person who files the request'),
		status_callback_urls: z
			.array(z.url({ protocol: /^https$/ }))
			.min(1)
			.max(5)
			.optional()
			.describe('Addresses AppsFlyer tells when the state changes'),
	}),
	'privacy.getRequest': z.strictObject({
		subject_request_id: segment.describe('ID given when the request was made'),
	}),
	'privacy.cancelRequest': z.strictObject({
		subject_request_id: segment.describe('ID given when the request was made'),
	}),
	'privacy.downloadReport': z.strictObject({
		subject_request_id: segment.describe('ID given when the request was made'),
	}),
	'testDevices.add': z.strictObject({
		app_id: segment.describe(
			'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
		),
		device_id: id.describe('ID of the device'),
		device_id_type: z.enum([
			'IDFA',
			'IDFV',
			'AID',
			'OAID',
			'IMEI',
			'ANDROID ID',
			'FIRE AID',
		]),
		device_name: z.string().min(1).describe('Name to show'),
	}),
	'testDevices.remove': z.strictObject({
		app_id: segment.describe(
			'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
		),
		device_id: segment.describe('ID of the device'),
	}),
	'testDevices.listEvents': z.strictObject({
		app_id: segment.describe(
			'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
		),
		device_id: id.describe('ID of the registered device'),
		start_time: z.iso
			.datetime({ offset: true })
			.describe('First moment, at most two hours ago'),
		end_time: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Last moment'),
	}),
	'clickSigning.getSettings': z.strictObject({}),
	'clickSigning.setMode': z.strictObject({
		signature_version: z
			.enum(['v1', 'v2'])
			.describe('Version of the signature'),
		mode: z
			.enum(['enabled', 'disabled', 'report-only'])
			.describe(
				'report-only counts bad signatures and lets the clicks through',
			),
	}),
	'clickSigning.setCircuitBreaker': z.strictObject({
		status: z.enum(['enabled', 'disabled']),
	}),
	'clickSigning.excludeApp': z.strictObject({
		app_id: segment.describe(
			'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
		),
	}),
	'clickSigning.includeApp': z.strictObject({
		app_id: segment.describe(
			'App ID as AppsFlyer shows it, such as com.example.app, or id123456789 for iOS',
		),
	}),
	'clickSigning.revokeKey': z.strictObject({
		secret_key_id: segment.describe('Key ID, from clickSigning.getSettings'),
	}),
	'clickSigning.testUrl': z.strictObject({
		url: z.url({ protocol: /^https$/ }).describe('Signed click address'),
		signature_version: z.enum(['v2', 'v1']),
	}),
	'clickSigning.getReport': z.strictObject({
		'signature-version': z.enum(['v2', 'v1']),
		'start-date': hour().describe('First hour, as 2026-12-01T10'),
		'end-date': hour().describe('Last hour, as 2026-12-02T10'),
	}),
};

export const appsflyerEndpointOutputSchemas = {
	'apps.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: id.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						name: text.nullish(),
						platform: text.nullish(),
						currency: text.nullish(),
						time_zone: text.nullish(),
						enable_retargetting: flag.nullish(),
					})
					.nullish(),
			}),
		),
		meta: z.looseObject({ total_items: count.nullish() }).nullish(),
		links: z
			.looseObject({
				prev: text.nullish(),
				self: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
	}),
	'apps.create': z.looseObject({
		data: map.nullish(),
		message: text.nullish(),
		error: z
			.looseObject({
				status: count.nullish(),
				message: text.nullish(),
				code: text.nullish(),
				resource: text.nullish(),
				documentation: text.nullish(),
			})
			.nullish(),
	}),
	'apps.updateSettings': z.looseObject({
		data: map.nullish(),
		message: text.nullish(),
		error: z
			.looseObject({
				status: count.nullish(),
				message: text.nullish(),
				code: text.nullish(),
				resource: text.nullish(),
				documentation: text.nullish(),
			})
			.nullish(),
	}),
	'apps.delete': z.looseObject({
		data: map.nullish(),
		message: text.nullish(),
		error: z
			.looseObject({
				status: count.nullish(),
				message: text.nullish(),
				code: text.nullish(),
				resource: text.nullish(),
				documentation: text.nullish(),
			})
			.nullish(),
	}),
	'rawReports.installs': FileOutputSchema,
	'rawReports.inAppEvents': FileOutputSchema,
	'rawReports.uninstalls': FileOutputSchema,
	'rawReports.reinstalls': FileOutputSchema,
	'rawReports.organicInstalls': FileOutputSchema,
	'rawReports.organicInAppEvents': FileOutputSchema,
	'rawReports.organicUninstalls': FileOutputSchema,
	'rawReports.organicReinstalls': FileOutputSchema,
	'rawReports.retargetingConversions': FileOutputSchema,
	'rawReports.retargetingInAppEvents': FileOutputSchema,
	'rawReports.adRevenue': FileOutputSchema,
	'rawReports.organicAdRevenue': FileOutputSchema,
	'rawReports.retargetingAdRevenue': FileOutputSchema,
	'rawReports.blockedInstalls': FileOutputSchema,
	'rawReports.blockedInAppEvents': FileOutputSchema,
	'rawReports.blockedClicks': FileOutputSchema,
	'rawReports.blockedInstallPostbacks': FileOutputSchema,
	'rawReports.fraudulentInstalls': FileOutputSchema,
	'rawReports.fraudulentInAppEvents': FileOutputSchema,
	'rawReports.installPostbacks': FileOutputSchema,
	'rawReports.inAppEventPostbacks': FileOutputSchema,
	'rawReports.retargetingPostbacks': FileOutputSchema,
	'rawReports.retargetingInAppEventPostbacks': FileOutputSchema,
	'reports.partners': FileOutputSchema,
	'reports.partnersDaily': FileOutputSchema,
	'reports.daily': FileOutputSchema,
	'reports.geo': FileOutputSchema,
	'reports.geoDaily': FileOutputSchema,
	'reports.master': open,
	'reports.lastMasterUpdate': text,
	'reports.cohort': FileOutputSchema,
	'skan.getPerformance': FileOutputSchema,
	'skan.getPostbacks': FileOutputSchema,
	'skan.exportConversionSchema': FileOutputSchema,
	'skan.getConversionSchema': open,
	'skan.copyConversionSchema': z.null(),
	'skan.listPartnerSchemas': z.looseObject({ data: open }),
	'skan.listPartnerSchemasV4': z.looseObject({ data: open }),
	'links.create': z.looseObject({ shortlink_url: text }),
	'links.get': z.looseObject({
		payload: map,
		expiry: text.nullish(),
		ttl: count.nullish(),
	}),
	'links.update': z.looseObject({ shortlink_url: text }),
	'links.delete': z.string().regex(/^ok$/i).nullable(),
	'links.getQrCode': z.looseObject({ qr: text }),
	'links.getQuota': z.looseObject({ remaining_api_calls: count }),
	'events.sendInApp': z.string().regex(/^ok$/i).nullable(),
	'events.sendFirstOpen': z.null(),
	'events.sendSession': z.null(),
	'events.sendDeviceEvent': z.null(),
	'events.getInstallData': open,
	'pushApi.get': z.looseObject({ endpoints: z.array(map) }),
	'pushApi.update': told({ request_id: id }).nullable(),
	'pushApi.testUrl': told({
		tested_endpoint_url_http_response: count,
	}).nullable(),
	'pushApi.listEventTypes': z.looseObject({
		event_types: z.array(text),
		request_id: id.nullish(),
	}),
	'pushApi.listFields': z.union([
		z.array(z.string()),
		z.looseObject({ fields: z.array(z.string()) }),
	]),
	'pushApi.deleteToken': told({ request_id: id }).nullable(),
	'integrations.list': z.looseObject({
		account_id: id.nullish(),
		applications: z.array(
			z.looseObject({
				app_id: id.nullish(),
				active_integrations: z
					.array(
						z.looseObject({
							media_source_name: text.nullish(),
							is_integration_active: flag.nullish(),
							is_cost_active: flag.nullish(),
							is_adrevenue_active: flag.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'integrations.getSettings': z.array(
		z.looseObject({
			general_params: map.nullish(),
			in_app_postbacks_params: map.nullish(),
		}),
	),
	'integrations.getRequiredSettings': z.looseObject({
		general_params: map.nullish(),
		in_app_postbacks_params: map.nullish(),
	}),
	'integrations.copy': told({
		general_params: map.nullish(),
		in_app_postbacks_params: map.nullish(),
	}).nullable(),
	'adRevenue.listIntegrations': z.looseObject({
		request_id: id.nullish(),
		result: z.looseObject({
			integrations: z
				.array(
					z.looseObject({
						app_id: id.nullish(),
						integration_type: text.nullish(),
						network: text.nullish(),
						source_event: text.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'adRevenue.deleteIntegrations': z.looseObject({
		deleted: z.array(
			z.looseObject({ app_id: id.nullish(), network: text.nullish() }),
		),
		request_id: id.nullish(),
	}),
	'adRevenue.deleteAllIntegrations': z.looseObject({
		deleted: z.array(
			z.looseObject({ app_id: id.nullish(), network: text.nullish() }),
		),
		request_id: id.nullish(),
	}),
	'netRevenue.listCommissionRates': z.array(
		z.looseObject({
			app_id: id.nullish(),
			store_commission_rate: count.nullish(),
			store_commission_reason: text.nullish(),
		}),
	),
	'netRevenue.deleteCommissionRates': told({
		message: text.nullish(),
		request_id: id.nullish(),
	}).nullable(),
	'netRevenue.setCommissionRates': told({
		message: text.nullish(),
		request_id: id.nullish(),
	}).nullable(),
	'netRevenue.listTaxRates': z.looseObject({ taxes: z.array(map) }),
	'netRevenue.createTaxRates': told({
		message: text.nullish(),
		request_id: id.nullish(),
	}).nullable(),
	'costs.upload': z.looseObject({ job_id: id }),
	'costs.getUpload': z.looseObject({
		app_id: id.nullish(),
		status: text,
		error: z
			.looseObject({
				af_error_code: text.nullish(),
				error_message: text.nullish(),
			})
			.nullish(),
		date_from: text.nullish(),
		date_to: text.nullish(),
		matched_records_percentage: text.nullish(),
		agency: text.nullish(),
	}),
	'users.list': z.looseObject({
		users: z.array(
			z.looseObject({
				username: text.nullish(),
				email: text.nullish(),
				role: text.nullish(),
				apps: open.nullish(),
				media_sources: open.nullish(),
				geos: open.nullish(),
				last_login: text.nullish(),
			}),
		),
	}),
	'users.create': z.looseObject({
		data: z.array(
			z.looseObject({
				user_id: id.nullish(),
				username: text.nullish(),
				pending: flag.nullish(),
				role: open.nullish(),
			}),
		),
	}),
	'users.listRoles': z.looseObject({
		roles: z.array(
			z.looseObject({
				name: text.nullish(),
				type: text.nullish(),
				capabilities: z
					.array(
						z.looseObject({
							section: text.nullish(),
							capabilities: z
								.array(
									z.looseObject({
										name: open.nullish(),
										access_level: open.nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				users: z
					.array(z.looseObject({ email: text.nullish(), name: text.nullish() }))
					.nullish(),
			}),
		),
	}),
	'users.delete': z.null(),
	'auditLogs.list': z.looseObject({
		pagination_metadata: z
			.looseObject({
				total_pages: count.nullish(),
				total_results: count.nullish(),
				current_page: count.nullish(),
			})
			.nullish(),
		pagination_links: z
			.looseObject({ next: text.nullish(), last: text.nullish() })
			.nullish(),
		logs: z.array(
			z.looseObject({
				date_time: text.nullish(),
				entity_type: text.nullish(),
				user: text.nullish(),
				service: text.nullish(),
				action: text.nullish(),
				details: text.nullish(),
			}),
		),
	}),
	'audiences.list': z.looseObject({
		message: z.looseObject({
			results: z
				.array(
					z.looseObject({
						audience_id: id.nullish(),
						name: text.nullish(),
						updating_user: text.nullish(),
						audience_last_upload_status: text.nullish(),
						audience_last_upload_time: text.nullish(),
						audience_size: count.nullish(),
						audience_upload_size: count.nullish(),
						app_id: id.nullish(),
						count_failed_connections: count.nullish(),
						count_total_connections: count.nullish(),
						count_total_partners: count.nullish(),
						count_campaigns: count.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'audiences.listPartners': z.looseObject({
		message: z.looseObject({
			connections: z
				.array(
					z.looseObject({
						integration_id: open.nullish(),
						partner_id: id.nullish(),
						integration_name: text.nullish(),
						split_ratio: open.nullish(),
						integration_last_upload_status: text.nullish(),
						integration_last_upload_time: text.nullish(),
						integration_last_upload_error_message: text.nullish(),
						integration_upload_size: count.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'audiences.listSplitPartners': z.looseObject({
		message: z.looseObject({
			connections: z
				.array(
					z.looseObject({
						integration_id: open.nullish(),
						partner_id: id.nullish(),
						integration_name: text.nullish(),
						split_ratio: open.nullish(),
						integration_last_upload_status: text.nullish(),
						integration_last_upload_time: text.nullish(),
						integration_last_upload_error_message: text.nullish(),
						integration_upload_size: count.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'audiences.getPartners': z.looseObject({
		message: z.looseObject({
			connections: z
				.array(
					z.looseObject({
						integration_id: open.nullish(),
						partner_id: id.nullish(),
						integration_name: text.nullish(),
						split_ratio: open.nullish(),
						integration_last_upload_status: text.nullish(),
						integration_last_upload_time: text.nullish(),
						integration_last_upload_error_message: text.nullish(),
						integration_upload_size: count.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'audiences.setPartners': told({ message: open }).nullable(),
	'audiences.removeAllPartners': told({ message: open }).nullable(),
	'audiences.getSplitPartners': z.looseObject({
		message: z.looseObject({
			connections: z
				.array(
					z.looseObject({
						integration_id: open.nullish(),
						partner_id: id.nullish(),
						integration_name: text.nullish(),
						split_ratio: open.nullish(),
						integration_last_upload_status: text.nullish(),
						integration_last_upload_time: text.nullish(),
						integration_last_upload_error_message: text.nullish(),
						integration_upload_size: count.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'audiences.setSplitPartners': told({ message: open }).nullable(),
	'audiences.create': z.looseObject({ message: open }),
	'audiences.uploadNow': told({ message: open }).nullable(),
	'audiences.pause': told({ message: open }).nullable(),
	'audiences.addPeople': told({ message: text }).nullable(),
	'audiences.removePeople': told({ message: text }).nullable(),
	'audiences.replacePeople': told({ message: text }).nullable(),
	'audiences.addIdentifiers': z.looseObject({
		message: text.nullish(),
		received: open.nullish(),
		invalid: open.nullish(),
		'trace-id': text.nullish(),
	}),
	'audiences.removeIdentifiers': z.looseObject({
		message: text.nullish(),
		received: open.nullish(),
		invalid: open.nullish(),
		'trace-id': text.nullish(),
	}),
	'audiences.setUserAttributes': z.null(),
	'privacy.getSupported': z.looseObject({
		api_version: text.nullish(),
		supported_subject_request_types: open.nullish(),
		supported_identities: z.array(
			z.looseObject({
				identity_type: text.nullish(),
				identity_format: text.nullish(),
			}),
		),
		processor_certificate: text.nullish(),
	}),
	'privacy.requestData': z.looseObject({
		subject_request_id: id,
		original_request_id: id.nullish(),
		expected_completion_time: text.nullish(),
		received_time: text.nullish(),
		encoded_request: text.nullish(),
		info: text.nullish(),
	}),
	'privacy.requestErasure': z.looseObject({
		subject_request_id: id,
		original_request_id: id.nullish(),
		expected_completion_time: text.nullish(),
		received_time: text.nullish(),
		encoded_request: text.nullish(),
		info: text.nullish(),
	}),
	'privacy.getRequest': z.looseObject({
		subject_request_id: id.nullish(),
		controller_id: id.nullish(),
		expected_completion_time: text.nullish(),
		request_status: text,
	}),
	'privacy.cancelRequest': text.nullable(),
	'privacy.downloadReport': FileOutputSchema,
	'testDevices.add': z.null(),
	'testDevices.remove': z.null(),
	'testDevices.listEvents': z.looseObject({
		app_id: id.nullish(),
		device_id: id.nullish(),
		max_results: count.nullish(),
		total: count.nullish(),
		data: z.array(
			z.looseObject({
				sdk_timestamp: text.nullish(),
				event_type: text.nullish(),
				appsflyer_id: id.nullish(),
				sdk_version: text.nullish(),
				app_version: text.nullish(),
				event_name: text.nullish(),
				event_value: text.nullish(),
				customer_user_id: id.nullish(),
			}),
		),
		response_time: text.nullish(),
	}),
	'clickSigning.getSettings': z.looseObject({
		modes: z.array(
			z.looseObject({
				signature_version: text.nullish(),
				mode: text.nullish(),
			}),
		),
		'active-key-ids': z
			.array(
				z.looseObject({
					'secret-key-id': text.nullish(),
					expiration: open.nullish(),
				}),
			)
			.nullish(),
		'excluded-apps': z.array(text).nullish(),
		'circuit-breaker-config': map.nullish(),
	}),
	'clickSigning.setMode': told({ message: text }).nullable(),
	'clickSigning.setCircuitBreaker': told({ message: text }).nullable(),
	'clickSigning.excludeApp': told({ message: text }).nullable(),
	'clickSigning.includeApp': told({ message: text }).nullable(),
	'clickSigning.revokeKey': told({ message: text }).nullable(),
	'clickSigning.testUrl': z.looseObject({
		'test-status': text,
		message: text.nullish(),
	}),
	'clickSigning.getReport': FileOutputSchema,
};
