import { z } from 'zod';
import { generatedSchemas } from './generated';

// Shapes for the routes Databuddy's OpenAPI spec leaves out: the analytics
// Query API (/v1/query, documented at https://www.databuddy.cc/docs/api/query)
// and the Basket event API (https://www.databuddy.cc/docs/api/events).

export const ListWebsitesInputSchema = z.object({});

export const ListWebsitesOutputSchema = z.looseObject({
	success: z.boolean().optional(),
	requestId: z.string().optional(),
	websites: z.array(
		z.looseObject({
			id: z.string(),
			name: z.string().nullable().optional(),
			domain: z.string().optional(),
			isPublic: z.boolean().optional(),
			createdAt: z.string().optional(),
		}),
	),
	total: z.number().optional(),
});

export const ListQueryTypesInputSchema = z.object({
	includeMeta: z
		.boolean()
		.optional()
		.describe(
			'Include each type’s description, category, output columns and allowed granularities.',
		),
});

export const ListQueryTypesOutputSchema = z.looseObject({
	success: z.boolean().optional(),
	requestId: z.string().optional(),
	types: z.array(z.string()),
	configs: z
		.record(
			z.string(),
			z.looseObject({
				allowedFilters: z.array(z.string()).optional(),
				customizable: z.boolean().optional(),
				defaultLimit: z.number().optional(),
				publicAccess: z.boolean().optional(),
				meta: z.record(z.string(), z.unknown()).optional(),
			}),
		)
		.optional(),
	presets: z.array(z.string()).optional(),
});

const FILTER_OPS = [
	'eq',
	'ne',
	'contains',
	'not_contains',
	'starts_with',
	'ends_with',
	'in',
	'not_in',
	'regex',
	'not_regex',
	'gt',
	'gte',
	'lt',
	'lte',
	'is_set',
	'is_not_set',
] as const;

const filter = z.object({
	field: z
		.string()
		.min(1)
		.describe(
			'Column such as country, device_type, browser_name, path, referrer, or properties.<key>.',
		),
	op: z.enum(FILTER_OPS),
	value: z
		.json()
		.describe(
			'A string or number, or an array for in and not_in (at most 1000 values). Ignored by is_set and is_not_set.',
		),
});

const granularity = z.enum(['hourly', 'hour', 'daily', 'day', 'week', 'month']);

const date = z.iso.date().describe('YYYY-MM-DD');

const parameter = z.union([
	z.string().min(1),
	z.looseObject({
		name: z.string().min(1),
		id: z.string().min(1).optional(),
		start_date: date.optional(),
		end_date: date.optional(),
		granularity: granularity.optional(),
	}),
]);

const report = z
	.looseObject({
		parameters: z
			.array(parameter)
			.min(1)
			.max(25)
			.describe(
				'Query types to run, such as summary_metrics or top_pages (analytics.listQueryTypes lists them), or objects with their own name, id, dates and granularity.',
			),
		startDate: date.optional(),
		endDate: date.optional(),
		preset: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Date preset instead of startDate and endDate: today, yesterday, last_7d, last_14d, last_3_weeks, last_30d, last_60d, last_90d, this_week, last_week, this_month, last_month or this_year.',
			),
		id: z.string().min(1).optional().describe('Returned as queryId.'),
		limit: z.number().int().min(1).max(10_000).optional(),
		page: z.number().int().min(1).max(1_000).optional(),
		filters: z.array(filter).max(25).optional(),
		granularity: granularity.optional(),
		sortBy: z.string().min(1).optional(),
		sortOrder: z.enum(['asc', 'desc']).optional(),
		timeZone: z.string().min(1).optional(),
	})
	.refine(
		({ preset, startDate, endDate }) =>
			Boolean(preset || (startDate && endDate)),
		{ message: 'Supply a date preset or both startDate and endDate.' },
	);

const scope = z
	.object({
		website_id: z.string().min(1).optional(),
		link_id: z.string().min(1).optional(),
		schedule_id: z.string().min(1).optional(),
		organization_id: z.string().min(1).optional(),
		timezone: z.string().min(1).optional(),
	})
	.describe(
		'Query-string scope: one of website_id, link_id (link query types), schedule_id (uptime query types) or organization_id, plus an optional timezone. An organization key without one uses its own organization.',
	);

export const QueryInputSchema = z.object({
	scope: scope.optional(),
	report: z
		.union([
			report,
			z
				.array(report)
				.min(1)
				.max(25)
				.refine(
					(reports) =>
						reports.reduce(
							(count, item) => count + item.parameters.length,
							0,
						) <= 100,
					{ message: 'A batch can contain up to 100 parameters.' },
				),
		])
		.describe('One report, or an array of up to 25 reports run as a batch.'),
});

const parameterResult = z.looseObject({
	parameter: z.string().optional(),
	success: z.boolean().optional(),
	data: z.array(z.record(z.string(), z.unknown())).optional(),
	error: z.unknown().optional(),
});

const reportResult = z.looseObject({
	success: z.boolean().optional(),
	queryId: z.string().optional(),
	requestId: z.string().optional(),
	data: z.array(parameterResult).optional(),
	meta: z.record(z.string(), z.unknown()).optional(),
	error: z.unknown().optional(),
});

export const QueryOutputSchema = reportResult.extend({
	batch: z.boolean().optional(),
	results: z.array(reportResult).optional(),
});

export const CompileInputSchema = z
	.looseObject({
		type: z.string().min(1).describe('Query type, such as summary_metrics.'),
		projectId: z
			.string()
			.min(1)
			.describe('Website ID (or link or monitor ID for those query types).'),
		from: date.describe('Start date, YYYY-MM-DD.'),
		to: date.describe('End date, YYYY-MM-DD.'),
		filters: z.array(filter).max(25).optional(),
		limit: z.number().int().min(1).max(10_000).optional(),
		offset: z.number().int().min(0).optional(),
		timezone: z.string().min(1).optional(),
		granularity: granularity.optional(),
	})
	.describe('One query to compile.');

export const CompileOutputSchema = z.looseObject({
	success: z.boolean().optional(),
	requestId: z.string().optional(),
	sql: z.string().optional(),
	params: z.record(z.string(), z.unknown()).optional(),
});

const eventProperties = z
	.record(z.string(), z.json())
	.describe(
		'Event properties (Basket accepts at most 50 keys, 32 KB serialized).',
	);

// Per-event limits (name 1-256 characters, 50 properties, ...) are left to Basket:
// it stores the valid events of a batch and lists the others in `rejected`.
const event = z.looseObject({
	name: z.string().describe('Event name, 1-256 characters, such as purchase.'),
	properties: eventProperties.optional(),
	eventId: z
		.string()
		.optional()
		.describe('Your own event ID; repeats are dropped.'),
	path: z.string().optional(),
	anonymousId: z.string().optional(),
	profileId: z
		.string()
		.optional()
		.describe('Your own user ID, for identity stitching.'),
	anonymizeVisitorIds: z.union([z.boolean(), z.literal('auto')]).optional(),
	sessionId: z.string().optional(),
	timestamp: z
		.union([z.number(), z.string()])
		.optional()
		.describe('Unix milliseconds or an ISO date; defaults to now.'),
	namespace: z.string().optional(),
	source: z.string().optional(),
	websiteId: z
		.string()
		.optional()
		.describe(
			'Website Client ID. Needed when the key reaches more than one website.',
		),
});

export const TrackInputSchema = z.object({
	events: z
		.array(event)
		.min(1)
		.describe('One or more custom events, sent in one request.'),
});

export const TrackOutputSchema = z.looseObject({
	status: z.string().optional(),
	type: z.string().optional(),
	count: z.number().optional(),
	rejected: z
		.array(
			z.looseObject({
				index: z.number().optional(),
				eventId: z.string().optional(),
				error: z.string().optional(),
			}),
		)
		.optional(),
});

export const IdentifyInputSchema = z.looseObject({
	profileId: z.string().min(1).describe('Your user ID.'),
	anonymousId: z
		.string()
		.optional()
		.describe('Visitor ID to join to this user, so earlier visits count.'),
	traits: z
		.record(z.string(), z.json())
		.optional()
		.describe('Traits to set on the profile; null removes a trait.'),
	websiteId: z.string().optional().describe('Website the user belongs to.'),
});

export const GroupInputSchema = z.looseObject({
	groupType: z
		.string()
		.regex(/^[a-z0-9_]+$/)
		.describe('Lowercase letters, digits and _, such as workspace.'),
	groupKey: z.string().min(1).max(256).describe('The account ID.'),
	traits: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'Account traits. billing_* traits can only be set with an API key.',
		),
	websiteId: z.string().optional().describe('Website the account belongs to.'),
});

export const BasketOutputSchema = z.looseObject({
	status: z.string().optional(),
	type: z.string().optional(),
});

const handWrittenSchemas = {
	'analytics.listWebsites': {
		input: ListWebsitesInputSchema,
		output: ListWebsitesOutputSchema,
	},
	'analytics.listQueryTypes': {
		input: ListQueryTypesInputSchema,
		output: ListQueryTypesOutputSchema,
	},
	'analytics.query': { input: QueryInputSchema, output: QueryOutputSchema },
	'analytics.compile': {
		input: CompileInputSchema,
		output: CompileOutputSchema,
	},
	'events.track': { input: TrackInputSchema, output: TrackOutputSchema },
	'events.identify': {
		input: IdentifyInputSchema,
		output: BasketOutputSchema,
	},
	'events.group': { input: GroupInputSchema, output: BasketOutputSchema },
} as const;

/** Input and output schema of every operation, keyed by operation path. */
export const databuddyEndpointSchemaMap = {
	...generatedSchemas,
	...handWrittenSchemas,
} as const;

type SchemaMap = typeof databuddyEndpointSchemaMap;

export const DatabuddyEndpointInputSchemas = Object.fromEntries(
	Object.entries(databuddyEndpointSchemaMap).map(([id, s]) => [id, s.input]),
) as { [K in keyof SchemaMap]: SchemaMap[K]['input'] };

export const DatabuddyEndpointOutputSchemas = Object.fromEntries(
	Object.entries(databuddyEndpointSchemaMap).map(([id, s]) => [id, s.output]),
) as { [K in keyof SchemaMap]: SchemaMap[K]['output'] };
