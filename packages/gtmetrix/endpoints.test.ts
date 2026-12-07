import { request } from 'corsair/http';
import { nextPage, parseJson } from './client';
import type { GtmetrixContext } from './context';
import * as endpoints from './endpoints';
import { GTMETRIX_ROUTES } from './endpoints/operations';
import { EndpointInputSchemas } from './endpoints/types';
import { gtmetrix } from './index';

jest.mock('corsair/core', () => {
	const actual = jest.requireActual('corsair/core');
	return {
		...actual,
		logEventFromContext: jest.fn().mockResolvedValue(undefined),
	};
});
jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = jest.mocked(request);
const KEY = 'gt_test_key_0123';

type Store = { upsertByEntityId: jest.Mock };

function context(): GtmetrixContext & { db: Record<string, Store> } {
	const table = () => ({
		upsertByEntityId: jest.fn().mockResolvedValue(undefined),
	});
	return {
		key: KEY,
		database: {},
		db: { tests: table(), reports: table(), pages: table(), tags: table() },
	} as unknown as GtmetrixContext & { db: Record<string, Store> };
}

const TEST = {
	type: 'test',
	id: 'tst1',
	attributes: {
		url: 'https://example.com/',
		page: 'pg1',
		source: 'api',
		location: '1',
		browser: '3',
		state: 'queued',
		created: 1764650000,
	},
	links: { self: 'https://gtmetrix.com/api/2.0/tests/tst1' },
};
const REPORT = {
	type: 'report',
	id: 'rep1',
	attributes: {
		url: 'https://example.com/',
		page: 'pg1',
		test: 'tst1',
		source: 'api',
		created: 1764650100,
		expires: 1767242100,
		gtmetrix_grade: 'A',
		performance_score: 97,
		structure_score: 99,
		largest_contentful_paint: 812,
		cumulative_layout_shift: 0.01,
		page_bytes: 12345,
		some_new_metric: 3,
	},
	links: { har: 'https://gtmetrix.com/api/2.0/reports/rep1/resources/net.har' },
};
const PAGE = {
	type: 'page',
	id: 'pg1',
	attributes: {
		url: 'https://example.com/',
		created: 1764650000,
		latest_report: 'rep1',
		report_count: 1,
		monitored: 'no',
		page_tags: ['tag1'],
	},
};
const TAG = {
	type: 'tag',
	id: 'tag1',
	attributes: { name: 'corsair-test', color: 'FF8800' },
};
const LOCATION = {
	type: 'location',
	id: '1',
	attributes: { name: 'Vancouver, Canada', browsers: ['3'], default: true },
};
const BROWSER = {
	type: 'browser',
	id: '3',
	attributes: { name: 'Chrome (Desktop)', lighthouse: true },
};
const DEVICE = {
	type: 'simulated_device',
	id: 'iphone_15',
	attributes: { name: 'iPhone 15', width: 393, height: 852, dppx: 3 },
};
const CONDITIONS = {
	type: 'performance_alert_conditions',
	id: 'pg1',
	attributes: {
		create_video: false,
		conditions: [{ metric: 'onload', operator: '>', value: 3000 }],
	},
};
const EVENT = {
	type: 'performance_alert_event',
	id: 'ev1',
	attributes: {
		timestamp: 1764650000,
		alerts: [{ metric: 'onload', operator: '>', threshold: 3000, value: 5124 }],
	},
};
const STARTED = {
	data: TEST,
	meta: { credits_left: 4.4, credits_used: 0.6 },
	links: { self: '/api/2.0/tests/tst1' },
};
const one = (data: unknown) => ({ data });
const many = (data: unknown[]) => ({
	data,
	links: { next: '/api/2.0/x?page[number]=2' },
	meta: { curr_page: 1 },
});
const gone = (type: string, id: string) => ({ data: { type, id } });

type Case = {
	input: Record<string, unknown>;
	method: 'GET' | 'POST' | 'DELETE';
	path: string;
	query?: Record<string, unknown>;
	body?: unknown;
	response: unknown;
};

const CASES: Record<string, Case> = {
	'status.get': {
		input: {},
		method: 'GET',
		path: '/status',
		response: {
			data: {
				type: 'user',
				id: KEY,
				attributes: { api_credits: 5, account_type: 'Basic' },
			},
		},
	},
	'browsers.list': {
		input: {},
		method: 'GET',
		path: '/browsers',
		response: many([BROWSER]),
	},
	'browsers.get': {
		input: { browserId: '3' },
		method: 'GET',
		path: '/browsers/3',
		response: one(BROWSER),
	},
	'locations.list': {
		input: {},
		method: 'GET',
		path: '/locations',
		response: many([LOCATION]),
	},
	'locations.get': {
		input: { locationId: '1' },
		method: 'GET',
		path: '/locations/1',
		response: one(LOCATION),
	},
	'simulatedDevices.list': {
		input: {},
		method: 'GET',
		path: '/simulated-devices',
		response: many([DEVICE]),
	},
	'simulatedDevices.get': {
		input: { deviceId: 'iphone_15' },
		method: 'GET',
		path: '/simulated-devices/iphone_15',
		response: one(DEVICE),
	},
	'tests.list': {
		input: {
			page: 2,
			pageSize: 5,
			sort: '-created',
			filter: { state: 'completed', 'created:gt': 1764600000 },
		},
		method: 'GET',
		path: '/tests',
		query: {
			page: { number: 2, size: 5 },
			sort: '-created',
			filter: { state: 'completed', 'created:gt': 1764600000 },
		},
		response: many([TEST]),
	},
	'tests.get': {
		input: { testId: 'tst1' },
		method: 'GET',
		path: '/tests/tst1',
		response: one(TEST),
	},
	'tests.start': {
		input: { url: 'https://example.com/', report: 'none', adblock: 1 },
		method: 'POST',
		path: '/tests',
		body: {
			data: {
				type: 'test',
				attributes: { url: 'https://example.com/', report: 'none', adblock: 1 },
			},
		},
		response: STARTED,
	},
	'reports.get': {
		input: { reportId: 'rep1' },
		method: 'GET',
		path: '/reports/rep1',
		response: one(REPORT),
	},
	'reports.delete': {
		input: { reportId: 'rep1' },
		method: 'DELETE',
		path: '/reports/rep1',
		response: gone('report', 'rep1'),
	},
	'reports.retest': {
		input: { reportId: 'rep1' },
		method: 'POST',
		path: '/reports/rep1/retest',
		response: STARTED,
	},
	'pages.list': {
		input: { filter: { url: 'example' } },
		method: 'GET',
		path: '/pages',
		query: { filter: { url: 'example' } },
		// GTmetrix documents each page wrapped in its own `data`.
		response: many([{ data: PAGE }]),
	},
	'pages.get': {
		input: { pageId: 'pg1' },
		method: 'GET',
		path: '/pages/pg1',
		response: one(PAGE),
	},
	'pages.delete': {
		input: { pageId: 'pg1' },
		method: 'DELETE',
		path: '/pages/pg1',
		response: gone('page', 'pg1'),
	},
	'pages.retest': {
		input: { pageId: 'pg1' },
		method: 'POST',
		path: '/pages/pg1/retest',
		response: STARTED,
	},
	'pages.latestReport': {
		input: { pageId: 'pg1' },
		method: 'GET',
		path: '/pages/pg1/latest-report',
		response: one(REPORT),
	},
	'pages.reports': {
		input: { pageId: 'pg1', pageSize: 10 },
		method: 'GET',
		path: '/pages/pg1/reports',
		query: { page: { size: 10 } },
		response: many([REPORT]),
	},
	'pages.performanceMonitor': {
		input: { pageId: 'pg1', frequency: 'weekly' },
		method: 'POST',
		path: '/pages/pg1/performance_monitor',
		body: {
			data: {
				type: 'performance_monitor',
				attributes: { frequency: 'weekly' },
			},
		},
		response: one(PAGE),
	},
	'pages.attachTags': {
		input: { pageId: 'pg1', tagIds: ['tag1'] },
		method: 'POST',
		path: '/pages/pg1/attach_tags',
		body: { page_tags: ['tag1'] },
		response: one(PAGE),
	},
	'pages.detachTags': {
		input: { pageId: 'pg1', tagIds: ['tag1'] },
		method: 'POST',
		path: '/pages/pg1/detach_tags',
		body: { page_tags: ['tag1'] },
		response: one(PAGE),
	},
	'pages.alertEvents': {
		input: { pageId: 'pg1', page: 1 },
		method: 'GET',
		path: '/pages/pg1/performance_alert_events',
		query: { page: { number: 1 } },
		response: many([EVENT]),
	},
	'pages.alertConditions': {
		input: { pageId: 'pg1' },
		method: 'GET',
		path: '/pages/pg1/performance_alert_conditions',
		response: one(CONDITIONS),
	},
	'pages.updateAlertConditions': {
		input: {
			pageId: 'pg1',
			conditions: [{ metric: 'onload', operator: '>', value: 3000 }],
		},
		method: 'POST',
		path: '/pages/pg1/performance_alert_conditions',
		body: {
			data: {
				type: 'performance_alert_conditions',
				attributes: {
					conditions: [{ metric: 'onload', operator: '>', value: 3000 }],
				},
			},
		},
		response: one(CONDITIONS),
	},
	'pages.deleteAlertConditions': {
		input: { pageId: 'pg1' },
		method: 'DELETE',
		path: '/pages/pg1/performance_alert_conditions',
		response: gone('performance_alert_conditions', 'pg1'),
	},
	'pageTags.list': {
		input: {},
		method: 'GET',
		path: '/page_tags',
		response: { data: [TAG] },
	},
	'pageTags.create': {
		input: { name: 'corsair-test', color: 'FF8800' },
		method: 'POST',
		path: '/page_tags',
		body: {
			data: {
				type: 'tag',
				attributes: { name: 'corsair-test', color: 'FF8800' },
			},
		},
		response: one(TAG),
	},
	'pageTags.get': {
		input: { tagId: 'tag1' },
		method: 'GET',
		path: '/page_tags/tag1',
		response: one(TAG),
	},
	'pageTags.update': {
		input: { tagId: 'tag1', description: 'Made by tests' },
		method: 'POST',
		path: '/page_tags/tag1',
		body: {
			data: { type: 'tag', attributes: { description: 'Made by tests' } },
		},
		response: one(TAG),
	},
	'pageTags.delete': {
		input: { tagId: 'tag1' },
		method: 'DELETE',
		path: '/page_tags/tag1',
		response: gone('tag', 'tag1'),
	},
	'pageTags.attachPages': {
		input: { tagId: 'tag1', pageIds: ['pg1'] },
		method: 'POST',
		path: '/page_tags/tag1/attach',
		body: { page_ids: ['pg1'] },
		response: one(TAG),
	},
	'pageTags.detachPages': {
		input: { tagId: 'tag1', pageIds: ['pg1'] },
		method: 'POST',
		path: '/page_tags/tag1/detach',
		body: { page_ids: ['pg1'] },
		response: one(TAG),
	},
};

const plugin = gtmetrix();
const nested = plugin.endpoints as unknown as Record<
	string,
	Record<
		string,
		(ctx: GtmetrixContext, input: unknown) => Promise<Record<string, unknown>>
	>
>;
function endpointFor(id: string) {
	const [group, action] = id.split('.') as [string, string];
	const fn = nested[group]?.[action];
	if (!fn) throw new Error(`no endpoint ${id}`);
	return fn;
}

beforeEach(() => mockRequest.mockReset());

describe('gtmetrix endpoints', () => {
	it('covers every route in the table, the endpoint tree and the metadata', () => {
		const ids = Object.keys(GTMETRIX_ROUTES).sort();
		expect(ids).toHaveLength(34);
		expect([...Object.keys(CASES), 'reports.resource'].sort()).toEqual(ids);
		expect(Object.keys(EndpointInputSchemas).sort()).toEqual(ids);
		const metas = plugin.endpointMeta as Record<
			string,
			{ riskLevel: string; description: string }
		>;
		expect(Object.keys(metas).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas as object).sort()).toEqual(ids);
		for (const [id, meta] of Object.entries(metas)) {
			expect(meta.description.length).toBeGreaterThan(15);
			const route = GTMETRIX_ROUTES[id as keyof typeof GTMETRIX_ROUTES];
			if (route.method === 'GET') expect(meta.riskLevel).toBe('read');
			if (route.method === 'DELETE') expect(meta.riskLevel).toBe('destructive');
			if (route.method === 'POST') expect(meta.riskLevel).toBe('write');
		}
		expect(Object.keys(endpoints)).toHaveLength(34);
	});

	it.each(Object.entries(CASES))(
		'%s calls its route and returns the whole response',
		async (id, { input, method, path, query, body, response }) => {
			mockRequest.mockResolvedValueOnce(response as never);
			const result = await endpointFor(id)(context(), input);

			expect(mockRequest).toHaveBeenCalledTimes(1);
			const [config, options] = mockRequest.mock.calls[0]!;
			expect(config.BASE).toBe('https://gtmetrix.com/api/2.0');
			expect(config.HEADERS).toMatchObject({
				Authorization: `Basic ${Buffer.from(`${KEY}:`).toString('base64')}`,
			});
			expect(options.method).toBe(method);
			expect(options.url).toBe(path);
			expect(options.query).toEqual(query);
			expect(options.body).toEqual(body);
			if (body !== undefined) {
				expect(options.mediaType).toBe('application/vnd.api+json');
			}
			// No key anywhere in what comes back.
			expect(JSON.stringify(result)).not.toContain(KEY);
			if (id === 'status.get') {
				expect(result).toEqual({
					data: {
						type: 'user',
						attributes: { api_credits: 5, account_type: 'Basic' },
					},
				});
			} else if (Array.isArray((response as { data?: unknown }).data)) {
				// Lists come back whole, with the next page number.
				expect(result).toEqual({
					...(response as object),
					next_page: (response as { links?: unknown }).links ? 2 : null,
				});
			} else {
				expect(result).toEqual(response);
			}
		},
	);

	it('parses the JSON:API text body core hands back', async () => {
		mockRequest.mockResolvedValueOnce(JSON.stringify(one(REPORT)) as never);
		const result = await endpointFor('reports.get')(context(), {
			reportId: 'rep1',
		});
		expect(result).toEqual(one(REPORT));
	});

	it('saves tests, reports, pages and tags by type', async () => {
		const ctx = context();
		mockRequest.mockResolvedValueOnce(one(REPORT) as never);
		await endpointFor('reports.get')(ctx, { reportId: 'rep1' });
		expect(ctx.db.reports!.upsertByEntityId).toHaveBeenCalledWith(
			'rep1',
			expect.objectContaining({
				id: 'rep1',
				gtmetrix_grade: 'A',
				performance_score: 97,
				largest_contentful_paint: 812,
			}),
		);
		// A finished test redirects to its report; it lands in reports.
		mockRequest.mockResolvedValueOnce(one(REPORT) as never);
		await endpointFor('tests.get')(ctx, { testId: 'tst1' });
		expect(ctx.db.tests!.upsertByEntityId).not.toHaveBeenCalled();
		mockRequest.mockResolvedValueOnce(many([{ data: PAGE }]) as never);
		await endpointFor('pages.list')(ctx, {});
		expect(ctx.db.pages!.upsertByEntityId).toHaveBeenCalledWith(
			'pg1',
			expect.objectContaining({
				url: 'https://example.com/',
				page_tags: ['tag1'],
			}),
		);
		mockRequest.mockResolvedValueOnce(STARTED as never);
		await endpointFor('tests.start')(ctx, { url: 'https://example.com/' });
		expect(ctx.db.tests!.upsertByEntityId).toHaveBeenCalledWith(
			'tst1',
			expect.objectContaining({ state: 'queued' }),
		);
		// A delete does not write the deleted record back.
		mockRequest.mockResolvedValueOnce(gone('tag', 'tag1') as never);
		await endpointFor('pageTags.delete')(ctx, { tagId: 'tag1' });
		expect(ctx.db.tags!.upsertByEntityId).not.toHaveBeenCalled();
	});

	it('returns the result when saving fails', async () => {
		const ctx = context();
		(ctx.db.tags!.upsertByEntityId as jest.Mock).mockRejectedValue(
			new Error('db down'),
		);
		const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
		mockRequest.mockResolvedValueOnce(one(TAG) as never);
		const result = await endpointFor('pageTags.get')(ctx, { tagId: 'tag1' });
		expect(result).toEqual(one(TAG));
		expect(warn).toHaveBeenCalledWith('[gtmetrix] could not save a tag record');
		warn.mockRestore();
	});

	it('returns a report file as a file output with its query flags', async () => {
		const har = new TextEncoder().encode('{"log":{"entries":[]}}');
		mockRequest.mockResolvedValueOnce({
			bytes: har,
			contentType: 'application/json',
		} as never);
		const result = await endpointFor('reports.resource')(context(), {
			reportId: 'rep1',
			resource: 'net.har',
		});
		const [, options] = mockRequest.mock.calls[0]!;
		expect(options.url).toBe('/reports/rep1/resources/net.har');
		expect(options.responseType).toBe('binary');
		expect(options.query).toBeUndefined();
		expect(result).toMatchObject({
			contentType: 'application/json',
			byteLength: har.byteLength,
			filename: 'net.har',
			text: '{"log":{"entries":[]}}',
		});

		const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0]);
		mockRequest.mockResolvedValueOnce({
			bytes: jpeg,
			contentType: 'image/jpeg',
		} as never);
		const frame = await endpointFor('reports.resource')(context(), {
			reportId: 'rep1',
			resource: 'filmstrip-frame.jpg',
			frameId: '7',
		});
		expect(mockRequest.mock.calls[1]![1].query).toEqual({ id: '7' });
		expect(frame).toMatchObject({
			contentType: 'image/jpeg',
			contentBase64: Buffer.from(jpeg).toString('base64'),
		});

		mockRequest.mockResolvedValueOnce({
			bytes: new Uint8Array([1]),
			contentType: 'application/pdf',
		} as never);
		await endpointFor('reports.resource')(context(), {
			reportId: 'rep1',
			resource: 'report.pdf',
			full: true,
		});
		expect(mockRequest.mock.calls[2]![1].query).toEqual({ full: 1 });
	});

	it('rejects ids that would change the path and bad inputs before calling', async () => {
		await expect(
			endpointFor('reports.get')(context(), { reportId: '../status' }),
		).rejects.toThrow('Invalid GTmetrix id');
		await expect(
			endpointFor('tests.list')(context(), { pageSize: 501 }),
		).rejects.toThrow();
		await expect(
			endpointFor('pageTags.create')(context(), { name: 'x', color: '#FFF' }),
		).rejects.toThrow();
		await expect(
			endpointFor('reports.resource')(context(), {
				reportId: 'rep1',
				resource: 'secrets.txt',
			}),
		).rejects.toThrow();
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('rejects a response that is not GTmetrix data', async () => {
		mockRequest.mockResolvedValueOnce({ data: 'nope' } as never);
		await expect(endpointFor('pageTags.list')(context(), {})).rejects.toThrow();
	});
});

describe('client helpers', () => {
	it('reads the next page number from links.next', () => {
		expect(nextPage({ links: { next: '/api/2.0/pages?page[number]=4' } })).toBe(
			4,
		);
		expect(
			nextPage({
				links: {
					next: 'https://gtmetrix.com/api/2.0/tests?page%5Bnumber%5D=2',
				},
			}),
		).toBe(2);
		expect(nextPage({ links: {} })).toBeNull();
		expect(nextPage(null)).toBeNull();
	});

	it('parses JSON text and leaves other values alone', () => {
		expect(parseJson('{"data":[]}')).toEqual({ data: [] });
		expect(parseJson('')).toBeUndefined();
		expect(parseJson('not json')).toBe('not json');
		const object = { a: 1 };
		expect(parseJson(object)).toBe(object);
	});
});
