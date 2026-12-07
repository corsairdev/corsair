import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/**
 * Inputs and outputs of every operation, from GTmetrix's API 2.0 reference
 * (https://gtmetrix.com/api/docs/2.0/) and responses seen live. GTmetrix uses
 * JSON:API: each object is `{ type, id, attributes, links }`. Documented
 * attributes are typed and optional; objects keep any field the API adds.
 */

const Text = z.string().nullable().optional();
const Num = z.number().nullable().optional();
const Bool = z.boolean().nullable().optional();
const Ids = z.array(z.string()).nullable().optional();
const Links = z.record(z.string(), z.unknown()).nullable().optional();

function resource<T extends z.ZodRawShape>(attributes: T) {
	return z
		.object({
			type: Text,
			id: Text,
			attributes: z.object(attributes).loose().nullable().optional(),
			links: Links,
		})
		.loose();
}

export const TestSchema = resource({
	url: Text,
	page: Text,
	report: Text,
	source: Text,
	location: Text,
	browser: Text,
	state: Text,
	error: Text,
	created: Num,
	started: Num,
	finished: Num,
});

export const ReportSchema = resource({
	url: Text,
	page: Text,
	test: Text,
	source: Text,
	page_tags: Ids,
	browser: Text,
	location: Text,
	created: Num,
	expires: Num,
	gtmetrix_grade: Text,
	gtmetrix_score: Num,
	performance_score: Num,
	structure_score: Num,
	pagespeed_score: Num,
	yslow_score: Num,
	html_bytes: Num,
	page_bytes: Num,
	page_requests: Num,
	redirect_duration: Num,
	connect_duration: Num,
	backend_duration: Num,
	time_to_first_byte: Num,
	first_paint_time: Num,
	first_contentful_paint: Num,
	dom_interactive_time: Num,
	dom_content_loaded_time: Num,
	dom_content_loaded_duration: Num,
	onload_time: Num,
	onload_duration: Num,
	fully_loaded_time: Num,
	rum_speed_index: Num,
	speed_index: Num,
	largest_contentful_paint: Num,
	time_to_interactive: Num,
	total_blocking_time: Num,
	cumulative_layout_shift: Num,
});

export const PageSchema = resource({
	url: Text,
	created: Num,
	browser: Text,
	location: Text,
	latest_report: Text,
	latest_report_time: Num,
	report_count: Num,
	monitored: Text,
	page_tags: Ids,
});

export const TagSchema = resource({
	name: Text,
	description: Text,
	color: Text,
});

const AlertCondition = z
	.object({ metric: Text, operator: Text, value: Num })
	.loose();

export const AlertConditionsSchema = resource({
	create_video: Bool,
	conditions: z.array(AlertCondition).nullable().optional(),
	send_to: z
		.array(z.object({ email: Text, channel: Text }).loose())
		.nullable()
		.optional(),
});

export const AlertEventSchema = resource({
	timestamp: Num,
	report_id: Text,
	alerts: z
		.array(
			z
				.object({
					metric: Text,
					operator: Text,
					threshold: Num,
					value: Num,
					error: Text,
					error_slug: Text,
				})
				.loose(),
		)
		.nullable()
		.optional(),
	recipient_emails: Ids,
});

export const LocationSchema = resource({
	name: Text,
	region: Text,
	region_sort_order: Num,
	default: Bool,
	account_has_access: Bool,
	browsers: Ids,
	ips: Ids,
	servers: Num,
	active_location: Bool,
});

export const BrowserSchema = resource({
	name: Text,
	browser: Text,
	platform: Text,
	device: Text,
	adblock: Bool,
	lighthouse: Bool,
	cookies: Bool,
	filtering: Bool,
	http_auth: Bool,
	throttle: Bool,
	video: Bool,
	dns: Bool,
	user_agent: Bool,
	resolution: Bool,
});

export const SimulatedDeviceSchema = resource({
	category: Text,
	name: Text,
	manufacturer: Text,
	user_agent: Text,
	height: Num,
	width: Num,
	dppx: Num,
});

/** Account status. `data.id` is the API key itself, so it is removed. */
export const StatusSchema = z
	.object({
		data: z
			.object({
				type: Text,
				attributes: z
					.object({
						api_credits: Num,
						api_refill: Num,
						api_refill_amount: Num,
						account_type: Text,
						account_pro_analysis_options_access: Bool,
						account_pro_locations_access: Bool,
						account_whitelabel_pdf_access: Bool,
					})
					.loose()
					.nullable()
					.optional(),
			})
			.loose(),
	})
	.loose();

const Credits = z
	.object({ credits_left: Num, credits_used: Num })
	.loose()
	.nullable()
	.optional();

/** `{ data }` around one resource. */
function single<T extends z.ZodType>(data: T) {
	return z.object({ data, meta: Credits, links: Links }).loose();
}

/** A started test: the test plus the credits it cost. */
const Started = single(TestSchema);

/**
 * A page of results. `next_page` is the page number `links.next` points at,
 * or null on the last page.
 */
function list<T extends z.ZodType>(item: T) {
	return z
		.object({
			data: z.array(item),
			links: Links,
			meta: z
				.object({ curr_page: z.union([z.number(), z.string()]).nullish() })
				.loose()
				.nullable()
				.optional(),
			next_page: z.number().nullable().optional(),
		})
		.loose();
}

/**
 * GTmetrix documents each `pages.list` item wrapped in its own `{ data }`;
 * both that and a bare page are accepted.
 */
const PageListItem = z.union([
	z.object({ data: PageSchema }).loose(),
	PageSchema,
]);

/** A delete answers with the bare `{ type, id }` of what is gone. */
const Deleted = single(z.object({ type: Text, id: Text }).loose());

// ── Inputs ──────────────────────────────────────────────────────────────────

const Id = (what: string) =>
	z.string().min(1).describe(`${what} id from GTmetrix.`);
const TestId = Id('Test');
const ReportId = Id('Report');
const PageId = Id('Page');
const TagId = Id('Page tag');

const ListFields = {
	page: z.number().int().min(1).optional().describe('Page number (1-based).'),
	pageSize: z
		.number()
		.int()
		.min(1)
		.max(500)
		.optional()
		.describe('Results per page, up to 500.'),
	sort: z
		.string()
		.min(1)
		.optional()
		.describe(
			'Comma-separated attributes to sort by; prefix `-` for descending (`-created`).',
		),
	filter: z
		.record(
			z.string(),
			z.union([
				z.string(),
				z.number(),
				z.array(z.union([z.string(), z.number()])),
			]),
		)
		.optional()
		.describe(
			'Filters by attribute, with an optional operator suffix: `{ "state": "completed" }`, `{ "created:gt": 1617680457 }`, `{ ":bool": "OR" }`.',
		),
};

const Binary = z.union([z.literal(0), z.literal(1)]);

export const TestsStartInputSchema = z.object({
	url: z.string().min(1).describe('URL of the page to test.'),
	location: z
		.string()
		.optional()
		.describe('Location id from locations.list (default: account setting).'),
	browser: z
		.string()
		.optional()
		.describe('Browser id from browsers.list (default: account setting).'),
	report: z
		.enum(['lighthouse', 'legacy', 'lighthouse,legacy', 'none'])
		.optional()
		.describe(
			'Report type. Costs: lighthouse 1 credit, legacy 0.7, both 1.1, none (metrics only) 0.6.',
		),
	retention: z
		.union([z.literal(1), z.literal(6), z.literal(12), z.literal(24)])
		.optional()
		.describe(
			'Months to keep the report: 1 (included), 6 (+0.4), 12 (+0.9), 24 (+1.8 credits).',
		),
	httpauth_username: z.string().optional(),
	httpauth_password: z.string().optional(),
	adblock: Binary.optional(),
	cookies: z.array(z.string()).optional(),
	video: Binary.optional().describe('1 records a video (+0.9 credits).'),
	stop_onload: Binary.optional(),
	throttle: z
		.string()
		.optional()
		.describe('Connection throttle as `down/up/latency` (`5000/1000/30`).'),
	allow_url: z.array(z.string()).optional(),
	block_url: z.array(z.string()).optional(),
	dns: z.array(z.string()).optional().describe('`host:ip` overrides.'),
	simulate_device: z
		.string()
		.optional()
		.describe('Simulated device id from simulatedDevices.list.'),
	user_agent: z.string().optional(),
	browser_width: z.number().int().positive().optional(),
	browser_height: z.number().int().positive().optional(),
	browser_dppx: z.number().min(1).max(5).optional(),
	browser_rotate: Binary.optional(),
});

const ResourceName = z.enum([
	'screenshot.jpg',
	'filmstrip.json',
	'filmstrip-frame.jpg',
	'net.har',
	'analysis-options',
	'video.mp4',
	'optimized-images.tar',
	'report.pdf',
	'lighthouse.json',
	'pagespeed.json',
	'pagespeed-files.tar',
	'yslow.json',
	'resource-summary.json',
	/** The name GTmetrix documents; it serves `resource-summary.json`. */
	'resource-summary',
]);

export const ReportsResourceInputSchema = z.object({
	reportId: ReportId,
	resource: ResourceName.describe(
		'The report file. `report.pdf` costs 0.2 credits (0.3 with `full`).',
	),
	full: z
		.boolean()
		.optional()
		.describe('With report.pdf: the full PDF (0.3 credits).'),
	base64: z
		.boolean()
		.optional()
		.describe('With filmstrip.json: include each frame as base64 JPEG.'),
	frameId: z
		.string()
		.optional()
		.describe('With filmstrip-frame.jpg: the frame id from filmstrip.json.'),
});

const TagFields = {
	name: z.string().min(1).max(45).describe('Tag name, unique per account.'),
	description: z.string().max(255).optional(),
	color: z
		.string()
		.regex(/^[0-9a-fA-F]{6}$/)
		.optional()
		.describe('Hex colour without `#` (`FF8800`).'),
};

const AlertMetric = z
	.string()
	.min(1)
	.describe(
		'Alert metric id: gtmetrix_score, performance_score, structure_score, first_contentful_paint, largest_contentful_paint, total_blocking_time, cumulative_layout_shift, time_to_interactive, speed_index, redirect_time, connect_time, backend_time, ttfb, onload, fully_loaded, total_size, requests, html_size, first_paint, dom_interactive, dom_content_loaded, dom_content_loaded_time, onload_time, rum_speed_index, pagespeed_score, yslow_score.',
	);

export const EndpointInputSchemas = {
	'status.get': z.object({}),
	'browsers.list': z.object({}),
	'browsers.get': z.object({ browserId: Id('Browser') }),
	'locations.list': z.object({}),
	'locations.get': z.object({ locationId: Id('Location') }),
	'simulatedDevices.list': z.object({}),
	'simulatedDevices.get': z.object({ deviceId: Id('Simulated device') }),
	'tests.list': z.object(ListFields),
	'tests.get': z.object({ testId: TestId }),
	'tests.start': TestsStartInputSchema,
	'reports.get': z.object({ reportId: ReportId }),
	'reports.delete': z.object({ reportId: ReportId }),
	'reports.retest': z.object({ reportId: ReportId }),
	'reports.resource': ReportsResourceInputSchema,
	'pages.list': z.object(ListFields),
	'pages.get': z.object({ pageId: PageId }),
	'pages.delete': z.object({ pageId: PageId }),
	'pages.retest': z.object({ pageId: PageId }),
	'pages.latestReport': z.object({ pageId: PageId }),
	'pages.reports': z.object({ pageId: PageId, ...ListFields }),
	'pages.performanceMonitor': z.object({
		pageId: PageId,
		frequency: z
			.enum(['no', 'none', 'hourly', 'daily', 'weekly', 'monthly'])
			.describe(
				'`no`/`none` turns monitoring off; hourly may need a paid plan.',
			),
	}),
	'pages.attachTags': z.object({
		pageId: PageId,
		tagIds: z.array(z.string().min(1)).min(1).max(500),
	}),
	'pages.detachTags': z.object({
		pageId: PageId,
		tagIds: z.array(z.string().min(1)).min(1).max(500),
	}),
	'pages.alertEvents': z.object({
		pageId: PageId,
		page: ListFields.page,
		pageSize: ListFields.pageSize,
	}),
	'pages.alertConditions': z.object({ pageId: PageId }),
	'pages.updateAlertConditions': z.object({
		pageId: PageId,
		conditions: z
			.array(
				z.object({
					metric: AlertMetric,
					operator: z.enum(['<', '=', '>']),
					value: z.number().min(0),
				}),
			)
			.max(10)
			.describe('The full list (replaces the current one); [] removes all.'),
		create_video: z.boolean().optional(),
		send_to: z
			.array(
				z.object({
					email: z.string().min(1),
					channel: z.literal('email').optional(),
				}),
			)
			.optional()
			.describe('Team organizations only, where it is required.'),
	}),
	'pages.deleteAlertConditions': z.object({ pageId: PageId }),
	'pageTags.list': z.object({}),
	'pageTags.create': z.object(TagFields),
	'pageTags.get': z.object({ tagId: TagId }),
	'pageTags.update': z.object({
		tagId: TagId,
		name: TagFields.name.optional(),
		description: TagFields.description,
		color: TagFields.color,
	}),
	'pageTags.delete': z.object({ tagId: TagId }),
	'pageTags.attachPages': z.object({
		tagId: TagId,
		pageIds: z.array(z.string().min(1)).min(1).max(500),
	}),
	'pageTags.detachPages': z.object({
		tagId: TagId,
		pageIds: z.array(z.string().min(1)).min(1).max(500),
	}),
} as const;

export const EndpointOutputSchemas = {
	'status.get': StatusSchema,
	'browsers.list': list(BrowserSchema),
	'browsers.get': single(BrowserSchema),
	'locations.list': list(LocationSchema),
	'locations.get': single(LocationSchema),
	'simulatedDevices.list': list(SimulatedDeviceSchema),
	'simulatedDevices.get': single(SimulatedDeviceSchema),
	'tests.list': list(TestSchema),
	/** A running test, or the report once GTmetrix redirects to it. */
	'tests.get': single(z.union([TestSchema, ReportSchema])),
	'tests.start': Started,
	'reports.get': single(ReportSchema),
	'reports.delete': Deleted,
	'reports.retest': Started,
	'reports.resource': FileOutputSchema,
	'pages.list': list(PageListItem),
	'pages.get': single(PageSchema),
	'pages.delete': Deleted,
	'pages.retest': Started,
	'pages.latestReport': single(ReportSchema),
	'pages.reports': list(ReportSchema),
	'pages.performanceMonitor': single(PageSchema),
	'pages.attachTags': single(PageSchema),
	'pages.detachTags': single(PageSchema),
	'pages.alertEvents': list(AlertEventSchema),
	'pages.alertConditions': single(AlertConditionsSchema),
	'pages.updateAlertConditions': single(AlertConditionsSchema),
	'pages.deleteAlertConditions': Deleted,
	'pageTags.list': list(TagSchema),
	'pageTags.create': single(TagSchema),
	'pageTags.get': single(TagSchema),
	'pageTags.update': single(TagSchema),
	'pageTags.delete': Deleted,
	'pageTags.attachPages': single(TagSchema),
	'pageTags.detachPages': single(TagSchema),
} as const;

export type GtmetrixOperationId = keyof typeof EndpointInputSchemas;

export type GtmetrixEndpointInputs = {
	[K in GtmetrixOperationId]: z.input<(typeof EndpointInputSchemas)[K]>;
};

export type GtmetrixEndpointOutputs = {
	[K in GtmetrixOperationId]: z.output<(typeof EndpointOutputSchemas)[K]>;
};
