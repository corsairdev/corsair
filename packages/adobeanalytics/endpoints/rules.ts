import { z } from 'zod';

// What Adobe would do wrong, or do to more than was meant, without a word.
const day =
	/^(\d{4}-\d\d-\d\d)(T([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d{1,3})?)?)?$/;
/** A date and time that exists, in milliseconds. */
function time(text: string) {
	const [, date] = day.exec(text) ?? [];
	if (!date) return;
	const at = new Date(date + 'T00:00:00Z');
	if (Number.isNaN(at.getTime()) || !at.toISOString().startsWith(date)) return;
	return Date.parse(date + (text.slice(10) || 'T00:00') + 'Z');
}
// Such as td-7d, tm or tm-1m+1d.
const rolling = /^t(mi|[hdwmqy])([+-]\d+(mi|[hdwmqy]))*$/i;
function spanProblem(text: string) {
	const [from, to, more] = text.split('/');
	if (!from || !to || more !== undefined)
		return 'Give a start and an end with / between them';
	for (const side of [from, to])
		if (time(side) === undefined && !rolling.test(side))
			return 'Use dates that exist, such as 2026-01-01T00:00:00, or rolling ones such as td-7d';
	const [start, end] = [time(from), time(to)];
	if (start !== undefined && end !== undefined && start >= end)
		return 'The end has to be after the start';
}
export const span = z.string().superRefine((text, ctx) => {
	const message = spanProblem(text);
	if (message) ctx.addIssue({ code: 'custom', message });
});
const SPAN =
	'Start and end in the time zone of the report suite. The end is not included, so January is 2026-01-01T00:00:00/2026-02-01T00:00:00. Or rolling: td-7d/td is the last 7 days before today.';

const id = z.string().min(1);
// Definitions are trees of functions with no fixed shape. segments.validate checks them.
const tree = z.record(z.string(), z.json());
const range = z.strictObject({
	id: id.optional(),
	type: z.literal('dateRange'),
	dateRange: span.describe(SPAN),
	dateRangeId: id.optional().describe('Your label for the period.'),
});
const segment = z
	.strictObject({
		id: id.optional(),
		type: z.literal('segment'),
		segmentId: id.optional().describe('From segments.list.'),
		segmentDefinition: tree
			.optional()
			.describe('A segment that is not saved, in place of segmentId.'),
	})
	.refine(
		(v) => (v.segmentId === undefined) !== (v.segmentDefinition === undefined),
		{
			path: ['segmentId'],
			message: 'Give segmentId or segmentDefinition',
		},
	);
const breakdown = z
	.strictObject({
		id: id.optional(),
		type: z.literal('breakdown'),
		dimension: id,
		itemId: id.optional().describe('itemId of a row of the first report.'),
		itemIds: z.array(id).min(1).optional(),
		itemValue: id
			.optional()
			.describe('The text of the row, in place of its itemId.'),
	})
	.refine(
		(v) => [v.itemId, v.itemIds, v.itemValue].filter(Boolean).length === 1,
		{
			path: ['itemId'],
			message: 'Give one of itemId, itemIds and itemValue',
		},
	);
const exclude = z.strictObject({
	id: id.optional(),
	type: z.literal('excludeItemIds'),
	dimension: id.optional(),
	excludeItemIds: z.array(id).min(1),
});
const filter = z.discriminatedUnion('type', [
	range,
	segment,
	breakdown,
	exclude,
]);
export const globalFilters = z
	.array(filter)
	.min(1)
	.refine(
		(all) => all.some(({ type }) => type === 'dateRange'),
		'Needs a dateRange filter',
	)
	.describe(
		'At least one dateRange filter. A segment filter limits the whole report.',
	);

const metric = z.strictObject({
	id: id.optional().describe('Such as metrics/visits or cm300_5f0c1e2b.'),
	columnId: z
		.string()
		.optional()
		.describe(
			'Your name for the column. data has one value for each metric, in this order.',
		),
	filters: z
		.array(id)
		.optional()
		.describe('IDs of metricFilters that apply to this column.'),
	sort: z.enum(['asc', 'desc']).optional(),
	metricDefinition: tree
		.optional()
		.describe('A calculated metric that is not saved.'),
	predictive: z
		.strictObject({ anomalyConfidence: z.number().min(0).max(1) })
		.optional(),
});
export const metricContainer = z
	.strictObject({
		metrics: z.array(metric).min(1),
		metricFilters: z
			.array(filter)
			.optional()
			.describe(
				'Filters that a metric names in filters, such as a segment or a breakdown.',
			),
	})
	.superRefine(({ metrics, metricFilters = [] }, ctx) => {
		const known = new Set(metricFilters.map((one) => one.id));
		for (const [i, one] of metricFilters.entries())
			if (!one.id)
				ctx.addIssue({
					code: 'custom',
					path: ['metricFilters', i, 'id'],
					message: 'Needed, so that a metric can name it',
				});
		for (const [i, { filters = [] }] of metrics.entries())
			if (filters.some((name) => !known.has(name)))
				ctx.addIssue({
					code: 'custom',
					path: ['metrics', i, 'filters'],
					message: 'Names a filter that metricFilters does not have',
				});
	});
export const realtimeFilters = z
	.array(
		z.union([
			z.strictObject({
				type: z.literal('dateRange'),
				dateRange: span.describe('Start and end, no more than 20 hours back.'),
			}),
			z.strictObject({
				type: z.literal('dateRange'),
				dateRangeRelative: z
					.string()
					.regex(/^[^/]+\/[^/]+$/)
					.describe(
						'Such as 30 minutes ago/10 minutes ago, or 1 hour ago/now.',
					),
			}),
			segment,
		]),
	)
	.min(1)
	.refine(
		(all) => all.some(({ type }) => type === 'dateRange'),
		'Needs a dateRange filter',
	);

// ---- Data Repair: what the reference lists for each variable
const names = (text: string) => text.split(' ');
/** The reference takes no filter for these, so a deletion would clear every row. */
const UNFILTERED = names(
	'activitymap latlon1 latlon23 latlon45 pointofinterest pointofinterestdistance mobileappid mobilemessagebuttonname mobilemessageid mobilerelaunchcampaigncontent mobilerelaunchcampaignmedium mobilerelaunchcampaignsource mobilerelaunchcampaignterm mobilerelaunchcampaigntrackingcode',
);
const ONLY_LISTS = names(
	'geodma geocity geocountry geolatitude geolongitude georegion geozip ipaddress latitude longitude zip',
);
const NO_DELETE = names(
	'page pageeventvar1 pageeventvar2 pageurl pageurlfirsthit pageurlvisitstart referrer referrerfirsthit referrervisit video videoad',
);
const OTHERS = names(
	'campaign entrypage entrypageoriginal mobileaction sitesections videoadname videoadplayername videoadadvertiser videoaudioalbum videoaudioartist videoaudioauthor videoaudiolabel videoaudiopublisher videoaudiostation videoadcampaign videochannel videochapter videocontenttype videoepisode videofeedtype videomvpd videoname videonetwork videopath videoplayername videoseason videoshow videoshowtype videostreamtype',
);
const listed = new Set([...UNFILTERED, ...ONLY_LISTS, ...NO_DELETE, ...OTHERS]);
const variable = z
	.string()
	.refine(
		(name) =>
			listed.has(name) ||
			(/^evar[1-9]\d{0,2}$/.test(name) && Number(name.slice(4)) <= 250) ||
			(/^prop[1-9]\d?$/.test(name) && Number(name.slice(4)) <= 75),
		'Not a variable that Data Repair knows',
	);
const other = variable
	.optional()
	.describe('Looks at this variable. The one that changes when left out.');
const condition = z.discriminatedUnion('condition', [
	z.strictObject({
		condition: z.literal('inList'),
		matchValues: z.array(id).min(1).max(1000).describe('Exact values.'),
		variable: other,
	}),
	z.strictObject({
		condition: z.enum([
			...(['contains', 'doesNotContain', 'startsWith'] as const),
			...(['doesNotStartWith', 'endsWith', 'doesNotEndWith'] as const),
		]),
		matchValue: id,
		variable: other,
	}),
	z.strictObject({
		condition: z.enum([
			'isEmpty',
			'isURL',
			'isNotURL',
			'isNumeric',
			'isNotNumeric',
		]),
		variable: other,
	}),
]);
const filtered = {
	filter: condition.optional().describe('Case-sensitive.'),
	filters: z
		.array(condition)
		.min(1)
		.optional()
		.describe('In place of filter. A row has to match all of them.'),
};
const rule = z.discriminatedUnion('action', [
	z.strictObject({ action: z.literal('delete'), ...filtered }),
	z.strictObject({
		action: z.literal('set'),
		setValue: id.describe('The new value.'),
		...filtered,
		allRows: z
			.literal(true)
			.optional()
			.describe(
				'true overwrites the value in every row, in place of a filter.',
			),
	}),
	z.strictObject({ action: z.literal('deleteQueryString') }),
	z.strictObject({
		action: z.literal('deleteQueryStringParameters'),
		parameters: z.array(id).min(1).max(10).describe('Case-sensitive.'),
	}),
]);
type Rule = z.infer<typeof rule>;
function ruleProblem(name: string, one: Rule) {
	if (one.action !== 'delete' && one.action !== 'set') return;
	const all = [...(one.filters ?? []), ...(one.filter ? [one.filter] : [])];
	if (one.filter && one.filters) return 'Give filter or filters, not both';
	if (one.action === 'set')
		return Boolean(all.length) === Boolean(one.allRows)
			? 'Give a filter, or allRows true to overwrite every row'
			: undefined;
	if (NO_DELETE.includes(name)) return 'Adobe has no delete for this variable';
	if (UNFILTERED.includes(name))
		return 'Adobe takes no filter here, so this would clear every row. Not offered';
	if (!all.length)
		return 'A delete needs a filter. Without one Adobe clears every row';
	if (all.some((one) => one.condition === 'isEmpty'))
		return 'isEmpty does not go with delete';
	if (
		ONLY_LISTS.includes(name) &&
		all.some((one) => one.condition !== 'inList')
	)
		return 'Adobe takes only inList for this variable';
}
export const repairs = z
	.record(variable, rule)
	.superRefine((rules, ctx) => {
		if (!Object.keys(rules).length)
			ctx.addIssue({ code: 'custom', message: 'Give at least one variable' });
		for (const [name, one] of Object.entries(rules)) {
			const message = ruleProblem(name, one);
			if (message) ctx.addIssue({ code: 'custom', path: [name], message });
		}
	})
	// allRows is a question of ours. Adobe doesn't know it.
	.transform((rules) =>
		Object.fromEntries(
			Object.entries(rules).map(([name, one]) => {
				const { allRows: _, ...sent } = { allRows: undefined, ...one };
				return [name, sent];
			}),
		),
	)
	.describe(
		'What to do with each variable, such as {"evar7": {"action": "delete", "filter": {"condition": "contains", "matchValue": "@"}}}. delete clears the value in the rows that match, set overwrites it with setValue, deleteQueryString and deleteQueryStringParameters shorten a URL in every row.',
	);

const MONTHS = 60;
export function repairDates(
	{
		dateRangeStart: from,
		dateRangeEnd: to,
	}: { dateRangeStart: string; dateRangeEnd: string },
	ctx: z.core.$RefinementCtx,
) {
	const say = (path: string, message: string) =>
		ctx.addIssue({ code: 'custom', path: [path], message });
	const now = new Date();
	const month = (back: number) =>
		new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - back))
			.toISOString()
			.slice(0, 10);
	if (from > to) say('dateRangeEnd', 'The end is before the start');
	if (to >= month(0)) say('dateRangeEnd', 'Has to be before the current month');
	if (from < month(MONTHS)) say('dateRangeStart', 'Adobe goes back 60 months');
}

// ---- classifications
const EMPTY = ['', '~empty~'];
const row = z.strictObject({
	key: id,
	action: z
		.enum(['delete-field', 'delete-key'])
		.optional()
		.describe(
			'delete-field empties the columns named in data, for this key alone: give each of them an empty text. delete-key removes the key with all its values and takes no data. Left out, data is written.',
		),
	data: z
		.record(z.string().min(1), z.string())
		.optional()
		.describe('Column name and value.'),
});
function rowProblem(one: z.infer<typeof row>, clearColumn?: boolean) {
	const values = Object.values(one.data ?? {});
	if (one.action === 'delete-key')
		return one.data && 'delete-key takes no data';
	if (!values.length) return 'Name at least one column in data';
	if (one.action === 'delete-field')
		return (
			values.some((value) => value !== '') &&
			'delete-field takes an empty text for each column'
		);
	if (values.includes('~deletekey~')) return 'Use action delete-key';
	return (
		!clearColumn &&
		values.some((value) => EMPTY.includes(value)) &&
		'An empty value without action delete-field empties the whole column for every key. Set clearColumn true if that is meant'
	);
}
export const classificationRows = {
	clearColumn: z
		.literal(true)
		.optional()
		.describe(
			'true lets an empty value through without an action. Adobe then empties the whole column, for every key and not only the ones here.',
		),
	data: z.array(row).min(1),
};
export function checkRows(
	{ clearColumn, data }: { clearColumn?: boolean; data: z.infer<typeof row>[] },
	ctx: z.core.$RefinementCtx,
) {
	for (const [i, one] of data.entries()) {
		const message = rowProblem(one, clearColumn);
		if (message) ctx.addIssue({ code: 'custom', path: ['data', i], message });
	}
}

/** Adobe answers for 3 months at most. */
export function usagePeriod(
	{ startDate, endDate }: { startDate: string; endDate: string },
	ctx: z.core.$RefinementCtx,
) {
	const from = Date.parse(startDate);
	const to = Date.parse(endDate);
	const last = new Date(from);
	last.setUTCMonth(last.getUTCMonth() + 3);
	const message =
		from >= to
			? 'The end has to be after the start'
			: to > last.getTime()
				? 'One call covers 3 months at most'
				: undefined;
	if (message) ctx.addIssue({ code: 'custom', path: ['endDate'], message });
}
