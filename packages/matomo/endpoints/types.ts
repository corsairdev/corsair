import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();

const recordId = z.union([
	z.number().int().positive(),
	z.string().regex(/^[1-9]\d*$/, 'Not an id'),
]);
/** One website, several, or all of them. */
const sites = z.union([
	z.number().int().positive(),
	z.string().regex(/^(all|[1-9]\d*(,[1-9]\d*)*)$/, 'Such as 1, 1,2 or all'),
]);
const siteList = z.array(recordId).min(1);
const goal = z.union([
	recordId,
	z.enum(['ecommerceOrder', 'ecommerceAbandonedCart']),
]);
/** A date that is on the calendar: 31 February is refused. */
const day = z.iso.date();
const onDay = z.union([day, z.enum(['today', 'yesterday'])]);
const WORDS = /^(today|yesterday|lastWeek|lastMonth|lastYear)$/;
const isDay = (value: string) =>
	day.safeParse(value).success || WORDS.test(value);
// Matomo reads any text here as best it can, so a typing mistake would give the report of another day.
const when = z.string().refine((value) => {
	if (/^(last|previous)[1-9]\d{0,3}$/.test(value) || isDay(value)) return true;
	const [from = '', to = '', ...more] = value.split(',');
	return (
		!more.length &&
		day.safeParse(from).success &&
		(day.safeParse(to).success ? from <= to : /^(today|yesterday)$/.test(to))
	);
}, 'Such as 2026-12-01, yesterday, last30 or 2026-12-01,2026-12-14');
const moment = z
	.string()
	.refine(
		(value) =>
			/^\S+ \d{2}:\d{2}:\d{2}$/.test(value) &&
			z.iso.datetime().safeParse(`${value.replace(' ', 'T')}Z`).success,
		'Such as 2026-12-01 09:00:00',
	);
const column = z.string().regex(/^[\w.-]+$/, 'Letters, digits, _, . and -');
const columns = z
	.string()
	.regex(/^[\w.-]+(,[\w.-]+)*$/, 'Names with commas between them');
const moduleName = z.string().regex(/^[A-Za-z]\w*$/, 'Such as Actions');
const reportId = z
	.string()
	.regex(/^[A-Za-z][\w-]*$/, 'Such as Actions_getPageUrls');
const containerId = z.string().regex(/^[A-Za-z\d]+$/, 'Such as 6OMh6taM');
const address = z
	.string()
	.regex(/^[a-z][a-z\d+.-]*:\/\/[^\s/]\S*$/i, 'Such as https://example.org');
const secretAddress = z.url({ protocol: /^https$/ });
const login = z.string().regex(/^[\w.@+ÄäÖöÜüß-]{1,100}$/, 'Not a login name');
const visitor = z
	.string()
	.regex(/^[\da-f]{16}$/i, '16 characters, 0-9 and a-f');
const locale = z
	.string()
	.regex(/^[a-z]{2,3}(-[a-z\d]+)*$/i, 'Such as de or pt-br');
const currency = z.string().regex(/^[A-Z]{3,5}$/, 'Such as EUR');
const zone = z.string().regex(/^[\w+./-]+$/, 'Such as Europe/Berlin');
const phone = z.string().regex(/^\+[1-9]\d{6,14}$/, 'Such as +4915112345678');
const hexColor = z.string().regex(/^[\da-f]{6}$/i, 'Such as 2f80ed');
const ipAddress = z.union([z.ipv4(), z.ipv6()]);
const listText = z.string();
const visitList = z
	.array(z.strictObject({ idsite: recordId, idvisit: recordId }))
	.min(1);
const extractions = z.array(
	z.strictObject({
		dimension: z.enum(['url', 'urlparam', 'action_name']),
		// Matomo returns rules without a pattern too, and passes over them.
		pattern: z.string(),
	}),
);
const plain = z.union([z.string(), z.number(), z.boolean()]);
// An empty list cannot be sent, so it is refused and not lost.
const setting = z.union([
	plain,
	z
		.array(z.union([plain, z.record(z.string().regex(/^\w+$/), plain)]))
		.min(1, 'An empty list cannot be sent. Leave it out for the default'),
]);
const delivery = z.strictObject({
	displayFormat: z
		.union([
			z.literal(1),
			z.literal(2),
			z.literal(3),
			z.literal(4),
			z.enum(['1', '2', '3', '4']),
		])
		.optional()
		.describe(
			'For email: 1 tables, 2 tables with graphs for the main metrics, 3 tables with graphs, 4 graphs',
		),
	emailMe: z
		.boolean()
		.optional()
		.describe('For email: send it to your own user'),
	additionalEmails: z
		.array(z.email())
		.optional()
		.describe('For email: who else gets it'),
	evolutionGraph: z
		.boolean()
		.optional()
		.describe('For email: show graphs over time'),
	enforceOrder: z
		.boolean()
		.optional()
		.describe('For email: keep the order of reports'),
	reportDescription: z
		.string()
		.optional()
		.describe('For email: a text at the top'),
	phoneNumbers: z
		.array(phone)
		.min(1)
		.optional()
		.describe('For mobile: verified phone numbers of your own user'),
});
const exported = z.looseObject({
	context: z.string(),
	tags: z.array(open),
	triggers: z.array(open),
	variables: z.array(open),
});
/** A range needs two days. */
const ranged = ({ period, date }: { period?: string; date?: string }) =>
	period !== 'range' || date === undefined || /,|^last\d|^previous/.test(date);
const goalRule = (value: {
	matchAttribute: string;
	pattern: string;
	patternType: string;
	useEventValueAsRevenue?: boolean;
}) => {
	const { matchAttribute: on, pattern, patternType } = value;
	if (value.useEventValueAsRevenue && !on.startsWith('event_')) return false;
	if (on === 'manually') return true;
	if (on === 'visit_duration')
		return patternType === 'greater_than' && /^\d+(\.\d+)?$/.test(pattern);
	return (
		pattern !== '' &&
		['contains', 'exact', 'regex'].includes(patternType) &&
		(patternType !== 'exact' ||
			/^(title|event_)/.test(on) ||
			/^https?:\/\//.test(pattern))
	);
};
const alertRule = (value: {
	period: string;
	comparedTo: number;
	reportMediums: string[];
	phoneNumbers: string[];
	additionalEmails: string[];
	emailMe: boolean;
	slackChannelID?: string;
	msTeamsWebhookUrl?: string;
}) =>
	({ day: [1, 7, 365], week: [1], month: [1, 12] })[value.period]?.includes(
		value.comparedTo,
	) &&
	value.reportMediums.includes('mobile') === value.phoneNumbers.length > 0 &&
	value.reportMediums.includes('email') ===
		(value.emailMe || value.additionalEmails.length > 0) &&
	value.reportMediums.includes('slack') === Boolean(value.slackChannelID) &&
	value.reportMediums.includes('teams') === Boolean(value.msTeamsWebhookUrl);
const deliveryRule = ({
	reportType,
	parameters: p,
}: {
	reportType: string;
	parameters: z.output<typeof delivery>;
}) =>
	reportType === 'mobile'
		? p.phoneNumbers !== undefined && Object.keys(p).length === 1
		: reportType !== 'email' ||
			(p.phoneNumbers === undefined &&
				p.displayFormat !== undefined &&
				p.emailMe !== undefined);

/** Rows and metrics differ per report, plugin and account. */
const row = z.json();
const list = z.looseObject({ items: z.array(row) });
/** `items` holds the rows. Without it, the metrics or the dates are here themselves. */
const report = z.looseObject({ items: z.array(row).optional() });
const mapping = z.record(z.string(), row);
/** Fields differ per version and plugin of the server. */
const record = z.looseObject({});
/** Null where Matomo has no such value. */
const scalar = z.looseObject({ value: row });
/** An id, or a count where the operation says so. */
const outcome = z.looseObject({ value: z.union([z.number(), z.string()]) });
/** How many rows went, for each table. */
const removed = z.record(z.string(), z.number());
const done = z.looseObject({ done: z.literal(true) });

export const matomoEndpointInputSchemas = {
	'aiAgents.getSummary': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			columns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'aiProviders.getDataSettings': z.strictObject({}),
	'server.getVersion': z.strictObject({}),
	'server.getPhpVersion': z.strictObject({}),
	'server.isPluginActive': z.strictObject({
		pluginName: moduleName.describe('The plugin, such as TagManager.'),
	}),
	'reports.listAvailable': z
		.strictObject({
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.optional()
				.describe('The length of one period. With range, give two dates.'),
			date: when
				.optional()
				.describe(
					'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
				),
			hideMetricsDoc: z
				.boolean()
				.optional()
				.describe('Leave out the explanations of the metrics.'),
			showSubtableReports: z
				.boolean()
				.optional()
				.describe('Include the reports about the rows below a row.'),
			idSite: recordId.describe('Id of the website.'),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'reports.getMetadata': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			apiModule: moduleName.describe(
				'The module of the report, such as Actions. reports.listAvailable has it.',
			),
			apiAction: moduleName.describe(
				'The action of the report, such as getPageUrls. reports.listAvailable has it.',
			),
			apiParameters: z
				.record(z.string().regex(/^\w+$/), z.union([z.string(), z.number()]))
				.optional()
				.describe(
					'More parameters of the report, as reports.listAvailable shows them, such as idGoal.',
				),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.optional()
				.describe('The length of one period. With range, give two dates.'),
			date: when
				.optional()
				.describe(
					'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
				),
			hideMetricsDoc: z
				.boolean()
				.optional()
				.describe('Leave out the explanations of the metrics.'),
			showSubtableReports: z
				.boolean()
				.optional()
				.describe('Include the reports about the rows below a row.'),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'reports.getProcessed': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			apiModule: moduleName.describe(
				'The module of the report, such as Actions. reports.listAvailable has it.',
			),
			apiAction: moduleName.describe(
				'The action of the report, such as getPageUrls. reports.listAvailable has it.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			apiParameters: z
				.record(z.string().regex(/^\w+$/), z.union([z.string(), z.number()]))
				.optional()
				.describe(
					'More parameters of the report, as reports.listAvailable shows them, such as idGoal.',
				),
			idGoal: goal
				.optional()
				.describe('Id of a goal, or ecommerceOrder or ecommerceAbandonedCart.'),
			showTimer: z
				.boolean()
				.optional()
				.describe('Include how long the server took.'),
			hideMetricsDoc: z
				.boolean()
				.optional()
				.describe('Leave out the explanations of the metrics.'),
			idSubtable: recordId
				.optional()
				.describe('The idsubdatatable of a row, to read the rows below it.'),
			showRawMetrics: z
				.boolean()
				.optional()
				.describe('Include plain numbers beside the formatted ones.'),
			format_metrics: z
				.enum(['0', '1', 'all'])
				.optional()
				.describe(
					'1 formats some metrics as text, all formats every one, 0 none.',
				),
			idDimension: recordId.optional().describe('Id of a custom dimension.'),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'reports.getAllMetrics': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			columns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'reports.getRowEvolution': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'Several periods: last30, previous7, or two days with a comma between them.',
			),
			apiModule: moduleName.describe(
				'The module of the report, such as Actions. reports.listAvailable has it.',
			),
			apiAction: moduleName.describe(
				'The action of the report, such as getPageUrls. reports.listAvailable has it.',
			),
			label: z
				.string()
				.min(1)
				.optional()
				.describe(
					'The label of the row to follow, as the report gives it. Without it, the first rows are compared.',
				),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			column: column
				.optional()
				.describe('The metric to follow, such as nb_visits.'),
			idGoal: goal
				.optional()
				.describe('Id of a goal, or ecommerceOrder or ecommerceAbandonedCart.'),
			legendAppendMetric: z
				.boolean()
				.optional()
				.describe('Add the metric name to the legend.'),
			idDimension: recordId.optional().describe('Id of a custom dimension.'),
			labelSeries: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Other names for the rows in the reply, with commas between them.',
				),
			showGoalMetricsForGoal: recordId
				.optional()
				.describe('Include the metrics of this goal.'),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14')
		.refine(
			({ date }) => /,|^last\d|^previous/.test(date),
			'date has to cover several periods, such as last30',
		),
	'reports.listPages': z.strictObject({
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
	}),
	'reports.listWidgets': z.strictObject({
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
	}),
	'reports.listGlossary': z.strictObject({
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
	}),
	'reports.listMetricGlossary': z.strictObject({
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
	}),
	'segments.listFields': z.strictObject({
		idSites: siteList
			.optional()
			.describe('Only fields that work on these websites.'),
	}),
	'segments.suggestValues': z.strictObject({
		segmentName: column.describe(
			'The field, such as countryCode. segments.listFields has them.',
		),
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
	}),
	'actions.getSummary': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			columns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'actions.listPageUrls': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			expanded: z
				.boolean()
				.optional()
				.describe('Include the rows below each row, in subtable.'),
			idSubtable: recordId
				.optional()
				.describe('The idsubdatatable of a row, to read the rows below it.'),
			depth: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('How many levels to include with expanded.'),
			flat: z
				.boolean()
				.optional()
				.describe('Give one list with the full labels, not a tree.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'actions.listPageUrlsAfterSearch': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			expanded: z
				.boolean()
				.optional()
				.describe('Include the rows below each row, in subtable.'),
			idSubtable: recordId
				.optional()
				.describe('The idsubdatatable of a row, to read the rows below it.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'actions.listPageTitlesAfterSearch': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			expanded: z
				.boolean()
				.optional()
				.describe('Include the rows below each row, in subtable.'),
			idSubtable: recordId
				.optional()
				.describe('The idsubdatatable of a row, to read the rows below it.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'actions.listEntryPageUrls': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			expanded: z
				.boolean()
				.optional()
				.describe('Include the rows below each row, in subtable.'),
			idSubtable: recordId
				.optional()
				.describe('The idsubdatatable of a row, to read the rows below it.'),
			flat: z
				.boolean()
				.optional()
				.describe('Give one list with the full labels, not a tree.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'actions.listExitPageUrls': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			expanded: z
				.boolean()
				.optional()
				.describe('Include the rows below each row, in subtable.'),
			idSubtable: recordId
				.optional()
				.describe('The idsubdatatable of a row, to read the rows below it.'),
			flat: z
				.boolean()
				.optional()
				.describe('Give one list with the full labels, not a tree.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'actions.getPageUrl': z
		.strictObject({
			pageUrl: address.describe('The full address of the page.'),
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'actions.listPageTitles': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			expanded: z
				.boolean()
				.optional()
				.describe('Include the rows below each row, in subtable.'),
			idSubtable: recordId
				.optional()
				.describe('The idsubdatatable of a row, to read the rows below it.'),
			flat: z
				.boolean()
				.optional()
				.describe('Give one list with the full labels, not a tree.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'actions.listEntryPageTitles': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			expanded: z
				.boolean()
				.optional()
				.describe('Include the rows below each row, in subtable.'),
			idSubtable: recordId
				.optional()
				.describe('The idsubdatatable of a row, to read the rows below it.'),
			flat: z
				.boolean()
				.optional()
				.describe('Give one list with the full labels, not a tree.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'actions.listExitPageTitles': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			expanded: z
				.boolean()
				.optional()
				.describe('Include the rows below each row, in subtable.'),
			idSubtable: recordId
				.optional()
				.describe('The idsubdatatable of a row, to read the rows below it.'),
			flat: z
				.boolean()
				.optional()
				.describe('Give one list with the full labels, not a tree.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'actions.getPageTitle': z
		.strictObject({
			pageName: z
				.string()
				.min(1)
				.describe('The title of the page, as the report gives it.'),
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'actions.listDownloads': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			expanded: z
				.boolean()
				.optional()
				.describe('Include the rows below each row, in subtable.'),
			idSubtable: recordId
				.optional()
				.describe('The idsubdatatable of a row, to read the rows below it.'),
			flat: z
				.boolean()
				.optional()
				.describe('Give one list with the full labels, not a tree.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'actions.getDownload': z
		.strictObject({
			downloadUrl: address.describe('The full address of the file.'),
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'actions.listOutlinks': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			expanded: z
				.boolean()
				.optional()
				.describe('Include the rows below each row, in subtable.'),
			idSubtable: recordId
				.optional()
				.describe('The idsubdatatable of a row, to read the rows below it.'),
			flat: z
				.boolean()
				.optional()
				.describe('Give one list with the full labels, not a tree.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'actions.getOutlink': z
		.strictObject({
			outlinkUrl: address.describe('The full address of the link.'),
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'actions.listSearchKeywords': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'actions.listSearchesWithoutResults': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'actions.listSearchCategories': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'actions.listFollowingPages': z
		.strictObject({
			url: address.describe('The full address of the page.'),
			idSite: recordId.describe('Id of the website.'),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'annotations.get': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		idNote: recordId.describe('Id of the note.'),
	}),
	'annotations.list': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			date: when
				.optional()
				.describe(
					'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
				),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.optional()
				.describe('The length of one period. With range, give two dates.'),
			lastN: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('Include this many periods up to the date.'),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'annotations.countByDate': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			lastN: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('Include this many periods up to the date.'),
			getAnnotationText: z
				.boolean()
				.optional()
				.describe('Include the text where a period has exactly one note.'),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'aiChatbots.getSummary': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			columns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'aiChatbots.listRequests': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			expanded: z
				.boolean()
				.optional()
				.describe('Include the rows below each row, in subtable.'),
			flat: z
				.boolean()
				.optional()
				.describe('Give one list with the full labels, not a tree.'),
			secondaryDimension: z
				.enum(['pages', 'documents'])
				.optional()
				.describe('What the rows below a row show.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'aiChatbots.listRealTime': z.strictObject({
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
		lastMinutes: z
			.number()
			.int()
			.min(1)
			.max(2880)
			.optional()
			.describe('How many minutes to look back.'),
		filter_limit: z
			.number()
			.int()
			.min(-1)
			.optional()
			.describe('How many rows. -1 gives all of them.'),
		filter_offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many rows to skip.'),
		filter_sort_column: column
			.optional()
			.describe('The metric to sort by, such as nb_visits.'),
		filter_sort_order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Sort upwards or downwards.'),
		filter_pattern: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only rows whose label matches this text or regular expression.',
			),
		showColumns: columns
			.optional()
			.describe(
				'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
			),
	}),
	'aiChatbots.listTopPagesRealTime': z.strictObject({
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
		lastMinutes: z
			.number()
			.int()
			.min(1)
			.max(2880)
			.optional()
			.describe('How many minutes to look back.'),
		filter_limit: z
			.number()
			.int()
			.min(-1)
			.optional()
			.describe('How many rows. -1 gives all of them.'),
		filter_offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many rows to skip.'),
		filter_sort_column: column
			.optional()
			.describe('The metric to sort by, such as nb_visits.'),
		filter_sort_order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Sort upwards or downwards.'),
		filter_pattern: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only rows whose label matches this text or regular expression.',
			),
		showColumns: columns
			.optional()
			.describe(
				'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
			),
	}),
	'aiChatbots.listPageUrls': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			idSubtable: recordId.describe(
				'The idsubdatatable of a row, to read the rows below it.',
			),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'aiChatbots.listDocumentUrls': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			idSubtable: recordId.describe(
				'The idsubdatatable of a row, to read the rows below it.',
			),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'aiChatbots.listContentPages': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'aiChatbots.listContentDocuments': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'aiChatbots.listBrokenContent': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'aiChatbots.listPagesHumansPrefer': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'aiChatbots.listPagesChatbotsPrefer': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'contents.listNames': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			idSubtable: recordId
				.optional()
				.describe('The idsubdatatable of a row, to read the rows below it.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'contents.listPieces': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			idSubtable: recordId
				.optional()
				.describe('The idsubdatatable of a row, to read the rows below it.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'trackingFailures.list': z.strictObject({}),
	'customDimensions.getReport': z
		.strictObject({
			idDimension: recordId.describe('Id of a custom dimension.'),
			idSite: recordId.describe('Id of the website.'),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			expanded: z
				.boolean()
				.optional()
				.describe('Include the rows below each row, in subtable.'),
			flat: z
				.boolean()
				.optional()
				.describe('Give one list with the full labels, not a tree.'),
			idSubtable: recordId
				.optional()
				.describe('The idsubdatatable of a row, to read the rows below it.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'customDimensions.list': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
	}),
	'customDimensions.listScopes': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
	}),
	'customDimensions.listExtractionFields': z.strictObject({}),
	'server.addsPluginTrackers': z.strictObject({}),
	'database.getOverview': z.strictObject({}),
	'database.getStatus': z.strictObject({}),
	'database.getUsageSummary': z.strictObject({
		filter_limit: z
			.number()
			.int()
			.min(-1)
			.optional()
			.describe('How many rows. -1 gives all of them.'),
		filter_offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many rows to skip.'),
		filter_sort_column: column
			.optional()
			.describe('The metric to sort by, such as nb_visits.'),
		filter_sort_order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Sort upwards or downwards.'),
		filter_pattern: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only rows whose label matches this text or regular expression.',
			),
		showColumns: columns
			.optional()
			.describe(
				'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
			),
	}),
	'database.listTrackerTables': z.strictObject({
		filter_limit: z
			.number()
			.int()
			.min(-1)
			.optional()
			.describe('How many rows. -1 gives all of them.'),
		filter_offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many rows to skip.'),
		filter_sort_column: column
			.optional()
			.describe('The metric to sort by, such as nb_visits.'),
		filter_sort_order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Sort upwards or downwards.'),
		filter_pattern: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only rows whose label matches this text or regular expression.',
			),
		showColumns: columns
			.optional()
			.describe(
				'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
			),
	}),
	'database.listMetricTables': z.strictObject({
		filter_limit: z
			.number()
			.int()
			.min(-1)
			.optional()
			.describe('How many rows. -1 gives all of them.'),
		filter_offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many rows to skip.'),
		filter_sort_column: column
			.optional()
			.describe('The metric to sort by, such as nb_visits.'),
		filter_sort_order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Sort upwards or downwards.'),
		filter_pattern: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only rows whose label matches this text or regular expression.',
			),
		showColumns: columns
			.optional()
			.describe(
				'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
			),
	}),
	'database.listMetricTablesByYear': z.strictObject({
		filter_limit: z
			.number()
			.int()
			.min(-1)
			.optional()
			.describe('How many rows. -1 gives all of them.'),
		filter_offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many rows to skip.'),
		filter_sort_column: column
			.optional()
			.describe('The metric to sort by, such as nb_visits.'),
		filter_sort_order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Sort upwards or downwards.'),
		filter_pattern: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only rows whose label matches this text or regular expression.',
			),
		showColumns: columns
			.optional()
			.describe(
				'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
			),
	}),
	'database.listReportTables': z.strictObject({
		filter_limit: z
			.number()
			.int()
			.min(-1)
			.optional()
			.describe('How many rows. -1 gives all of them.'),
		filter_offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many rows to skip.'),
		filter_sort_column: column
			.optional()
			.describe('The metric to sort by, such as nb_visits.'),
		filter_sort_order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Sort upwards or downwards.'),
		filter_pattern: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only rows whose label matches this text or regular expression.',
			),
		showColumns: columns
			.optional()
			.describe(
				'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
			),
	}),
	'database.listReportTablesByYear': z.strictObject({
		filter_limit: z
			.number()
			.int()
			.min(-1)
			.optional()
			.describe('How many rows. -1 gives all of them.'),
		filter_offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many rows to skip.'),
		filter_sort_column: column
			.optional()
			.describe('The metric to sort by, such as nb_visits.'),
		filter_sort_order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Sort upwards or downwards.'),
		filter_pattern: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only rows whose label matches this text or regular expression.',
			),
		showColumns: columns
			.optional()
			.describe(
				'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
			),
	}),
	'database.listAdminTables': z.strictObject({
		filter_limit: z
			.number()
			.int()
			.min(-1)
			.optional()
			.describe('How many rows. -1 gives all of them.'),
		filter_offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many rows to skip.'),
		filter_sort_column: column
			.optional()
			.describe('The metric to sort by, such as nb_visits.'),
		filter_sort_order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Sort upwards or downwards.'),
		filter_pattern: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only rows whose label matches this text or regular expression.',
			),
		showColumns: columns
			.optional()
			.describe(
				'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
			),
	}),
	'database.listReportSizes': z.strictObject({
		forceCache: z
			.boolean()
			.optional()
			.describe(
				'Measure again, not from the cache. This can take long on a large database.',
			),
		filter_limit: z
			.number()
			.int()
			.min(-1)
			.optional()
			.describe('How many rows. -1 gives all of them.'),
		filter_offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many rows to skip.'),
		filter_sort_column: column
			.optional()
			.describe('The metric to sort by, such as nb_visits.'),
		filter_sort_order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Sort upwards or downwards.'),
		filter_pattern: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only rows whose label matches this text or regular expression.',
			),
		showColumns: columns
			.optional()
			.describe(
				'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
			),
	}),
	'database.listMetricSizes': z.strictObject({
		forceCache: z
			.boolean()
			.optional()
			.describe(
				'Measure again, not from the cache. This can take long on a large database.',
			),
		filter_limit: z
			.number()
			.int()
			.min(-1)
			.optional()
			.describe('How many rows. -1 gives all of them.'),
		filter_offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many rows to skip.'),
		filter_sort_column: column
			.optional()
			.describe('The metric to sort by, such as nb_visits.'),
		filter_sort_order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Sort upwards or downwards.'),
		filter_pattern: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only rows whose label matches this text or regular expression.',
			),
		showColumns: columns
			.optional()
			.describe(
				'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
			),
	}),
	'dashboards.list': z.strictObject({
		login: login
			.optional()
			.describe('The login name of a user. Left out, it is your own.'),
		returnDefaultIfEmpty: z
			.boolean()
			.optional()
			.describe('Give the default dashboard when the user has none.'),
	}),
	'devices.listPlugins': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'devices.listTypes': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'devices.listBrands': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'devices.listModels': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'devices.listOsFamilies': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'devices.listOsVersions': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'devices.listBrowsers': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'devices.listBrowserVersions': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'devices.listBrowserEngines': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'devices.listResolutions': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'devices.listConfigurations': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'events.listCategories': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			expanded: z
				.boolean()
				.optional()
				.describe('Include the rows below each row, in subtable.'),
			secondaryDimension: z
				.enum(['eventAction', 'eventName'])
				.optional()
				.describe('What the rows below a row show.'),
			flat: z
				.boolean()
				.optional()
				.describe('Give one list with the full labels, not a tree.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'events.listActions': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			expanded: z
				.boolean()
				.optional()
				.describe('Include the rows below each row, in subtable.'),
			secondaryDimension: z
				.enum(['eventName', 'eventCategory'])
				.optional()
				.describe('What the rows below a row show.'),
			flat: z
				.boolean()
				.optional()
				.describe('Give one list with the full labels, not a tree.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'events.listNames': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			expanded: z
				.boolean()
				.optional()
				.describe('Include the rows below each row, in subtable.'),
			secondaryDimension: z
				.enum(['eventAction', 'eventCategory'])
				.optional()
				.describe('What the rows below a row show.'),
			flat: z
				.boolean()
				.optional()
				.describe('Give one list with the full labels, not a tree.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'events.listActionsOfCategory': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			idSubtable: recordId.describe(
				'The idsubdatatable of a row, to read the rows below it.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'events.listNamesOfCategory': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			idSubtable: recordId.describe(
				'The idsubdatatable of a row, to read the rows below it.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'events.listCategoriesOfAction': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			idSubtable: recordId.describe(
				'The idsubdatatable of a row, to read the rows below it.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'events.listNamesOfAction': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			idSubtable: recordId.describe(
				'The idsubdatatable of a row, to read the rows below it.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'events.listActionsOfName': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			idSubtable: recordId.describe(
				'The idsubdatatable of a row, to read the rows below it.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'events.listCategoriesOfName': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			idSubtable: recordId.describe(
				'The idsubdatatable of a row, to read the rows below it.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'goals.get': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		idGoal: recordId.describe('Id of the goal.'),
	}),
	'goals.list': z.strictObject({
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
		orderByName: z.boolean().optional().describe('Sort by name.'),
	}),
	'goals.getReport': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			idGoal: goal
				.optional()
				.describe('Id of a goal, or ecommerceOrder or ecommerceAbandonedCart.'),
			columns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
			showAllGoalSpecificMetrics: z
				.boolean()
				.optional()
				.describe('Include columns for each goal.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'goals.listProductSkus': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			abandonedCarts: z
				.boolean()
				.optional()
				.describe(
					'Count products in abandoned carts, not the ones that were bought.',
				),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'goals.listProductNames': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			abandonedCarts: z
				.boolean()
				.optional()
				.describe(
					'Count products in abandoned carts, not the ones that were bought.',
				),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'goals.listProductCategories': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			abandonedCarts: z
				.boolean()
				.optional()
				.describe(
					'Count products in abandoned carts, not the ones that were bought.',
				),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'goals.listDaysToConversion': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			idGoal: goal
				.optional()
				.describe('Id of a goal, or ecommerceOrder or ecommerceAbandonedCart.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'goals.listVisitsToConversion': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			idGoal: goal
				.optional()
				.describe('Id of a goal, or ecommerceOrder or ecommerceAbandonedCart.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'reports.getGraph': z
		.strictObject({
			idSite: recordId.describe('Id of the website.'),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			apiModule: moduleName.describe(
				'The module of the report, such as Actions. reports.listAvailable has it.',
			),
			apiAction: moduleName.describe(
				'The action of the report, such as getPageUrls. reports.listAvailable has it.',
			),
			graphType: z
				.enum(['evolution', 'verticalBar', 'horizontalBar', 'pie', '3dPie'])
				.optional()
				.describe('The kind of graph.'),
			columns: columns
				.optional()
				.describe('Metrics to draw, with commas between them.'),
			labels: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Rows to draw in an evolution graph, with commas between them.',
				),
			showLegend: z.boolean().optional().describe('Draw the legend.'),
			width: z
				.number()
				.int()
				.min(50)
				.max(4000)
				.optional()
				.describe('Width in pixels.'),
			height: z
				.number()
				.int()
				.min(50)
				.max(4000)
				.optional()
				.describe('Height in pixels.'),
			fontSize: z
				.number()
				.int()
				.min(4)
				.max(72)
				.optional()
				.describe('Size of the text.'),
			legendFontSize: z
				.number()
				.int()
				.min(4)
				.max(72)
				.optional()
				.describe('Size of the text of the legend.'),
			idGoal: goal
				.optional()
				.describe('Id of a goal, or ecommerceOrder or ecommerceAbandonedCart.'),
			colors: z
				.string()
				.regex(/^[\da-f]{6}(,[\da-f]{6})*$/i)
				.optional()
				.describe('Hex colors without #, with commas between them.'),
			textColor: hexColor.optional().describe('Hex color without #.'),
			backgroundColor: hexColor.optional().describe('Hex color without #.'),
			gridColor: hexColor.optional().describe('Hex color without #.'),
			idSubtable: recordId
				.optional()
				.describe('The idsubdatatable of a row, to read the rows below it.'),
			legendAppendMetric: z
				.boolean()
				.optional()
				.describe('Add the metric name to the legend.'),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			idDimension: recordId.optional().describe('Id of a custom dimension.'),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'insights.getOverview': z
		.strictObject({
			idSite: recordId.describe('Id of the website.'),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'insights.getMoversOverview': z
		.strictObject({
			idSite: recordId.describe('Id of the website.'),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'insights.listMovers': z
		.strictObject({
			idSite: recordId.describe('Id of the website.'),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			reportUniqueId: reportId.describe(
				'The uniqueId of a report from reports.listAvailable, such as Actions_getPageUrls.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			comparedToXPeriods: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('How many periods back to compare with.'),
			limitIncreaser: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rising rows. 0 leaves them out.'),
			limitDecreaser: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many falling rows. 0 leaves them out.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'insights.list': z
		.strictObject({
			idSite: recordId.describe('Id of the website.'),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			reportUniqueId: reportId.describe(
				'The uniqueId of a report from reports.listAvailable, such as Actions_getPageUrls.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			limitIncreaser: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rising rows. 0 leaves them out.'),
			limitDecreaser: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many falling rows. 0 leaves them out.'),
			filterBy: z
				.enum(['movers', 'new', 'disappeared'])
				.optional()
				.describe('Only rows of this kind.'),
			minImpactPercent: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Leave out rows with less than this share of the total, in percent.',
				),
			minGrowthPercent: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Leave out rows that changed less than this, in percent.'),
			comparedToXPeriods: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('How many periods back to compare with.'),
			orderBy: z
				.enum(['absolute', 'relative', 'importance'])
				.optional()
				.describe(
					'Sort by the change, by the change in percent, or by importance.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'trackerTests.getResult': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		nonce: z
			.string()
			.min(1)
			.optional()
			.describe(
				'The nonce from trackerTests.start, to ask about that check only.',
			),
	}),
	'languages.isAvailable': z.strictObject({
		languageCode: locale.describe('A language code such as de or pt-br.'),
	}),
	'languages.listCodes': z.strictObject({}),
	'languages.listCoverage': z.strictObject({
		excludeNonCorePlugins: z
			.boolean()
			.optional()
			.describe('Count only the texts of Matomo itself.'),
	}),
	'languages.list': z.strictObject({}),
	'languages.getForUser': z.strictObject({
		login: login.describe('The login name of the user.'),
	}),
	'languages.uses12HourClock': z.strictObject({
		login: login.describe('The login name of the user.'),
	}),
	'visits.getLiveCounters': z.strictObject({
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
		lastMinutes: z
			.number()
			.int()
			.min(1)
			.max(2880)
			.describe('How many minutes to look back.'),
		segment: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
			),
		showColumns: columns
			.optional()
			.describe(
				'Only these counters: visits, actions, visitors, visitsConverted.',
			),
		hideColumns: columns
			.optional()
			.describe('Leave these counters out, with commas between them.'),
	}),
	'visits.areProfilesEnabled': z.strictObject({
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
	}),
	'visits.list': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.optional()
				.describe('The length of one period. With range, give two dates.'),
			date: when
				.optional()
				.describe(
					'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
				),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			minTimestamp: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Only visits with an action after this moment, in seconds since 1970.',
				),
			flat: z
				.boolean()
				.optional()
				.describe('Give one list with the full labels, not a tree.'),
			doNotFetchActions: z
				.boolean()
				.optional()
				.describe('Leave out the actions of each visit, which is faster.'),
			enhanced: z
				.boolean()
				.optional()
				.describe('Include more details of each visit.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'visits.getVisitorProfile': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		visitorId: visitor
			.optional()
			.describe(
				'Id of a visitor, from visits.list. Left out, it is the newest visitor.',
			),
		segment: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
			),
		limitVisits: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many visits to include at most.'),
	}),
	'visits.getNewestVisitorId': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		segment: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
			),
	}),
	'visits.getNewestTime': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.optional()
				.describe('The length of one period. With range, give two dates.'),
			date: when
				.optional()
				.describe(
					'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'sms.isConfigured': z.strictObject({}),
	'sms.getProvider': z.strictObject({}),
	'sms.getCredit': z.strictObject({}),
	'sms.listPhoneNumbers': z.strictObject({}),
	'sms.canUsersManage': z.strictObject({}),
	'sites.listMetrics': z
		.strictObject({
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			enhanced: z
				.boolean()
				.optional()
				.describe('Include goal and ecommerce metrics.'),
			pattern: z
				.string()
				.min(1)
				.optional()
				.describe('A part of the name, address or id of the website.'),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'sites.getMetrics': z
		.strictObject({
			idSite: recordId.describe('Id of the website.'),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			enhanced: z
				.boolean()
				.optional()
				.describe('Include goal and ecommerce metrics.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'performance.getSummary': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'privacy.findVisits': z.strictObject({
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
		segment: z
			.string()
			.min(1)
			.describe(
				'Which visits to look for, such as userId==sam or visitIp==192.0.2.1. A ; means and, a , means or.',
			),
		filter_limit: z
			.number()
			.int()
			.min(-1)
			.optional()
			.describe('How many rows. -1 gives all of them.'),
		filter_offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many rows to skip.'),
		filter_sort_column: column
			.optional()
			.describe('The metric to sort by, such as nb_visits.'),
		filter_sort_order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Sort upwards or downwards.'),
		filter_pattern: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only rows whose label matches this text or regular expression.',
			),
		showColumns: columns
			.optional()
			.describe(
				'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
			),
	}),
	'privacy.exportVisits': z.strictObject({
		visits: visitList.describe(
			'The visits, each with the idSite and idVisit that privacy.findVisits gives.',
		),
	}),
	'privacy.listVisitColumns': z.strictObject({}),
	'privacy.listActionColumns': z.strictObject({}),
	'referrers.getSummary': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			columns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'referrers.listTypes': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			idSubtable: z
				.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(6),
					z.literal(7),
				])
				.optional()
				.describe(
					'Read what is inside a type: 1 direct, 2 search engines, 3 websites, 6 campaigns, 7 social networks.',
				),
			expanded: z
				.boolean()
				.optional()
				.describe('Include the rows below each row, in subtable.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'referrers.list': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'referrers.listKeywords': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			expanded: z
				.boolean()
				.optional()
				.describe('Include the rows below each row, in subtable.'),
			flat: z
				.boolean()
				.optional()
				.describe('Give one list with the full labels, not a tree.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'referrers.listSearchEnginesOfKeyword': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			idSubtable: recordId.describe(
				'The idsubdatatable of a row, to read the rows below it.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'referrers.listSearchEngines': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			expanded: z
				.boolean()
				.optional()
				.describe('Include the rows below each row, in subtable.'),
			flat: z
				.boolean()
				.optional()
				.describe('Give one list with the full labels, not a tree.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'referrers.listKeywordsOfSearchEngine': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			idSubtable: recordId.describe(
				'The idsubdatatable of a row, to read the rows below it.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'referrers.listCampaigns': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			expanded: z
				.boolean()
				.optional()
				.describe('Include the rows below each row, in subtable.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'referrers.listKeywordsOfCampaign': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			idSubtable: recordId.describe(
				'The idsubdatatable of a row, to read the rows below it.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'referrers.listWebsites': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			expanded: z
				.boolean()
				.optional()
				.describe('Include the rows below each row, in subtable.'),
			flat: z
				.boolean()
				.optional()
				.describe('Give one list with the full labels, not a tree.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'referrers.listUrlsOfWebsite': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			idSubtable: recordId.describe(
				'The idsubdatatable of a row, to read the rows below it.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'referrers.listSocialNetworks': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			expanded: z
				.boolean()
				.optional()
				.describe('Include the rows below each row, in subtable.'),
			flat: z
				.boolean()
				.optional()
				.describe('Give one list with the full labels, not a tree.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'referrers.listAiAssistants': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			expanded: z
				.boolean()
				.optional()
				.describe('Include the rows below each row, in subtable.'),
			flat: z
				.boolean()
				.optional()
				.describe('Give one list with the full labels, not a tree.'),
			secondaryDimension: z
				.enum(['entryPageTitle', 'entryPageUrl'])
				.optional()
				.describe('What the rows below a row show.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'referrers.listUrlsOfSocialNetwork': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			idSubtable: recordId
				.optional()
				.describe('The idsubdatatable of a row, to read the rows below it.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'referrers.listEntryUrlsOfAiAssistant': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			idSubtable: recordId
				.optional()
				.describe('The idsubdatatable of a row, to read the rows below it.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'referrers.listEntryTitlesOfAiAssistant': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			idSubtable: recordId
				.optional()
				.describe('The idsubdatatable of a row, to read the rows below it.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'referrers.countSearchEngines': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'referrers.countSocialNetworks': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'referrers.countKeywords': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'referrers.countCampaigns': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'referrers.countWebsites': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'referrers.countAiAssistants': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'referrers.countWebsiteUrls': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'scheduledReports.list': z.strictObject({
		idSite: recordId.optional().describe('Only reports about this website.'),
		period: z
			.enum(['day', 'week', 'month', 'never'])
			.optional()
			.describe('Only reports that are sent this often.'),
		idReport: recordId.optional().describe('Only this report.'),
		ifSuperUserReturnOnlySuperUserReports: z
			.boolean()
			.optional()
			.describe('Give a super user only their own reports.'),
		idSegment: recordId
			.optional()
			.describe('Only reports with this saved segment.'),
		filter_limit: z
			.number()
			.int()
			.min(-1)
			.optional()
			.describe('How many rows. -1 gives all of them.'),
		filter_offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many rows to skip.'),
	}),
	'scheduledReports.listContents': z.strictObject({
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
		reportType: column.describe(
			'How it is sent: email, or mobile for a text message. scheduledReports.listTypes has every way.',
		),
	}),
	'scheduledReports.listTypes': z.strictObject({}),
	'scheduledReports.listFormats': z.strictObject({
		reportType: column.describe(
			'How it is sent: email, or mobile for a text message. scheduledReports.listTypes has every way.',
		),
	}),
	'scheduledReports.download': z
		.strictObject({
			idReport: recordId.describe('Id of the scheduled report.'),
			date: when.describe(
				'A day in the period, or two days with a comma between them.',
			),
			language: locale.optional().describe('A language code such as de.'),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.optional()
				.describe(
					'The length of the period. Left out, it is the one saved with the report.',
				),
			reportFormat: column
				.optional()
				.describe(
					'The format, such as pdf, html, csv or tsv. Left out, it is the one saved with the report.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'segments.canCreate': z.strictObject({
		idSite: recordId.describe(
			'Id of the website. Left out, it asks about segments for all websites.',
		),
	}),
	'segments.get': z.strictObject({
		idSegment: recordId.describe('Id of the saved segment.'),
	}),
	'segments.list': z.strictObject({
		idSite: recordId
			.optional()
			.describe('Only segments that work on this website.'),
		filter_limit: z
			.number()
			.int()
			.min(-1)
			.optional()
			.describe('How many rows. -1 gives all of them.'),
		filter_offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many rows to skip.'),
	}),
	'segments.getTotals': z
		.strictObject({
			idSite: recordId.describe('Id of the website.'),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.describe(
					'The definition of a segment that is prepared ahead of time.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'sites.getTrackingCode': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		piwikUrl: address
			.optional()
			.describe(
				'Address of this Matomo. Left out, it is the server you connected.',
			),
		mergeSubdomains: z
			.boolean()
			.optional()
			.describe('Count visitors on every subdomain as one.'),
		groupPageTitlesByDomain: z
			.boolean()
			.optional()
			.describe('Put the domain in front of page titles.'),
		mergeAliasUrls: z
			.boolean()
			.optional()
			.describe(
				'Do not count links to the other addresses of the website as outlinks.',
			),
		doNotTrack: z
			.boolean()
			.optional()
			.describe('Leave out visitors whose browser asks not to be tracked.'),
		disableCookies: z.boolean().optional().describe('Track without cookies.'),
		trackNoScript: z
			.boolean()
			.optional()
			.describe('Include a picture for browsers without JavaScript.'),
		crossDomain: z
			.boolean()
			.optional()
			.describe('Follow a visitor from one of the addresses to another.'),
		disableCampaignParameters: z
			.boolean()
			.optional()
			.describe('Do not send the campaign.'),
	}),
	'sites.getImageTrackingCode': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		piwikUrl: address
			.optional()
			.describe(
				'Address of this Matomo. Left out, it is the server you connected.',
			),
		actionName: z
			.string()
			.min(1)
			.optional()
			.describe('The name to record for the page.'),
		idGoal: goal
			.optional()
			.describe('Id of a goal, or ecommerceOrder or ecommerceAbandonedCart.'),
		revenue: z
			.number()
			.min(0)
			.optional()
			.describe('What a conversion is worth.'),
	}),
	'sites.listInGroup': z.strictObject({
		group: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Name of the group. Left out, it gives the websites without a group.',
			),
	}),
	'sites.listGroups': z.strictObject({}),
	'sites.get': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
	}),
	'sites.listUrls': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
	}),
	'sites.list': z.strictObject({
		filter_limit: z
			.number()
			.int()
			.min(-1)
			.optional()
			.describe('How many rows. -1 gives all of them.'),
		filter_offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many rows to skip.'),
	}),
	'sites.listIds': z.strictObject({}),
	'sites.listWithAdminAccess': z.strictObject({
		fetchAliasUrls: z
			.boolean()
			.optional()
			.describe('Include the other addresses of each website.'),
		pattern: z
			.string()
			.min(1)
			.optional()
			.describe('A part of the name, address or id of the website.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to return at most.'),
		sitesToExclude: siteList.optional().describe('Leave out these websites.'),
	}),
	'sites.listWithMinimumAccess': z.strictObject({
		permission: z
			.enum(['view', 'write', 'admin'])
			.describe('The least access that counts.'),
		pattern: z
			.string()
			.min(1)
			.optional()
			.describe('A part of the name, address or id of the website.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to return at most.'),
		sitesToExclude: siteList.optional().describe('Leave out these websites.'),
		siteTypesToExclude: z
			.array(column)
			.min(1)
			.optional()
			.describe('Leave out these types, such as mobileapp.'),
	}),
	'sites.listWithViewAccess': z.strictObject({}),
	'sites.listVisible': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to return at most.'),
	}),
	'sites.listIdsWithAdminAccess': z.strictObject({}),
	'sites.listIdsWithViewAccess': z.strictObject({}),
	'sites.listIdsWithWriteAccess': z.strictObject({}),
	'sites.listVisibleIds': z.strictObject({}),
	'sites.findIdsByUrl': z.strictObject({
		url: address.describe('The full address of the page.'),
	}),
	'sites.listIdsInTimezones': z.strictObject({
		timezones: z
			.array(zone)
			.min(1)
			.describe('Time zones such as Europe/Berlin.'),
	}),
	'sites.listSettings': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
	}),
	'sites.search': z.strictObject({
		pattern: z
			.string()
			.min(1)
			.describe('A part of the name, address or id of the website.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to return at most.'),
		sitesToExclude: siteList.optional().describe('Leave out these websites.'),
	}),
	'sites.listExcludedQueryParameters': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
	}),
	'sites.listExcludedReferrers': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
	}),
	'sites.listTimezonesInUse': z.strictObject({}),
	'siteDefaults.getSearchKeywordParameters': z.strictObject({}),
	'siteDefaults.getSearchCategoryParameters': z.strictObject({}),
	'siteDefaults.getExcludedQueryParameters': z.strictObject({
		idSite: sites
			.optional()
			.describe('Id of the website, several with commas between them, or all.'),
	}),
	'siteDefaults.getQueryParameterExclusion': z.strictObject({
		idSite: sites
			.optional()
			.describe('Id of the website, several with commas between them, or all.'),
	}),
	'siteDefaults.getExcludedUserAgents': z.strictObject({}),
	'siteDefaults.getExcludedReferrers': z.strictObject({}),
	'siteDefaults.getExcludedIps': z.strictObject({}),
	'siteDefaults.keepsUrlFragments': z.strictObject({}),
	'siteDefaults.getCurrency': z.strictObject({}),
	'siteDefaults.getTimezone': z.strictObject({}),
	'siteDefaults.listCurrencies': z.strictObject({}),
	'siteDefaults.listCurrencySymbols': z.strictObject({}),
	'siteDefaults.listTimezones': z.strictObject({}),
	'siteDefaults.getTimezoneName': z.strictObject({
		timezone: zone.describe('A time zone such as Europe/Berlin.'),
		countryCode: z
			.string()
			.regex(/^[A-Z]{2}$/)
			.optional()
			.describe('Two capital letters. Left out, it is looked up.'),
	}),
	'siteDefaults.supportsTimezones': z.strictObject({}),
	'siteDefaults.getIpRange': z.strictObject({
		ipRange: z
			.string()
			.regex(/^[\da-f.:*/]+$/i)
			.describe('A range such as 192.0.2.0/24.'),
	}),
	'transitions.getForPageTitle': z
		.strictObject({
			pageTitle: z.string().min(1).describe('The title of the page.'),
			idSite: recordId.describe('Id of the website.'),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			limitBeforeGrouping: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows before the rest is summed up as others.'),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'transitions.getForPageUrl': z
		.strictObject({
			pageUrl: address.describe('The full address of the page.'),
			idSite: recordId.describe('Id of the website.'),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			limitBeforeGrouping: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows before the rest is summed up as others.'),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'transitions.getForAction': z
		.strictObject({
			actionName: z
				.string()
				.min(1)
				.describe('The address or the title of the page.'),
			actionType: z.enum(['url', 'title']).describe('What actionName is.'),
			idSite: recordId.describe('Id of the website.'),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			limitBeforeGrouping: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows before the rest is summed up as others.'),
			parts: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only these parts, with commas between them: internalReferrers, followingActions, externalReferrers.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'transitions.isPeriodAllowed': z
		.strictObject({
			idSite: recordId.describe('Id of the website.'),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'locations.listCountries': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'locations.listContinents': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'locations.listRegions': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'locations.listCities': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'locations.countCountries': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'locations.listCountryNames': z.strictObject({}),
	'locations.getFromIp': z.strictObject({
		ip: ipAddress.describe('The IP address to look up.'),
		provider: column
			.optional()
			.describe(
				'The location provider to ask. Left out, it is the one in use.',
			),
	}),
	'userIds.list': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'visitorLanguages.list': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'visitorLanguages.listLocales': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'users.list': z.strictObject({
		userLogins: z
			.string()
			.min(1)
			.optional()
			.describe('Only these login names, with commas between them.'),
		filter_limit: z
			.number()
			.int()
			.min(-1)
			.optional()
			.describe('How many rows. -1 gives all of them.'),
		filter_offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many rows to skip.'),
	}),
	'users.listLogins': z.strictObject({}),
	'users.get': z.strictObject({
		userLogin: login.describe('The login name of a user.'),
	}),
	'users.getByEmail': z.strictObject({
		userEmail: z.email().describe('The email address of the user.'),
	}),
	'users.listWithRole': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to return at most.'),
		offset: z.number().int().min(0).optional().describe('How many to skip.'),
		filter_search: z
			.string()
			.min(1)
			.optional()
			.describe('A part of the login name or email address.'),
		filter_access: z
			.enum(['noaccess', 'some', 'view', 'write', 'admin', 'superuser'])
			.optional()
			.describe('Only this level of access.'),
		filter_status: z
			.enum(['active', 'pending', 'expired'])
			.optional()
			.describe('Only users with this state of their invitation.'),
	}),
	'users.listSuperUsers': z.strictObject({}),
	'users.amISuperUser': z.strictObject({}),
	'users.exists': z.strictObject({
		userLogin: login.describe('The login name of a user.'),
	}),
	'users.emailExists': z.strictObject({
		userEmail: z.email().describe('The email address of the user.'),
	}),
	'users.getLoginByEmail': z.strictObject({
		userEmail: z.email().describe('The email address of the user.'),
	}),
	'users.getPreference': z.strictObject({
		preferenceName: column.describe(
			'The preference: defaultReport, defaultReportDate or themeMode.',
		),
		userLogin: login
			.optional()
			.describe('The login name of a user. Left out, it is your own.'),
	}),
	'users.listPreferences': z.strictObject({
		preferenceNames: z
			.array(column)
			.min(1)
			.describe('The preferences, such as defaultReport.'),
	}),
	'access.listRoles': z.strictObject({}),
	'access.listCapabilities': z.strictObject({}),
	'access.listSitesByUser': z.strictObject({
		access: column.describe(
			'A role or capability, such as view or tagmanager_write.',
		),
	}),
	'access.listForSite': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
	}),
	'access.listUsersWithAccess': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		access: column.describe(
			'A role or capability, such as view or tagmanager_write.',
		),
	}),
	'access.listForUser': z.strictObject({
		userLogin: login.describe('The login name of a user.'),
	}),
	'access.searchForUser': z.strictObject({
		userLogin: login.describe('The login name of a user.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to return at most.'),
		offset: z.number().int().min(0).optional().describe('How many to skip.'),
		filter_search: z
			.string()
			.min(1)
			.optional()
			.describe('A part of the name or address of the website.'),
		filter_access: z
			.enum(['noaccess', 'some', 'view', 'write', 'admin', 'superuser'])
			.optional()
			.describe('Only this level of access.'),
	}),
	'visitFrequency.getSummary': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			columns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'visitTimes.listByVisitorHour': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'visitTimes.listBySiteHour': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			hideFutureHoursWhenToday: z
				.boolean()
				.optional()
				.describe('Leave out the hours of today that are still to come.'),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'visitTimes.listByWeekday': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'engagement.listByDuration': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'engagement.listByPageCount': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'engagement.listByDaysSinceLast': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'engagement.listByVisitCount': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'visitsSummary.get': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			columns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'visitsSummary.getVisits': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'visitsSummary.getUniqueVisitors': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'visitsSummary.getUsers': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'visitsSummary.getActions': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'visitsSummary.getMaxActions': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'visitsSummary.getBounceCount': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'visitsSummary.getConvertedVisits': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'visitsSummary.getTotalDuration': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'visitsSummary.getTotalDurationText': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'bandwidth.getSummary': z
		.strictObject({
			idSite: sites.describe(
				'Id of the website, several with commas between them, or all.',
			),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.describe('The length of one period. With range, give two dates.'),
			date: when.describe(
				'A day such as 2026-12-01, today or yesterday, for the period around it. For several periods: last30, previous7, or two days with a comma between them.',
			),
			segment: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only visits that match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
				),
			columns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
			filter_limit: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('How many rows. -1 gives all of them.'),
			filter_offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many rows to skip.'),
			filter_sort_column: column
				.optional()
				.describe('The metric to sort by, such as nb_visits.'),
			filter_sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Sort upwards or downwards.'),
			filter_pattern: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only rows whose label matches this text or regular expression.',
				),
			showColumns: columns
				.optional()
				.describe(
					'Only these metrics, with commas between them, such as nb_visits,bounce_rate.',
				),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'alerts.getPastValues': z.strictObject({
		idAlert: recordId.describe('Id of the alert.'),
		subPeriodN: z
			.number()
			.int()
			.min(0)
			.describe('How many periods back. 0 is the current one.'),
	}),
	'alerts.get': z.strictObject({
		idAlert: recordId.describe('Id of the alert.'),
	}),
	'alerts.list': z.strictObject({
		idSites: siteList.describe('Ids of websites.'),
		ifSuperUserReturnAllAlerts: z
			.boolean()
			.optional()
			.describe('Give a super user the alerts of every user.'),
	}),
	'alerts.listTriggered': z.strictObject({
		idSites: siteList.describe('Ids of websites.'),
	}),
	'tagManager.listContexts': z.strictObject({}),
	'tagManager.listEnvironments': z.strictObject({}),
	'tagManager.listPublishableEnvironments': z.strictObject({
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
	}),
	'tagManager.listFireLimits': z.strictObject({}),
	'tagManager.listComparisons': z.strictObject({}),
	'tagManager.listTagTypes': z.strictObject({
		idContext: z
			.enum(['web', 'android', 'ios'])
			.describe('Where the container runs.'),
	}),
	'tagManager.listTriggerTypes': z.strictObject({
		idContext: z
			.enum(['web', 'android', 'ios'])
			.describe('Where the container runs.'),
	}),
	'tagManager.listVariableTypes': z.strictObject({
		idContext: z
			.enum(['web', 'android', 'ios'])
			.describe('Where the container runs.'),
	}),
	'containers.list': z.strictObject({
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
	}),
	'containers.get': z.strictObject({
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
	}),
	'containers.getEmbedCode': z.strictObject({
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		environment: column.describe(
			'The environment, such as live, staging or dev.',
		),
	}),
	'containers.getInstallInstructions': z.strictObject({
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		environment: column.describe(
			'The environment, such as live, staging or dev.',
		),
		jsFramework: z
			.enum(['react'])
			.optional()
			.describe('Give the steps for this framework.'),
	}),
	'containerVersions.list': z.strictObject({
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
	}),
	'containerVersions.get': z.strictObject({
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		idContainerVersion: recordId.describe(
			'Id of the version. The draft has one too, under draft in containers.get.',
		),
	}),
	'containerVersions.export': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		idContainerVersion: recordId
			.optional()
			.describe('Id of the version. Left out, it is the draft.'),
	}),
	'tags.list': z.strictObject({
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		idContainerVersion: recordId.describe(
			'Id of the version. The draft has one too, under draft in containers.get.',
		),
	}),
	'tags.get': z.strictObject({
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		idContainerVersion: recordId.describe(
			'Id of the version. The draft has one too, under draft in containers.get.',
		),
		idTag: recordId.describe('Id of the tag.'),
	}),
	'triggers.list': z.strictObject({
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		idContainerVersion: recordId.describe(
			'Id of the version. The draft has one too, under draft in containers.get.',
		),
	}),
	'triggers.get': z.strictObject({
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		idContainerVersion: recordId.describe(
			'Id of the version. The draft has one too, under draft in containers.get.',
		),
		idTrigger: recordId.describe('Id of the trigger.'),
	}),
	'triggers.listReferences': z.strictObject({
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		idContainerVersion: recordId.describe(
			'Id of the version. The draft has one too, under draft in containers.get.',
		),
		idTrigger: recordId.describe('Id of the trigger.'),
	}),
	'variables.list': z.strictObject({
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		idContainerVersion: recordId.describe(
			'Id of the version. The draft has one too, under draft in containers.get.',
		),
	}),
	'variables.get': z.strictObject({
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		idContainerVersion: recordId.describe(
			'Id of the version. The draft has one too, under draft in containers.get.',
		),
		idVariable: recordId.describe('Id of the variable.'),
	}),
	'variables.listAvailable': z.strictObject({
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		idContainerVersion: recordId.describe(
			'Id of the version. The draft has one too, under draft in containers.get.',
		),
	}),
	'variables.listReferences': z.strictObject({
		idSite: sites.describe(
			'Id of the website, several with commas between them, or all.',
		),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		idContainerVersion: recordId.describe(
			'Id of the version. The draft has one too, under draft in containers.get.',
		),
		idVariable: recordId.describe('Id of the variable.'),
	}),
	'annotations.create': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		date: onDay.describe('The day, such as 2026-12-01, today or yesterday.'),
		note: z.string().trim().min(1).max(255).describe('The text.'),
		starred: z.boolean().optional().describe('Mark it with a star.'),
	}),
	'annotations.update': z
		.strictObject({
			idSite: recordId.describe('Id of the website.'),
			idNote: recordId.describe('Id of the note.'),
			date: onDay.optional().describe('The day, such as 2026-12-01.'),
			note: z.string().trim().min(1).max(255).optional().describe('The text.'),
			starred: z.boolean().optional().describe('Mark it with a star.'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['idSite', 'idNote'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'annotations.delete': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		idNote: recordId.describe('Id of the note.'),
	}),
	'annotations.deleteAll': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
	}),
	'trackingFailures.delete': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		idFailure: recordId.describe(
			'The idfailure of an entry in trackingFailures.list.',
		),
	}),
	'trackingFailures.deleteAll': z.strictObject({}),
	'customDimensions.create': z
		.strictObject({
			idSite: recordId.describe('Id of the website.'),
			name: z
				.string()
				.trim()
				.min(1)
				.max(255)
				.describe('Name of the dimension.'),
			scope: z
				.enum(['visit', 'action'])
				.describe(
					'Whether it belongs to a visit or to an action. This can never be changed.',
				),
			active: z.boolean().describe('Track it from now on.'),
			extractions: extractions
				.optional()
				.describe(
					'Read the value from the page itself. Only for the scope action.',
				),
			caseSensitive: z
				.boolean()
				.optional()
				.describe('Tell capital letters apart when it reads the value.'),
			description: z
				.string()
				.trim()
				.min(1)
				.max(255)
				.optional()
				.describe('What it is for.'),
		})
		.refine(
			({ scope, extractions: rules }) => scope === 'action' || !rules?.length,
			'Only the scope action takes extractions',
		),
	'customDimensions.update': z.strictObject({
		idDimension: recordId.describe('Id of a custom dimension.'),
		idSite: recordId.describe('Id of the website.'),
		name: z.string().trim().min(1).max(255).describe('Name of the dimension.'),
		active: z.boolean().describe('Track it from now on.'),
		extractions: extractions.describe(
			'Read the value from the page itself. An empty list removes the rules. The scope visit takes none.',
		),
		caseSensitive: z
			.boolean()
			.optional()
			.describe('Tell capital letters apart. Left out, it stays as it is.'),
		description: z
			.string()
			.trim()
			.min(1)
			.max(255)
			.optional()
			.describe('What it is for. Left out, it stays as it is.'),
	}),
	'dashboards.create': z.strictObject({
		login: login.describe('The login name of the user it is for.'),
		dashboardName: z
			.string()
			.trim()
			.min(1)
			.max(100)
			.describe('Name of the dashboard.'),
		addDefaultWidgets: z
			.boolean()
			.optional()
			.describe('Start with the default widgets. false starts empty.'),
	}),
	'dashboards.copyToUser': z.strictObject({
		idDashboard: recordId.describe('Id of your dashboard.'),
		copyToUser: login.describe('The login name of the other user.'),
		dashboardName: z
			.string()
			.trim()
			.min(1)
			.max(100)
			.describe('Name of the copy.'),
	}),
	'dashboards.reset': z.strictObject({
		idDashboard: recordId.describe('Id of the dashboard.'),
		login: login
			.optional()
			.describe('The login name of a user. Left out, it is your own.'),
	}),
	'dashboards.delete': z.strictObject({
		idDashboard: recordId.describe('Id of the dashboard.'),
		login: login
			.optional()
			.describe('The login name of a user. Left out, it is your own.'),
	}),
	'goals.create': z
		.strictObject({
			idSite: recordId.describe('Id of the website.'),
			name: z.string().trim().min(1).max(50).describe('Name of the goal.'),
			matchAttribute: z
				.enum([
					'url',
					'title',
					'file',
					'external_website',
					'manually',
					'visit_duration',
					'event_action',
					'event_category',
					'event_name',
				])
				.describe(
					'What has to match. manually is for goals that the website reports itself.',
				),
			pattern: z
				.string()
				.max(255)
				.describe(
					'What to look for: a part of an address, a title, a file, or minutes for visit_duration. Leave it empty for manually.',
				),
			patternType: z
				.enum(['contains', 'exact', 'regex', 'greater_than', ''])
				.describe(
					'How to compare: greater_than for visit_duration, empty for manually, one of the others for a text.',
				),
			caseSensitive: z
				.boolean()
				.optional()
				.describe('Tell capital letters apart.'),
			revenue: z
				.number()
				.min(0)
				.optional()
				.describe('What a conversion is worth. 0 is for no value.'),
			allowMultipleConversionsPerVisit: z
				.boolean()
				.optional()
				.describe('Count more than one conversion in a visit.'),
			description: z
				.string()
				.max(255)
				.optional()
				.describe('A note about the goal. It can be empty.'),
			useEventValueAsRevenue: z
				.boolean()
				.optional()
				.describe(
					'Use the value of an event as revenue. Only for goals on events.',
				),
		})
		.refine(
			goalRule,
			'visit_duration takes greater_than and a number of minutes, exact takes a full address except for titles and events, manually takes no pattern, and useEventValueAsRevenue is for events',
		),
	'goals.update': z
		.strictObject({
			idSite: recordId.describe('Id of the website.'),
			idGoal: recordId.describe('Id of the goal.'),
			name: z.string().trim().min(1).max(50).describe('Name of the goal.'),
			matchAttribute: z
				.enum([
					'url',
					'title',
					'file',
					'external_website',
					'manually',
					'visit_duration',
					'event_action',
					'event_category',
					'event_name',
				])
				.describe(
					'What has to match. manually is for goals that the website reports itself.',
				),
			pattern: z
				.string()
				.max(255)
				.describe(
					'What to look for: a part of an address, a title, a file, or minutes for visit_duration. Leave it empty for manually.',
				),
			patternType: z
				.enum(['contains', 'exact', 'regex', 'greater_than', ''])
				.describe(
					'How to compare: greater_than for visit_duration, empty for manually, one of the others for a text.',
				),
			caseSensitive: z.boolean().describe('Tell capital letters apart.'),
			revenue: z
				.number()
				.min(0)
				.describe('What a conversion is worth. 0 is for no value.'),
			allowMultipleConversionsPerVisit: z
				.boolean()
				.describe('Count more than one conversion in a visit.'),
			description: z
				.string()
				.max(255)
				.describe('A note about the goal. It can be empty.'),
			useEventValueAsRevenue: z
				.boolean()
				.describe(
					'Use the value of an event as revenue. Only for goals on events.',
				),
		})
		.refine(
			goalRule,
			'visit_duration takes greater_than and a number of minutes, exact takes a full address except for titles and events, manually takes no pattern, and useEventValueAsRevenue is for events',
		),
	'goals.delete': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		idGoal: recordId.describe('Id of the goal.'),
	}),
	'trackerTests.start': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		url: address
			.optional()
			.describe(
				'The page to check. Left out, it is the main address of the website.',
			),
	}),
	'languages.setForUser': z.strictObject({
		login: login.describe('The login name of the user.'),
		languageCode: locale.describe('A language code such as de or pt-br.'),
	}),
	'languages.set12HourClock': z.strictObject({
		login: login.describe('The login name of the user.'),
		use12HourClock: z
			.boolean()
			.describe('true for a 12-hour clock, false for a 24-hour clock.'),
	}),
	'users.unblockIps': z.strictObject({}),
	'sms.addPhoneNumber': z.strictObject({
		phoneNumber: phone.describe(
			'The number in international form, such as +4915112345678.',
		),
	}),
	'sms.resendCode': z.strictObject({
		phoneNumber: phone.describe(
			'The number in international form, such as +4915112345678.',
		),
	}),
	'sms.verifyPhoneNumber': z.strictObject({
		phoneNumber: phone.describe('The number in international form.'),
		verificationCode: z
			.string()
			.trim()
			.min(1)
			.describe('The code from the text message.'),
	}),
	'sms.removePhoneNumber': z.strictObject({
		phoneNumber: phone.describe(
			'The number in international form, such as +4915112345678.',
		),
	}),
	'sms.disconnectProvider': z.strictObject({}),
	'sms.setUsersCanManage': z.strictObject({
		delegatedManagement: z
			.boolean()
			.describe('true lets every user set up an own provider.'),
	}),
	'privacy.deleteVisits': z.strictObject({
		visits: visitList.describe(
			'The visits, each with the idSite and idVisit that privacy.findVisits gives.',
		),
	}),
	'scheduledReports.create': z
		.strictObject({
			idSite: recordId.describe('Id of the website.'),
			description: z.string().trim().min(1).max(250).describe('The title.'),
			period: z
				.enum(['day', 'week', 'month', 'never'])
				.describe(
					'How often it is sent. never sends it only through scheduledReports.send.',
				),
			hour: z
				.number()
				.int()
				.min(0)
				.max(23)
				.describe('The hour of the day at which it is sent, in UTC.'),
			reportType: column.describe(
				'How it is sent: email, or mobile for a text message. scheduledReports.listTypes has every way.',
			),
			reportFormat: column.describe(
				'The format, such as pdf, html, csv or tsv, or sms for mobile. scheduledReports.listFormats has them.',
			),
			reports: z
				.array(reportId)
				.min(1)
				.describe(
					'The uniqueId of each report to include, from scheduledReports.listContents. A text message holds one.',
				),
			parameters: delivery.describe('Who gets it, and how it looks.'),
			idSegment: recordId
				.optional()
				.describe('Only visits of this saved segment.'),
			evolutionPeriodFor: z
				.enum(['prev', 'each'])
				.optional()
				.describe(
					'What a graph over time shows: prev for the periods before it, each for the days inside it.',
				),
			evolutionPeriodN: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('How many periods such a graph shows, with prev.'),
			periodParam: z
				.enum(['day', 'week', 'month', 'year'])
				.optional()
				.describe(
					'The length of the period it reports on. Left out, it is the same as how often it is sent.',
				),
		})
		.refine(
			deliveryRule,
			'email needs displayFormat and emailMe, and mobile takes only phoneNumbers',
		)
		.refine(
			({ evolutionPeriodFor: a, evolutionPeriodN: b }) =>
				a !== 'each' || b == null,
			'evolutionPeriodN goes with prev',
		)
		.refine(
			({ reportType, reports }) =>
				reportType !== 'mobile' || reports.length === 1,
			'A text message holds one report',
		),
	'scheduledReports.update': z
		.strictObject({
			idReport: recordId.describe('Id of the scheduled report.'),
			idSite: recordId.describe('Id of the website.'),
			description: z.string().trim().min(1).max(250).describe('The title.'),
			period: z
				.enum(['day', 'week', 'month', 'never'])
				.describe(
					'How often it is sent. never sends it only through scheduledReports.send.',
				),
			hour: z
				.number()
				.int()
				.min(0)
				.max(23)
				.describe('The hour of the day at which it is sent, in UTC.'),
			reportType: column.describe(
				'How it is sent: email, or mobile for a text message. scheduledReports.listTypes has every way.',
			),
			reportFormat: column.describe(
				'The format, such as pdf, html, csv or tsv, or sms for mobile. scheduledReports.listFormats has them.',
			),
			reports: z
				.array(reportId)
				.min(1)
				.describe(
					'The uniqueId of each report to include, from scheduledReports.listContents. A text message holds one.',
				),
			parameters: delivery.describe('Who gets it, and how it looks.'),
			idSegment: recordId
				.nullable()
				.describe('Only visits of this saved segment.'),
			evolutionPeriodFor: z
				.enum(['prev', 'each'])
				.describe(
					'What a graph over time shows: prev for the periods before it, each for the days inside it.',
				),
			evolutionPeriodN: z
				.number()
				.int()
				.min(1)
				.nullable()
				.describe('How many periods such a graph shows, with prev.'),
			periodParam: z
				.enum(['day', 'week', 'month', 'year'])
				.nullable()
				.describe(
					'The length of the period it reports on. null is the same as how often it is sent.',
				),
		})
		.refine(
			deliveryRule,
			'email needs displayFormat and emailMe, and mobile takes only phoneNumbers',
		)
		.refine(
			({ evolutionPeriodFor: a, evolutionPeriodN: b }) =>
				a !== 'each' || b == null,
			'evolutionPeriodN goes with prev',
		)
		.refine(
			({ reportType, reports }) =>
				reportType !== 'mobile' || reports.length === 1,
			'A text message holds one report',
		),
	'scheduledReports.delete': z.strictObject({
		idReport: recordId.describe('Id of the scheduled report.'),
	}),
	'scheduledReports.send': z
		.strictObject({
			idReport: recordId.describe('Id of the scheduled report.'),
			period: z
				.enum(['day', 'week', 'month', 'year', 'range'])
				.optional()
				.describe(
					'The length of the period. Left out, it is the one saved with the report.',
				),
			date: when
				.optional()
				.describe(
					'The day, or two days for a range. Left out, it is the period before the current one.',
				),
			force: z
				.boolean()
				.optional()
				.describe('Send it even when it was already sent for this period.'),
		})
		.refine(ranged, 'A range needs two days, such as 2026-12-01,2026-12-14'),
	'segments.create': z.strictObject({
		name: z.string().trim().min(1).max(255).describe('Name of the segment.'),
		definition: z
			.string()
			.min(1)
			.describe(
				'What has to match, such as countryCode==de;visitDuration>60. A ; means and, a , means or. segments.listFields has the fields.',
			),
		idSite: recordId
			.optional()
			.describe(
				'Only for this website. Left out, it is for all of them, which needs more rights.',
			),
		autoArchive: z
			.boolean()
			.optional()
			.describe(
				'Prepare its reports ahead of time, which adds work for the server.',
			),
	}),
	'segments.update': z.strictObject({
		idSegment: recordId.describe('Id of the saved segment.'),
		name: z.string().trim().min(1).max(255).describe('Name of the segment.'),
		definition: z
			.string()
			.min(1)
			.describe('What has to match, such as countryCode==de;visitDuration>60.'),
		idSite: z
			.union([recordId, z.literal(0)])
			.nullable()
			.describe(
				'Id of the website it belongs to. null or 0 is for all websites, and 0 is what segments.get shows for that.',
			),
		autoArchive: z.boolean().describe('Prepare its reports ahead of time.'),
		enabledAllUsers: z
			.boolean()
			.describe('Show it to every user. Only a super user can change this.'),
	}),
	'segments.star': z.strictObject({
		idSegment: recordId.describe('Id of the saved segment.'),
	}),
	'segments.unstar': z.strictObject({
		idSegment: recordId.describe('Id of the saved segment.'),
	}),
	'segments.delete': z.strictObject({
		idSegment: recordId.describe('Id of the saved segment.'),
	}),
	'sites.create': z.strictObject({
		siteName: z.string().trim().min(1).max(90).describe('Name of the website.'),
		urls: z
			.array(address)
			.min(1)
			.describe('The addresses of the website, the main one first.'),
		ecommerce: z.boolean().optional().describe('Track orders and carts.'),
		siteSearch: z
			.boolean()
			.optional()
			.describe('Track what people search for on the website.'),
		searchKeywordParameters: listText
			.optional()
			.describe(
				'Address parameters that hold a search word, with commas between them. An empty text uses the defaults.',
			),
		searchCategoryParameters: listText
			.optional()
			.describe(
				'Address parameters that hold a search category, with commas between them.',
			),
		excludedIps: listText
			.optional()
			.describe(
				'IP addresses that are not tracked, with commas between them. stands for any number.',
			),
		excludedQueryParameters: listText
			.optional()
			.describe(
				'Address parameters to cut before saving, with commas between them.',
			),
		excludedUserAgents: listText
			.optional()
			.describe(
				'Visits are not tracked when the user agent contains one of these, with commas between them.',
			),
		excludedReferrers: listText
			.optional()
			.describe(
				'Addresses that never count as a referrer, with commas between them.',
			),
		timezone: zone.optional().describe('A time zone such as Europe/Berlin.'),
		currency: currency.optional().describe('A currency such as EUR.'),
		group: z
			.string()
			.trim()
			.min(1)
			.optional()
			.describe(
				'Name of a group. Needs a super user: Matomo ignores it for anyone else.',
			),
		startDate: day.optional().describe('First day with reports.'),
		keepURLFragments: z
			.union([z.literal(0), z.literal(1), z.literal(2)])
			.optional()
			.describe(
				'1 keeps the part after # in page addresses, 2 cuts it, 0 follows the server.',
			),
		excludeUnknownUrls: z
			.boolean()
			.optional()
			.describe('Track only pages on the addresses of this website.'),
		type: column
			.optional()
			.describe('website, mobileapp, or another type of this server.'),
		description: z
			.string()
			.trim()
			.min(1)
			.max(255)
			.optional()
			.describe('What the website is for.'),
	}),
	'sites.update': z
		.strictObject({
			idSite: recordId.describe('Id of the website.'),
			siteName: z
				.string()
				.trim()
				.min(1)
				.max(90)
				.optional()
				.describe('Name of the website.'),
			urls: z
				.array(address)
				.min(1)
				.optional()
				.describe(
					'The addresses of the website, the main one first. This replaces all of them.',
				),
			ecommerce: z.boolean().optional().describe('Track orders and carts.'),
			siteSearch: z
				.boolean()
				.optional()
				.describe('Track what people search for on the website.'),
			searchKeywordParameters: listText
				.optional()
				.describe(
					'Address parameters that hold a search word, with commas between them. An empty text uses the defaults.',
				),
			searchCategoryParameters: listText
				.optional()
				.describe(
					'Address parameters that hold a search category, with commas between them.',
				),
			excludedIps: listText
				.optional()
				.describe(
					'IP addresses that are not tracked, with commas between them. stands for any number.',
				),
			excludedQueryParameters: listText
				.optional()
				.describe(
					'Address parameters to cut before saving, with commas between them.',
				),
			excludedUserAgents: listText
				.optional()
				.describe(
					'Visits are not tracked when the user agent contains one of these, with commas between them.',
				),
			excludedReferrers: listText
				.optional()
				.describe(
					'Addresses that never count as a referrer, with commas between them.',
				),
			timezone: zone
				.optional()
				.describe(
					'A time zone such as Europe/Berlin. Reports of past days are not made again.',
				),
			currency: currency.optional().describe('A currency such as EUR.'),
			group: z
				.string()
				.trim()
				.min(1)
				.optional()
				.describe(
					'Name of a group. Needs a super user: Matomo ignores it for anyone else.',
				),
			startDate: day.optional().describe('First day with reports.'),
			keepURLFragments: z
				.union([z.literal(0), z.literal(1), z.literal(2)])
				.optional()
				.describe(
					'1 keeps the part after # in page addresses, 2 cuts it, 0 follows the server.',
				),
			excludeUnknownUrls: z
				.boolean()
				.optional()
				.describe('Track only pages on the addresses of this website.'),
			type: column
				.optional()
				.describe('website, mobileapp, or another type of this server.'),
			description: z
				.string()
				.trim()
				.min(1)
				.max(255)
				.optional()
				.describe('What the website is for.'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['idSite', 'idNote'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'sites.delete': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
	}),
	'sites.addUrls': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		urls: z.array(address).min(1).describe('The addresses to add.'),
	}),
	'sites.replaceUrls': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		urls: z.array(address).describe('Every address except the main one.'),
	}),
	'siteDefaults.setExcludedIps': z.strictObject({
		excludedIps: listText.describe(
			'The addresses, with commas between them. stands for any number. An empty text removes them all.',
		),
	}),
	'siteDefaults.setSearchParameters': z.strictObject({
		searchKeywordParameters: z
			.string()
			.trim()
			.min(1)
			.describe(
				'Parameters that hold a search word, with commas between them.',
			),
		searchCategoryParameters: z
			.string()
			.trim()
			.min(1)
			.describe('Parameters that hold a category, with commas between them.'),
	}),
	'siteDefaults.setExcludedUserAgents': z.strictObject({
		excludedUserAgents: listText.describe(
			'Parts of user agents, with commas between them. An empty text removes them all.',
		),
	}),
	'siteDefaults.setExcludedReferrers': z.strictObject({
		excludedReferrers: listText.describe(
			'Addresses, with commas between them. An empty text removes them all.',
		),
	}),
	'siteDefaults.setKeepUrlFragments': z.strictObject({
		enabled: z.boolean().describe('true keeps the part after #.'),
	}),
	'siteDefaults.setCurrency': z.strictObject({
		defaultCurrency: currency.describe('A currency such as EUR.'),
	}),
	'siteDefaults.setTimezone': z.strictObject({
		defaultTimezone: zone.describe(
			'A time zone such as Europe/Berlin or UTC+2.',
		),
	}),
	'siteDefaults.setQueryParameterExclusion': z
		.strictObject({
			exclusionType: z
				.enum(['common_session_parameters', 'matomo_recommended_pii', 'custom'])
				.describe(
					'The list to use: session ids, everything that Matomo advises to cut, or your own.',
				),
			queryParamsToExclude: z
				.string()
				.trim()
				.min(1)
				.optional()
				.describe('The parameters for custom, with commas between them.'),
		})
		.refine(
			({ exclusionType, queryParamsToExclude }) =>
				(exclusionType === 'custom') === (queryParamsToExclude !== undefined),
			'Give queryParamsToExclude for custom, and only then',
		),
	'locations.setProvider': z.strictObject({
		providerId: column.describe(
			'Id of the provider, such as geoip2php or default.',
		),
	}),
	'users.setPreference': z.strictObject({
		userLogin: login.describe('The login name of a user.'),
		preferenceName: column.describe(
			'The preference: defaultReport, defaultReportDate or themeMode.',
		),
		preferenceValue: z
			.union([z.string().min(1), z.number()])
			.describe(
				'The value: a website id or MultiSites for defaultReport, a period such as yesterday or last7 for defaultReportDate.',
			),
	}),
	'users.invite': z.strictObject({
		userLogin: login.describe('The login name for the new user.'),
		email: z.email().describe('Where the invitation goes.'),
		initialIdSite: recordId.describe(
			'Id of the website the person may view. Change it later with access.set.',
		),
		expiryInDays: z
			.number()
			.int()
			.min(1)
			.max(365)
			.optional()
			.describe('How many days the invitation works.'),
	}),
	'users.resendInvite': z.strictObject({
		userLogin: login.describe('The login name of a user.'),
		expiryInDays: z
			.number()
			.int()
			.min(1)
			.max(365)
			.optional()
			.describe('How many days the invitation works.'),
	}),
	'users.delete': z.strictObject({
		userLogin: login.describe('The login name of a user.'),
	}),
	'users.signOut': z.strictObject({
		userLogin: login.describe('The login name of a user.'),
	}),
	'access.set': z.strictObject({
		userLogin: login.describe('The login name of a user.'),
		access: z
			.union([column, z.array(column).min(1)])
			.describe(
				'noaccess, a role from access.listRoles such as view, write or admin, or a list with one role and capabilities.',
			),
		idSites: siteList.describe('Ids of websites.'),
	}),
	'access.addCapabilities': z.strictObject({
		userLogin: login.describe('The login name of a user.'),
		capabilities: z
			.array(column)
			.min(1)
			.describe('Ids from access.listCapabilities.'),
		idSites: siteList.describe('Ids of websites.'),
	}),
	'access.removeCapabilities': z.strictObject({
		userLogin: login.describe('The login name of a user.'),
		capabilities: z
			.array(column)
			.min(1)
			.describe('Ids from access.listCapabilities.'),
		idSites: siteList.describe('Ids of websites.'),
	}),
	'aiProviders.setDataSettings': z.strictObject({
		enabledCategories: z
			.array(column)
			.describe(
				'Every kind of data that may be sent, by the ids of aiProviders.getDataSettings. An empty list allows none.',
			),
	}),
	'aiProviders.disconnect': z.strictObject({
		providerId: column.describe('Id of the provider.'),
	}),
	'alerts.create': z
		.strictObject({
			name: z.string().trim().min(1).max(100).describe('Name of the alert.'),
			idSites: siteList.describe('Ids of the websites to watch.'),
			period: z
				.enum(['day', 'week', 'month'])
				.describe('How long the period is that it checks.'),
			metric: column.describe(
				'The metric to watch, such as nb_visits or sum_visit_length.',
			),
			metricCondition: z
				.enum([
					'less_than',
					'greater_than',
					'decrease_more_than',
					'increase_more_than',
					'percentage_decrease_more_than',
					'percentage_increase_more_than',
				])
				.describe('When to message people.'),
			metricValue: z.number().describe('The limit.'),
			comparedTo: z
				.union([z.literal(1), z.literal(7), z.literal(12), z.literal(365)])
				.describe(
					'How many periods back to compare with: 1, 7 or 365 for a day, 1 for a week, 1 or 12 for a month.',
				),
			reportUniqueId: reportId.describe(
				'The uniqueId of the report from reports.listAvailable, such as VisitsSummary_get.',
			),
			reportMediums: z
				.array(z.enum(['email', 'mobile', 'slack', 'teams']))
				.min(1)
				.describe('How to message people.'),
			emailMe: z.boolean().describe('Email your own user.'),
			additionalEmails: z
				.array(z.email())
				.describe('Other people to email. It can be empty.'),
			phoneNumbers: z
				.array(phone)
				.describe(
					'Phone numbers of your own user that are verified, for mobile. It can be empty.',
				),
			reportCondition: z
				.enum([
					'matches_exactly',
					'does_not_match_exactly',
					'matches_regex',
					'does_not_match_regex',
					'contains',
					'does_not_contain',
					'starts_with',
					'does_not_start_with',
					'ends_with',
					'does_not_end_with',
				])
				.optional()
				.describe(
					'Watch only rows whose label compares like this with reportValue.',
				),
			reportValue: z
				.string()
				.min(1)
				.refine((value) => value !== '0', 'Matomo takes 0 as no text')
				.optional()
				.describe(
					'The text to compare the labels with. Matomo takes 0 as no text, so it is refused.',
				),
			slackChannelID: z
				.string()
				.optional()
				.describe('Id of the channel, for slack. It can be empty.'),
			msTeamsWebhookUrl: z
				.union([z.literal(''), secretAddress])
				.optional()
				.describe('Address of the webhook, for teams. It can be empty.'),
			description: z
				.string()
				.max(255)
				.optional()
				.describe('A note about the alert. It can be empty.'),
		})
		.refine(
			({ reportCondition: a, reportValue: b }) => (a == null) === (b == null),
			'Give reportCondition and reportValue together',
		)
		.refine(
			alertRule,
			'comparedTo has to fit the period, and each way in reportMediums needs someone to message: emailMe or additionalEmails, phoneNumbers, slackChannelID or msTeamsWebhookUrl',
		),
	'alerts.update': z
		.strictObject({
			idAlert: recordId.describe('Id of the alert.'),
			name: z.string().trim().min(1).max(100).describe('Name of the alert.'),
			idSites: siteList.describe('Ids of the websites to watch.'),
			period: z
				.enum(['day', 'week', 'month'])
				.describe('How long the period is that it checks.'),
			metric: column.describe(
				'The metric to watch, such as nb_visits or sum_visit_length.',
			),
			metricCondition: z
				.enum([
					'less_than',
					'greater_than',
					'decrease_more_than',
					'increase_more_than',
					'percentage_decrease_more_than',
					'percentage_increase_more_than',
				])
				.describe('When to message people.'),
			metricValue: z.number().describe('The limit.'),
			comparedTo: z
				.union([z.literal(1), z.literal(7), z.literal(12), z.literal(365)])
				.describe(
					'How many periods back to compare with: 1, 7 or 365 for a day, 1 for a week, 1 or 12 for a month.',
				),
			reportUniqueId: reportId.describe(
				'The uniqueId of the report from reports.listAvailable, such as VisitsSummary_get.',
			),
			reportMediums: z
				.array(z.enum(['email', 'mobile', 'slack', 'teams']))
				.min(1)
				.describe('How to message people.'),
			emailMe: z.boolean().describe('Email your own user.'),
			additionalEmails: z
				.array(z.email())
				.describe('Other people to email. It can be empty.'),
			phoneNumbers: z
				.array(phone)
				.describe(
					'Phone numbers of your own user that are verified, for mobile. It can be empty.',
				),
			reportCondition: z
				.enum([
					'matches_exactly',
					'does_not_match_exactly',
					'matches_regex',
					'does_not_match_regex',
					'contains',
					'does_not_contain',
					'starts_with',
					'does_not_start_with',
					'ends_with',
					'does_not_end_with',
				])
				.nullable()
				.describe(
					'Watch only rows whose label compares like this with reportValue.',
				),
			reportValue: z
				.string()
				.min(1)
				.refine((value) => value !== '0', 'Matomo takes 0 as no text')
				.nullable()
				.describe(
					'The text to compare the labels with. Matomo takes 0 as no text, so it is refused.',
				),
			slackChannelID: z
				.string()
				.describe('Id of the channel, for slack. It can be empty.'),
			msTeamsWebhookUrl: z
				.union([z.literal(''), secretAddress])
				.describe('Address of the webhook, for teams. It can be empty.'),
			description: z
				.string()
				.max(255)
				.describe('A note about the alert. It can be empty.'),
		})
		.refine(
			({ reportCondition: a, reportValue: b }) => (a == null) === (b == null),
			'Give reportCondition and reportValue together',
		)
		.refine(
			alertRule,
			'comparedTo has to fit the period, and each way in reportMediums needs someone to message: emailMe or additionalEmails, phoneNumbers, slackChannelID or msTeamsWebhookUrl',
		),
	'alerts.delete': z.strictObject({
		idAlert: recordId.describe('Id of the alert.'),
	}),
	'containers.create': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		context: z
			.enum(['web', 'android', 'ios'])
			.describe('Where it runs. This can not be changed later.'),
		name: z.string().trim().min(1).max(50).describe('Name of the container.'),
		description: z.string().max(1000).optional().describe('What it is for.'),
		ignoreGtmDataLayer: z
			.boolean()
			.optional()
			.describe('Do not read values that were meant for Google Tag Manager.'),
		isTagFireLimitAllowedInPreviewMode: z
			.boolean()
			.optional()
			.describe('Keep to the fire limits in a preview.'),
		activelySyncGtmDataLayer: z
			.boolean()
			.optional()
			.describe('Take over new events from Google Tag Manager.'),
	}),
	'containers.createDefault': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
	}),
	'containers.update': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		name: z.string().trim().min(1).max(50).describe('Name of the container.'),
		description: z
			.string()
			.max(1000)
			.describe('What it is for. It can be empty.'),
		ignoreGtmDataLayer: z
			.boolean()
			.describe('Do not read values that were meant for Google Tag Manager.'),
		isTagFireLimitAllowedInPreviewMode: z
			.boolean()
			.describe('Keep to the fire limits in a preview.'),
		activelySyncGtmDataLayer: z
			.boolean()
			.describe('Take over new events from Google Tag Manager.'),
	}),
	'containers.delete': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
	}),
	'containers.enablePreview': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		idContainerVersion: recordId
			.optional()
			.describe('Id of the version. Left out, it is the draft.'),
	}),
	'containers.disablePreview': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		idContainerVersion: recordId
			.optional()
			.describe('Id of the version. Left out, it is the draft.'),
	}),
	'containerVersions.import': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		exportedContainerVersion: exported.describe(
			'What containerVersions.export returned.',
		),
		backupName: z
			.string()
			.trim()
			.min(1)
			.max(50)
			.describe('Name for the version that keeps the old draft.'),
	}),
	'containerVersions.create': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		name: z.string().trim().min(1).max(50).describe('Name of the version.'),
		description: z.string().max(1000).optional().describe('What changed.'),
		idContainerVersion: recordId
			.optional()
			.describe('Id of the version to copy. Left out, it is the draft.'),
	}),
	'containerVersions.update': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		idContainerVersion: recordId.describe(
			'Id of the version. The draft has one too, under draft in containers.get.',
		),
		name: z.string().trim().min(1).max(50).describe('Name of the version.'),
		description: z
			.string()
			.max(1000)
			.describe('What changed. It can be empty.'),
	}),
	'containerVersions.publish': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		idContainerVersion: recordId.describe(
			'Id of the version. The draft has one too, under draft in containers.get.',
		),
		environment: column.describe(
			'The environment, such as live, staging or dev.',
		),
	}),
	'containerVersions.delete': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		idContainerVersion: recordId.describe(
			'Id of the version. The draft has one too, under draft in containers.get.',
		),
	}),
	'tags.create': z
		.strictObject({
			idSite: recordId.describe('Id of the website.'),
			idContainer: containerId.describe(
				'Id of the container, such as 6OMh6taM.',
			),
			idContainerVersion: recordId.describe(
				'Id of the version. The draft has one too, under draft in containers.get.',
			),
			type: column.describe(
				'The type, such as CustomHtml or Matomo, from tagManager.listTagTypes.',
			),
			name: z.string().trim().min(1).max(50).describe('Name of the tag.'),
			parameters: z
				.record(z.string().regex(/^\w+$/), setting)
				.describe(
					'The values of the tag type, by the names that tagManager.listTagTypes shows.',
				),
			fireTriggerIds: z
				.array(recordId)
				.min(1)
				.describe('Ids of the triggers that run the tag.'),
			blockTriggerIds: z
				.array(recordId)
				.optional()
				.describe('Ids of the triggers that stop it.'),
			fireLimit: column
				.optional()
				.describe(
					'How often it may run. tagManager.listFireLimits has the values, such as unlimited.',
				),
			fireDelay: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Milliseconds to wait before it runs.'),
			priority: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Lower numbers run first. The default is 999.'),
			startDate: moment
				.optional()
				.describe(
					'Do not run before this moment, in UTC, such as 2026-12-01 09:00:00.',
				),
			endDate: moment
				.optional()
				.describe('Do not run after this moment, in UTC.'),
			description: z
				.string()
				.max(1000)
				.optional()
				.describe('A note about the tag. It can be empty.'),
		})
		.refine(
			({ startDate: a, endDate: b }) => !a || !b || a < b,
			'startDate has to come before endDate',
		),
	'tags.update': z
		.strictObject({
			idSite: recordId.describe('Id of the website.'),
			idContainer: containerId.describe(
				'Id of the container, such as 6OMh6taM.',
			),
			idContainerVersion: recordId.describe(
				'Id of the version. The draft has one too, under draft in containers.get.',
			),
			idTag: recordId.describe('Id of the tag.'),
			name: z.string().trim().min(1).max(50).describe('Name of the tag.'),
			parameters: z
				.record(z.string().regex(/^\w+$/), setting)
				.describe(
					'The values of the tag type, by the names that tagManager.listTagTypes shows.',
				),
			fireTriggerIds: z
				.array(recordId)
				.min(1)
				.describe('Ids of the triggers that run the tag.'),
			blockTriggerIds: z
				.array(recordId)
				.describe('Ids of the triggers that stop it.'),
			fireLimit: column.describe(
				'How often it may run. tagManager.listFireLimits has the values, such as unlimited.',
			),
			fireDelay: z
				.number()
				.int()
				.min(0)
				.describe('Milliseconds to wait before it runs.'),
			priority: z
				.number()
				.int()
				.min(0)
				.describe('Lower numbers run first. The default is 999.'),
			startDate: moment
				.nullable()
				.describe(
					'Do not run before this moment, in UTC, such as 2026-12-01 09:00:00.',
				),
			endDate: moment
				.nullable()
				.describe('Do not run after this moment, in UTC.'),
			description: z
				.string()
				.max(1000)
				.describe('A note about the tag. It can be empty.'),
		})
		.refine(
			({ startDate: a, endDate: b }) => !a || !b || a < b,
			'startDate has to come before endDate',
		),
	'tags.pause': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		idContainerVersion: recordId.describe(
			'Id of the version. The draft has one too, under draft in containers.get.',
		),
		idTag: recordId.describe('Id of the tag.'),
	}),
	'tags.resume': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		idContainerVersion: recordId.describe(
			'Id of the version. The draft has one too, under draft in containers.get.',
		),
		idTag: recordId.describe('Id of the tag.'),
	}),
	'tags.delete': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		idContainerVersion: recordId.describe(
			'Id of the version. The draft has one too, under draft in containers.get.',
		),
		idTag: recordId.describe('Id of the tag.'),
	}),
	'triggers.create': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		idContainerVersion: recordId.describe(
			'Id of the version. The draft has one too, under draft in containers.get.',
		),
		type: column.describe(
			'The type, such as PageView or AllElementsClick, from tagManager.listTriggerTypes.',
		),
		name: z.string().trim().min(1).max(50).describe('Name of the trigger.'),
		parameters: z
			.record(z.string().regex(/^\w+$/), setting)
			.optional()
			.describe(
				'The values of the trigger type, by the names that tagManager.listTriggerTypes shows. Give {} when it has none.',
			),
		conditions: z
			.array(
				z.strictObject({
					actual: z
						.string()
						.min(1)
						.describe('Name of the variable to look at, such as PageUrl'),
					comparison: column.describe('Such as contains or equals'),
					expected: z.string(),
				}),
			)
			.optional()
			.describe(
				'All of these have to match. tagManager.listComparisons has the comparisons.',
			),
		description: z
			.string()
			.max(1000)
			.optional()
			.describe('A note about the trigger. It can be empty.'),
	}),
	'triggers.update': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		idContainerVersion: recordId.describe(
			'Id of the version. The draft has one too, under draft in containers.get.',
		),
		idTrigger: recordId.describe('Id of the trigger.'),
		name: z.string().trim().min(1).max(50).describe('Name of the trigger.'),
		parameters: z
			.record(z.string().regex(/^\w+$/), setting)
			.describe(
				'The values of the trigger type, by the names that tagManager.listTriggerTypes shows. Give {} when it has none.',
			),
		conditions: z
			.array(
				z.strictObject({
					actual: z
						.string()
						.min(1)
						.describe('Name of the variable to look at, such as PageUrl'),
					comparison: column.describe('Such as contains or equals'),
					expected: z.string(),
				}),
			)
			.describe(
				'All of these have to match. tagManager.listComparisons has the comparisons.',
			),
		description: z
			.string()
			.max(1000)
			.describe('A note about the trigger. It can be empty.'),
	}),
	'triggers.delete': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		idContainerVersion: recordId.describe(
			'Id of the version. The draft has one too, under draft in containers.get.',
		),
		idTrigger: recordId.describe('Id of the trigger.'),
	}),
	'variables.create': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		idContainerVersion: recordId.describe(
			'Id of the version. The draft has one too, under draft in containers.get.',
		),
		type: column.describe(
			'The type, such as DataLayer or Cookie, from tagManager.listVariableTypes.',
		),
		name: z.string().trim().min(1).max(50).describe('Name of the variable.'),
		parameters: z
			.record(z.string().regex(/^\w+$/), setting)
			.optional()
			.describe(
				'The values of the variable type, by the names that tagManager.listVariableTypes shows. Give {} when it has none.',
			),
		defaultValue: z
			.union([z.string(), z.number()])
			.optional()
			.describe('Used when the variable has no value.'),
		lookupTable: z
			.array(
				z.strictObject({
					match_value: z.string(),
					comparison: column,
					out_value: z.string(),
				}),
			)
			.optional()
			.describe('Turns one value into another.'),
		description: z
			.string()
			.max(1000)
			.optional()
			.describe('A note about the variable. It can be empty.'),
	}),
	'variables.update': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		idContainerVersion: recordId.describe(
			'Id of the version. The draft has one too, under draft in containers.get.',
		),
		idVariable: recordId.describe('Id of the variable.'),
		name: z.string().trim().min(1).max(50).describe('Name of the variable.'),
		parameters: z
			.record(z.string().regex(/^\w+$/), setting)
			.describe(
				'The values of the variable type, by the names that tagManager.listVariableTypes shows. Give {} when it has none.',
			),
		defaultValue: z
			.union([z.string(), z.number()])
			.nullable()
			.describe('Used when the variable has no value.'),
		lookupTable: z
			.array(
				z.strictObject({
					match_value: z.string(),
					comparison: column,
					out_value: z.string(),
				}),
			)
			.describe('Turns one value into another.'),
		description: z
			.string()
			.max(1000)
			.describe('A note about the variable. It can be empty.'),
	}),
	'variables.delete': z.strictObject({
		idSite: recordId.describe('Id of the website.'),
		idContainer: containerId.describe('Id of the container, such as 6OMh6taM.'),
		idContainerVersion: recordId.describe(
			'Id of the version. The draft has one too, under draft in containers.get.',
		),
		idVariable: recordId.describe('Id of the variable.'),
	}),
};

export const matomoEndpointOutputSchemas = {
	'aiAgents.getSummary': report,
	'aiProviders.getDataSettings': list,
	'server.getVersion': scalar,
	'server.getPhpVersion': record,
	'server.isPluginActive': scalar,
	'reports.listAvailable': list,
	'reports.getMetadata': list,
	'reports.getProcessed': mapping,
	'reports.getAllMetrics': report,
	'reports.getRowEvolution': mapping,
	'reports.listPages': list,
	'reports.listWidgets': list,
	'reports.listGlossary': list,
	'reports.listMetricGlossary': list,
	'segments.listFields': list,
	'segments.suggestValues': list,
	'actions.getSummary': report,
	'actions.listPageUrls': report,
	'actions.listPageUrlsAfterSearch': report,
	'actions.listPageTitlesAfterSearch': report,
	'actions.listEntryPageUrls': report,
	'actions.listExitPageUrls': report,
	'actions.getPageUrl': report,
	'actions.listPageTitles': report,
	'actions.listEntryPageTitles': report,
	'actions.listExitPageTitles': report,
	'actions.getPageTitle': report,
	'actions.listDownloads': report,
	'actions.getDownload': report,
	'actions.listOutlinks': report,
	'actions.getOutlink': report,
	'actions.listSearchKeywords': report,
	'actions.listSearchesWithoutResults': report,
	'actions.listSearchCategories': report,
	'actions.listFollowingPages': report,
	'annotations.get': record,
	'annotations.list': mapping,
	'annotations.countByDate': mapping,
	'aiChatbots.getSummary': report,
	'aiChatbots.listRequests': report,
	'aiChatbots.listRealTime': report,
	'aiChatbots.listTopPagesRealTime': report,
	'aiChatbots.listPageUrls': report,
	'aiChatbots.listDocumentUrls': report,
	'aiChatbots.listContentPages': report,
	'aiChatbots.listContentDocuments': report,
	'aiChatbots.listBrokenContent': report,
	'aiChatbots.listPagesHumansPrefer': report,
	'aiChatbots.listPagesChatbotsPrefer': report,
	'contents.listNames': report,
	'contents.listPieces': report,
	'trackingFailures.list': list,
	'customDimensions.getReport': report,
	'customDimensions.list': list,
	'customDimensions.listScopes': list,
	'customDimensions.listExtractionFields': list,
	'server.addsPluginTrackers': scalar,
	'database.getOverview': mapping,
	'database.getStatus': mapping,
	'database.getUsageSummary': report,
	'database.listTrackerTables': report,
	'database.listMetricTables': report,
	'database.listMetricTablesByYear': report,
	'database.listReportTables': report,
	'database.listReportTablesByYear': report,
	'database.listAdminTables': report,
	'database.listReportSizes': report,
	'database.listMetricSizes': report,
	'dashboards.list': list,
	'devices.listPlugins': report,
	'devices.listTypes': report,
	'devices.listBrands': report,
	'devices.listModels': report,
	'devices.listOsFamilies': report,
	'devices.listOsVersions': report,
	'devices.listBrowsers': report,
	'devices.listBrowserVersions': report,
	'devices.listBrowserEngines': report,
	'devices.listResolutions': report,
	'devices.listConfigurations': report,
	'events.listCategories': report,
	'events.listActions': report,
	'events.listNames': report,
	'events.listActionsOfCategory': report,
	'events.listNamesOfCategory': report,
	'events.listCategoriesOfAction': report,
	'events.listNamesOfAction': report,
	'events.listActionsOfName': report,
	'events.listCategoriesOfName': report,
	'goals.get': record,
	'goals.list': list,
	'goals.getReport': report,
	'goals.listProductSkus': report,
	'goals.listProductNames': report,
	'goals.listProductCategories': report,
	'goals.listDaysToConversion': report,
	'goals.listVisitsToConversion': report,
	'reports.getGraph': FileOutputSchema,
	'insights.getOverview': report,
	'insights.getMoversOverview': report,
	'insights.listMovers': report,
	'insights.list': report,
	'trackerTests.getResult': mapping,
	'languages.isAvailable': scalar,
	'languages.listCodes': list,
	'languages.listCoverage': list,
	'languages.list': list,
	'languages.getForUser': scalar,
	'languages.uses12HourClock': scalar,
	'visits.getLiveCounters': list,
	'visits.areProfilesEnabled': scalar,
	'visits.list': report,
	'visits.getVisitorProfile': record,
	'visits.getNewestVisitorId': scalar,
	'visits.getNewestTime': scalar,
	'sms.isConfigured': scalar,
	'sms.getProvider': scalar,
	'sms.getCredit': scalar,
	'sms.listPhoneNumbers': mapping,
	'sms.canUsersManage': scalar,
	'sites.listMetrics': report,
	'sites.getMetrics': report,
	'performance.getSummary': report,
	'privacy.findVisits': report,
	'privacy.exportVisits': mapping,
	'privacy.listVisitColumns': list,
	'privacy.listActionColumns': list,
	'referrers.getSummary': report,
	'referrers.listTypes': report,
	'referrers.list': report,
	'referrers.listKeywords': report,
	'referrers.listSearchEnginesOfKeyword': report,
	'referrers.listSearchEngines': report,
	'referrers.listKeywordsOfSearchEngine': report,
	'referrers.listCampaigns': report,
	'referrers.listKeywordsOfCampaign': report,
	'referrers.listWebsites': report,
	'referrers.listUrlsOfWebsite': report,
	'referrers.listSocialNetworks': report,
	'referrers.listAiAssistants': report,
	'referrers.listUrlsOfSocialNetwork': report,
	'referrers.listEntryUrlsOfAiAssistant': report,
	'referrers.listEntryTitlesOfAiAssistant': report,
	'referrers.countSearchEngines': report,
	'referrers.countSocialNetworks': report,
	'referrers.countKeywords': report,
	'referrers.countCampaigns': report,
	'referrers.countWebsites': report,
	'referrers.countAiAssistants': report,
	'referrers.countWebsiteUrls': report,
	'scheduledReports.list': list,
	'scheduledReports.listContents': list,
	'scheduledReports.listTypes': mapping,
	'scheduledReports.listFormats': mapping,
	'scheduledReports.download': FileOutputSchema,
	'segments.canCreate': scalar,
	'segments.get': record,
	'segments.list': list,
	'segments.getTotals': mapping,
	'sites.getTrackingCode': scalar,
	'sites.getImageTrackingCode': scalar,
	'sites.listInGroup': list,
	'sites.listGroups': list,
	'sites.get': record,
	'sites.listUrls': list,
	'sites.list': list,
	'sites.listIds': list,
	'sites.listWithAdminAccess': list,
	'sites.listWithMinimumAccess': list,
	'sites.listWithViewAccess': list,
	'sites.listVisible': list,
	'sites.listIdsWithAdminAccess': list,
	'sites.listIdsWithViewAccess': list,
	'sites.listIdsWithWriteAccess': list,
	'sites.listVisibleIds': list,
	'sites.findIdsByUrl': list,
	'sites.listIdsInTimezones': list,
	'sites.listSettings': list,
	'sites.search': list,
	'sites.listExcludedQueryParameters': list,
	'sites.listExcludedReferrers': list,
	'sites.listTimezonesInUse': list,
	'siteDefaults.getSearchKeywordParameters': scalar,
	'siteDefaults.getSearchCategoryParameters': scalar,
	'siteDefaults.getExcludedQueryParameters': scalar,
	'siteDefaults.getQueryParameterExclusion': scalar,
	'siteDefaults.getExcludedUserAgents': scalar,
	'siteDefaults.getExcludedReferrers': scalar,
	'siteDefaults.getExcludedIps': scalar,
	'siteDefaults.keepsUrlFragments': scalar,
	'siteDefaults.getCurrency': scalar,
	'siteDefaults.getTimezone': scalar,
	'siteDefaults.listCurrencies': mapping,
	'siteDefaults.listCurrencySymbols': mapping,
	'siteDefaults.listTimezones': mapping,
	'siteDefaults.getTimezoneName': scalar,
	'siteDefaults.supportsTimezones': scalar,
	'siteDefaults.getIpRange': list,
	'transitions.getForPageTitle': mapping,
	'transitions.getForPageUrl': mapping,
	'transitions.getForAction': mapping,
	'transitions.isPeriodAllowed': scalar,
	'locations.listCountries': report,
	'locations.listContinents': report,
	'locations.listRegions': report,
	'locations.listCities': report,
	'locations.countCountries': report,
	'locations.listCountryNames': mapping,
	'locations.getFromIp': mapping,
	'userIds.list': report,
	'visitorLanguages.list': report,
	'visitorLanguages.listLocales': report,
	'users.list': list,
	'users.listLogins': list,
	'users.get': record,
	'users.getByEmail': record,
	'users.listWithRole': list,
	'users.listSuperUsers': list,
	'users.amISuperUser': scalar,
	'users.exists': scalar,
	'users.emailExists': scalar,
	'users.getLoginByEmail': scalar,
	'users.getPreference': scalar,
	'users.listPreferences': mapping,
	'access.listRoles': list,
	'access.listCapabilities': list,
	'access.listSitesByUser': mapping,
	'access.listForSite': mapping,
	'access.listUsersWithAccess': list,
	'access.listForUser': list,
	'access.searchForUser': list,
	'visitFrequency.getSummary': report,
	'visitTimes.listByVisitorHour': report,
	'visitTimes.listBySiteHour': report,
	'visitTimes.listByWeekday': report,
	'engagement.listByDuration': report,
	'engagement.listByPageCount': report,
	'engagement.listByDaysSinceLast': report,
	'engagement.listByVisitCount': report,
	'visitsSummary.get': report,
	'visitsSummary.getVisits': report,
	'visitsSummary.getUniqueVisitors': report,
	'visitsSummary.getUsers': report,
	'visitsSummary.getActions': report,
	'visitsSummary.getMaxActions': report,
	'visitsSummary.getBounceCount': report,
	'visitsSummary.getConvertedVisits': report,
	'visitsSummary.getTotalDuration': report,
	'visitsSummary.getTotalDurationText': report,
	'bandwidth.getSummary': report,
	'alerts.getPastValues': list,
	'alerts.get': record,
	'alerts.list': list,
	'alerts.listTriggered': list,
	'tagManager.listContexts': list,
	'tagManager.listEnvironments': list,
	'tagManager.listPublishableEnvironments': list,
	'tagManager.listFireLimits': list,
	'tagManager.listComparisons': list,
	'tagManager.listTagTypes': list,
	'tagManager.listTriggerTypes': list,
	'tagManager.listVariableTypes': list,
	'containers.list': list,
	'containers.get': record,
	'containers.getEmbedCode': scalar,
	'containers.getInstallInstructions': list,
	'containerVersions.list': list,
	'containerVersions.get': record,
	'containerVersions.export': mapping,
	'tags.list': list,
	'tags.get': record,
	'triggers.list': list,
	'triggers.get': record,
	'triggers.listReferences': list,
	'variables.list': list,
	'variables.get': record,
	'variables.listAvailable': list,
	'variables.listReferences': list,
	'annotations.create': record,
	'annotations.update': record,
	'annotations.delete': done,
	'annotations.deleteAll': done,
	'trackingFailures.delete': done,
	'trackingFailures.deleteAll': done,
	'customDimensions.create': outcome,
	'customDimensions.update': done,
	'dashboards.create': outcome,
	'dashboards.copyToUser': outcome,
	'dashboards.reset': done,
	'dashboards.delete': done,
	'goals.create': outcome,
	'goals.update': done,
	'goals.delete': done,
	'trackerTests.start': record,
	'languages.setForUser': done,
	'languages.set12HourClock': done,
	'users.unblockIps': done,
	'sms.addPhoneNumber': done,
	'sms.resendCode': done,
	'sms.verifyPhoneNumber': done,
	'sms.removePhoneNumber': done,
	'sms.disconnectProvider': done,
	'sms.setUsersCanManage': done,
	'privacy.deleteVisits': removed,
	'scheduledReports.create': outcome,
	'scheduledReports.update': done,
	'scheduledReports.delete': done,
	'scheduledReports.send': done,
	'segments.create': outcome,
	'segments.update': done,
	'segments.star': record,
	'segments.unstar': record,
	'segments.delete': done,
	'sites.create': outcome,
	'sites.update': done,
	'sites.delete': done,
	'sites.addUrls': outcome,
	'sites.replaceUrls': done,
	'siteDefaults.setExcludedIps': done,
	'siteDefaults.setSearchParameters': done,
	'siteDefaults.setExcludedUserAgents': done,
	'siteDefaults.setExcludedReferrers': done,
	'siteDefaults.setKeepUrlFragments': done,
	'siteDefaults.setCurrency': done,
	'siteDefaults.setTimezone': done,
	'siteDefaults.setQueryParameterExclusion': done,
	'locations.setProvider': done,
	'users.setPreference': done,
	'users.invite': done,
	'users.resendInvite': done,
	'users.delete': done,
	'users.signOut': done,
	'access.set': done,
	'access.addCapabilities': done,
	'access.removeCapabilities': done,
	'aiProviders.setDataSettings': done,
	'aiProviders.disconnect': done,
	'alerts.create': outcome,
	'alerts.update': done,
	'alerts.delete': done,
	'containers.create': outcome,
	'containers.createDefault': outcome,
	'containers.update': outcome,
	'containers.delete': done,
	'containers.enablePreview': done,
	'containers.disablePreview': done,
	'containerVersions.import': done,
	'containerVersions.create': outcome,
	'containerVersions.update': done,
	'containerVersions.publish': done,
	'containerVersions.delete': done,
	'tags.create': outcome,
	'tags.update': done,
	'tags.pause': done,
	'tags.resume': done,
	'tags.delete': done,
	'triggers.create': outcome,
	'triggers.update': done,
	'triggers.delete': done,
	'variables.create': outcome,
	'variables.update': done,
	'variables.delete': done,
};
