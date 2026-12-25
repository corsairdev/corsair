import { readFileSync } from 'node:fs';
import type { ApiError } from 'corsair/http';
import type { z } from 'zod';
import {
	endpointMeta,
	endpointSchemas,
	endpoints as endpointTree,
} from './endpoints';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import { errorHandlers } from './error-handlers';

// company.ts has tests of its own.
jest.mock('./company', () => ({
	companyOf: async () => ({
		companyId: 'exampleco',
		orgId: 'ExampleOrg1@AdobeOrg',
	}),
}));

// Requests and replies differ by operation. Each one goes through its own schema.
type Value = z.infer<ReturnType<typeof z.json>>;
type Json = Record<string, Value>;
type Case = {
	id: string;
	method: string;
	url: string;
	args: Json;
	response: Value;
	/** Set when the plugin leaves a credential out of the reply. */
	result?: Value;
	status?: number;
	headers?: Record<string, string>;
	body?: Value;
};
const load = (file: string) =>
	JSON.parse(readFileSync(__dirname + '/' + file, 'utf8'));
const cases: Case[] = load('wire.json');
const examples: { requests: [string, Json][]; replies: [string, Value][] } =
	load('examples.json');
const signIn = (token: string) =>
	JSON.stringify({ client_id: 'client', token });
const key = signIn('mock-access');
const reply = (body: Value, init?: ResponseInit) =>
	body === null
		? new Response(null, { status: 204, ...init })
		: Response.json(body, init);

function call(id: string, args: Json, ctx: object = { key }): Promise<Value> {
	const [group, action] = id.split('.') as [string, string];
	// The fixture names the operation, so its input type is only known at run time.
	const tree = endpointTree as unknown as Record<
		string,
		Record<string, (ctx: object, args: Json) => Promise<Value>>
	>;
	return tree[group]![action]!(ctx, args);
}
const mock = () => jest.spyOn(globalThis, 'fetch');
const byId: Record<string, Route> = routes;
const byRisk = (risk: string) =>
	cases.find((c) => byId[c.id]!.riskLevel === risk)!;
// Resolves with the refusal, so its fields can be checked.
const refusal = (c: Case): Promise<ApiError> =>
	call(c.id, c.args).then(
		() => {
			throw new Error(c.id + ' was not refused');
		},
		(error: ApiError) => error,
	);

it('has a request fixture for every route', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(Object.keys(routes).sort());
	expect(Object.keys(endpointMeta).sort()).toEqual(
		Object.keys(endpointSchemas).sort(),
	);
});

it.each(cases)('$id sends $method and reads the reply', async (c) => {
	const spy = mock().mockResolvedValueOnce(
		reply(c.response, c.status ? { status: c.status } : undefined),
	);
	expect(await call(c.id, c.args)).toEqual(
		byId[c.id]!.empty ? null : (c.result ?? c.response),
	);
	expect(spy).toHaveBeenCalledTimes(1);
	const [url, init] = spy.mock.calls[0]!;
	expect(String(url)).toBe(c.url);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer mock-access');
	expect(headers.get('x-api-key')).toBe('client');
	expect(headers.get('x-gw-ims-org-id')).toBe(
		byId[c.id]!.anyCompany ? null : 'ExampleOrg1@AdobeOrg',
	);
	expect(headers.get('Accept')).toBe('application/json');
	expect(headers.get('Content-Type')).toBe(
		c.method === 'GET' ? null : 'application/json',
	);
	for (const [name, value] of Object.entries(c.headers ?? {}))
		expect(headers.get(name)).toBe(value);
	expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
		c.body,
	);
});

it('takes the request examples in the reference', () => {
	expect(examples.requests.length).toBeGreaterThan(0);
	for (const [id, args] of examples.requests) {
		const { input } = endpointSchemas[id as keyof typeof endpointSchemas];
		expect([id, input.safeParse(args).error?.issues]).toEqual([id, undefined]);
	}
});
it('takes the reply examples in the reference', () => {
	expect(examples.replies.length).toBeGreaterThan(0);
	for (const [id, body] of examples.replies) {
		const { output } = endpointSchemas[id as keyof typeof endpointSchemas];
		expect([id, output.safeParse(body).error?.issues]).toEqual([id, undefined]);
	}
});

it('refuses a malformed token before a request and never repeats it', async () => {
	const spy = mock();
	const c = byRisk('read');
	for (const bad of ['bad key', 'bad\nkey', 'clé', '']) {
		const error = await call(c.id, c.args, { key: signIn(bad) }).catch(
			(e) => e,
		);
		expect(error).toBeInstanceOf(Error);
		if (bad) expect(String(error)).not.toContain(bad);
	}
	expect(spy).not.toHaveBeenCalled();
});
it('keeps path values inside their segment', async () => {
	const spy = mock();
	const bad = [
		...['', '.', '..', '%2e%2e', '%252e%252e', '%2E.', 'a/b', '../a', 'a\\b'],
		...['a%2Fb', 'a%252Fb', 'a%5Cb', 'a?b=1', 'a#b', ' ', 'a\tb', 'a\nb', ' a'],
	];
	const paths: [string, Json, string][] = [
		...cases.map((c): [string, Json, string] => [
			c.id,
			c.args,
			byId[c.id]!.path,
		]),
	];
	let checked = 0;
	for (const [id, args, path] of paths)
		for (const [, field] of path.matchAll(/\{(\w+)\}/g))
			for (const value of bad) {
				checked++;
				await expect(call(id, { ...args, [field!]: value })).rejects.toThrow(
					'input at ' + field,
				);
			}
	expect(checked).toBeGreaterThan(0);
	expect(spy).not.toHaveBeenCalled();
});
it('refuses an unknown field without repeating its name', async () => {
	const spy = mock();
	const c = byRisk('read');
	const { message } = await refusal({ ...c, args: { ...c.args, Jane_Doe: 1 } });
	expect(message).toContain('Invalid Adobe Analytics ' + c.id);
	expect(message).toContain('a field that this operation does not take');
	expect(message).not.toContain('Jane');
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ error_code: '429050', message: 'private' },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('429050');
	expect(error.message).not.toContain('private');
	expect(await errorHandlers.RATE_LIMIT.handler(error)).toMatchObject({
		maxRetries: 3,
		headersRetryAfterMs: 4000,
	});
});
it('keeps the status and the wait of an error whose text breaks off', async () => {
	const broken = new ReadableStream({
		start: (stream) => stream.error(new Error('private')),
	});
	mock().mockResolvedValueOnce(
		new Response(broken, { status: 429, headers: { 'Retry-After': '4' } }),
	);
	const error = await refusal(byRisk('read'));
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).not.toContain('private');
});
it('names the refused fields and keeps their messages out', async () => {
	mock().mockResolvedValueOnce(
		Response.json(
			{ error: { fields: { 'items.4.name': ['private'], 'a b': [] } } },
			{ status: 422 },
		),
	);
	const { message } = await refusal(byRisk('destructive'));
	expect(message).toContain('Fields: items.4.name.');
	expect(message).not.toContain('private');
});
it('does not take an empty answer or a refused token for a working sign-in', async () => {
	const check = cases.find((c) => c.id === 'account.listCompanies')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json(
				{ error_code: '403010', message: 'Oauth token is missing.' },
				{ status: 401 },
			),
		);
	for (let i = 0; i < 2; i++)
		await expect(call(check.id, check.args)).rejects.toThrow(
			'Invalid or empty',
		);
	expect(await refusal(check)).toMatchObject({ status: 401 });
});
it('never reports a finished change as failed', async () => {
	const change = cases.find(
		(c) => byId[c.id]!.riskLevel !== 'read' && !byId[c.id]!.empty,
	)!;
	// One reply is not what the reference shows, the others can't be read at all.
	const replies: [string, string][] = [
		['"text"', 'but its reply was unexpected'],
		['{"id":', "but its reply couldn't be read"],
		['<html>', "but its reply couldn't be read"],
	];
	for (const [body, text] of replies) {
		mock().mockResolvedValueOnce(new Response(body));
		const { message } = await refusal(change);
		expect(message).toContain('Adobe Analytics accepted ' + change.id);
		expect(message).toContain(text);
		expect(message).toContain('Check the outcome before retrying');
	}
});
it('does not return a refusal inside a 200 as a record', async () => {
	const some = cases.filter((c) => !byId[c.id]!.accept && !byId[c.id]!.binary);
	const write = some.find(
		(c) => byId[c.id]!.riskLevel !== 'read' && !byId[c.id]!.empty,
	)!;
	const read = some.find((c) => byId[c.id]!.riskLevel === 'read')!;
	for (const c of [write, read])
		for (const [body, status] of [
			[{ status: 422, success: false, message: 'private' }, 422],
			[{ success: false }, 400],
			[{ errorCode: 'invalid_data', errorDescription: 'private' }, 400],
		] as const) {
			mock().mockResolvedValueOnce(Response.json(body));
			const error = await refusal(c);
			expect(error).toMatchObject({ status });
			expect(error.message).toContain(c.id + ' failed with ' + status);
			expect(error.message).not.toContain('private');
		}
});
it('takes only the documented answer to a change for done', async () => {
	const changes = cases.filter((c) => byId[c.id]!.riskLevel !== 'read');
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes) {
		const { empty, mayBeEmpty } = byId[c.id]!;
		const words = [
			'{"status":"rejected"}',
			'{"message":"Not saved"}',
			'{"success":"false"}',
			'"Failed"',
			'{"status":"error","message":"private"}',
		];
		if (empty) words.push('false', '0', '["x"]');
		else if (!mayBeEmpty) words.push('{}', '[]');
		for (const body of words) {
			mock().mockResolvedValueOnce(new Response(body));
			const { message } = await refusal(c);
			expect(message).toContain(c.id);
			expect(message).toContain('Check the outcome before retrying');
			expect(message).not.toContain('private');
		}
	}
});
it('says which rows of a batch failed, although Adobe answers 200', async () => {
	const batches = cases.filter(
		(c) => byId[c.id]!.riskLevel !== 'read' && Array.isArray(c.response),
	);
	expect(batches.map((c) => c.id).sort()).toEqual([
		'shares.replaceForComponents',
		'tags.create',
		'tags.replaceForComponents',
	]);
	for (const c of batches) {
		// The filter above leaves lists of records only.
		const [row] = c.response as Json[];
		const good = { ...row!, status: { success: true } };
		const bad = (name: Json) => ({
			...row!,
			...name,
			status: { success: false, message: 'private' },
		});
		const spy = mock();
		const said = async (rows: Json[]) => {
			spy.mockResolvedValueOnce(Response.json(rows));
			return (await refusal(c)).message;
		};
		const name = c.id === 'tags.create' ? 'id' : 'componentId';
		const mixed = await said([good, bad({ [name]: 'seg-2' }), good]);
		expect(mixed).toBe(
			'Adobe Analytics ' +
				c.id +
				' failed for 1 of 3 rows: row 2 (seg-2). The other rows may be saved. Check the outcome before retrying.',
		);
		const none = await said([bad({ [name]: null }), bad({ [name]: 'a b' })]);
		expect(none).toContain('failed for 2 of 2 rows: row 1, row 2. Check');
		spy.mockResolvedValueOnce(Response.json([good, good]));
		await expect(call(c.id, c.args)).resolves.toHaveLength(2);
	}
});
it('returns one record as an object, not as a list', () => {
	const ids = [
		'metrics.get',
		'reportSuites.get',
		'virtualReportSuites.get',
		'virtualReportSuites.create',
		'virtualReportSuites.update',
	] as const;
	for (const id of ids) {
		const { output } = endpointSchemas[id];
		expect([id, output.safeParse([{ id: 'a' }]).success]).toEqual([id, false]);
		expect([id, output.safeParse({ id: 'a' }).success]).toEqual([id, true]);
	}
	const lists = [
		'metrics.list',
		'reportSuites.list',
		'reportSuites.listTimezones',
		'virtualReportSuites.list',
		'shares.replaceForComponents',
	] as const;
	for (const id of lists) {
		const { output } = endpointSchemas[id];
		expect([id, output.safeParse([[1]]).success]).toEqual([id, false]);
		expect([id, output.safeParse([{}]).success]).toEqual([id, true]);
	}
});
it('keeps a saved record whose own status is a failure', async () => {
	const saved = cases.filter(
		(c) => byId[c.id]!.tells && !Array.isArray(c.response),
	);
	expect(saved.length).toBeGreaterThan(0);
	for (const c of saved) {
		// Every reply here is an object, which the filter above can't tell TypeScript.
		const { status: _, ...record } = c.response as Json;
		mock().mockResolvedValueOnce(Response.json({ ...record, state: 'failed' }));
		await expect(call(c.id, c.args)).resolves.toBeTruthy();
	}
});
// Each of these publishes, shares, or replaces or removes something saved.
it.each([
	'dataRepair.createJob',
	'shares.create',
	'shares.replaceForComponents',
	'segments.replaceDefinition',
	'virtualReportSuites.update',
	'classifications.importRows',
	'tags.replaceForComponents',
	'dataWarehouse.resendReport',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	['segments.update', { id: 'a', body: {} }, 'body. Give at least one field'],
	[
		'segments.update',
		{
			id: 'a',
			body: {
				definition: {
					container: {
						func: 'container',
						pred: {
							str: '',
							val: { func: 'attr', name: 'variables/evar7' },
							func: 'streq',
							description: 'Custom Conversion 7',
						},
						context: 'hits',
					},
					func: 'segment',
					version: [1, 0, 0],
				},
			},
		},
		'body. It has a field that this operation does not take',
	],
	[
		'segments.replaceDefinition',
		{ id: 'a', body: { definition: {} } },
		'body.definition',
	],
	[
		'projects.update',
		{ id: 'a', body: { owner: 1 } },
		'body. It has a field that this operation does not take',
	],
	[
		'reports.run',
		{
			body: {
				rsid: 'a',
				globalFilters: [],
				metricContainer: { metrics: [{ id: 'metrics/visits' }] },
			},
		},
		'body.globalFilters',
	],
	[
		'reports.run',
		{
			body: {
				rsid: 'a',
				globalFilters: [{ type: 'dateRange', dateRange: 'last week' }],
				metricContainer: { metrics: [{ id: 'metrics/visits' }] },
			},
		},
		'body.globalFilters.0.dateRange. Give a start and an end with / between them',
	],
	[
		'reports.run',
		{
			body: {
				rsid: 'a',
				globalFilters: [
					{ type: 'dateRange', dateRange: '2026-02-01/2026-02-30' },
				],
				metricContainer: { metrics: [{ id: 'metrics/visits' }] },
			},
		},
		'body.globalFilters.0.dateRange. Use dates that exist, such as 2026-01-01T00:00:00, or rolling ones such as td-7d',
	],
	[
		'reports.run',
		{
			body: {
				rsid: 'a',
				globalFilters: [
					{ type: 'dateRange', dateRange: '2026-02-01/2026-01-01' },
				],
				metricContainer: { metrics: [{ id: 'metrics/visits' }] },
			},
		},
		'body.globalFilters.0.dateRange. The end has to be after the start',
	],
	[
		'reports.run',
		{
			body: {
				rsid: 'a',
				globalFilters: [{ type: 'dateRange' }],
				metricContainer: { metrics: [{ id: 'metrics/visits' }] },
			},
		},
		'body.globalFilters.0.dateRange',
	],
	[
		'reports.run',
		{
			body: {
				rsid: 'a',
				globalFilters: [{ type: 'segment', segmentId: 's1' }],
				metricContainer: { metrics: [{ id: 'metrics/visits' }] },
			},
		},
		'body.globalFilters. Needs a dateRange filter',
	],
	[
		'reports.run',
		{
			body: {
				rsid: 'a',
				globalFilters: [
					{
						type: 'dateRange',
						dateRange: '2026-01-01T00:00:00/2026-02-01T00:00:00',
					},
					{ type: 'segment' },
				],
				metricContainer: { metrics: [{ id: 'metrics/visits' }] },
			},
		},
		'body.globalFilters.1.segmentId. Give segmentId or segmentDefinition',
	],
	[
		'reports.run',
		{
			body: {
				rsid: 'a',
				globalFilters: [
					{
						type: 'dateRange',
						dateRange: '2026-01-01T00:00:00/2026-02-01T00:00:00',
					},
					{ type: 'segment', segmentID: 's1' },
				],
				metricContainer: { metrics: [{ id: 'metrics/visits' }] },
			},
		},
		'body.globalFilters.1. It has a field that this operation does not take',
	],
	[
		'reports.run',
		{
			body: {
				rsid: 'a',
				globalFilters: [
					{
						type: 'dateRange',
						dateRange: '2026-01-01T00:00:00/2026-02-01T00:00:00',
					},
					{ type: 'segment', segmentId: 's1', dateRange: 'x' },
				],
				metricContainer: { metrics: [{ id: 'metrics/visits' }] },
			},
		},
		'body.globalFilters.1. It has a field that this operation does not take',
	],
	[
		'reports.run',
		{
			body: {
				rsid: 'a',
				globalFilters: [
					{
						type: 'dateRange',
						dateRange: '2026-01-01T00:00:00/2026-02-01T00:00:00',
					},
				],
				metricContainer: { metrics: [{ id: 'metrics/visits' }] },
				settings: { limits: 5 },
			},
		},
		'body.settings. It has a field that this operation does not take',
	],
	[
		'reports.run',
		{
			body: {
				rsid: 'a',
				globalFilters: [
					{
						type: 'dateRange',
						dateRange: '2026-01-01T00:00:00/2026-02-01T00:00:00',
					},
				],
				metricContainer: {
					metrics: [{ id: 'metrics/visits', filters: ['0'] }],
				},
			},
		},
		'body.metricContainer.metrics.0.filters. Names a filter that metricFilters does not have',
	],
	[
		'reports.run',
		{
			body: {
				rsid: 'a b',
				globalFilters: [
					{
						type: 'dateRange',
						dateRange: '2026-01-01T00:00:00/2026-02-01T00:00:00',
					},
				],
				metricContainer: { metrics: [{ id: 'metrics/visits' }] },
			},
		},
		'body.rsid',
	],
	[
		'reports.runRealtime',
		{
			body: {
				rsid: 'a',
				globalFilters: [{ type: 'dateRange', dateRangeRelative: 'now' }],
				metricContainer: { metrics: [{ id: 'metrics/visits' }] },
			},
		},
		'body.globalFilters.0',
	],
	[
		'shares.create',
		{
			body: { componentId: 'a', componentType: 'segment', shareToType: 'user' },
		},
		'body.shareToId. Needed for a user or a group, not for all',
	],
	[
		'shares.create',
		{
			body: {
				componentId: 'a',
				componentType: 'segment',
				shareToType: 'all',
				shareToId: 1,
			},
		},
		'body.shareToId. Needed for a user or a group, not for all',
	],
	[
		'shares.create',
		{
			body: {
				componentId: 'a',
				componentType: 'alert',
				shareToType: 'user',
				shareToId: 1,
			},
		},
		'body.componentType',
	],
	[
		'shares.create',
		{
			body: {
				componentId: 'a',
				componentType: 'project',
				shareToType: 'user',
				shareToId: 1,
			},
		},
		'body.accessLevel. Needed for a project: Adobe names no default',
	],
	[
		'shares.replaceForComponents',
		{
			body: [
				{
					componentType: 'project',
					componentId: 'a',
					shares: [{ shareToType: 'all' }],
				},
			],
		},
		'body.0.accessLevel. Needed for a project: Adobe names no default',
	],
	[
		'dataRepair.createJob',
		{
			reportSuiteId: 'a',
			validationToken: 'b',
			validateOnly: true,
			dateRangeStart: '2026-01-01',
			dateRangeEnd: '2026-01-02',
			body: { variables: {} },
		},
		'body.variables. Give at least one variable',
	],
	[
		'dataRepair.createJob',
		{
			reportSuiteId: 'a',
			validationToken: 'b',
			validateOnly: true,
			dateRangeStart: '2026-01-01',
			dateRangeEnd: '2026-01-02',
			body: { variables: { evar1: { action: 'delete' } } },
		},
		'body.variables.*. A delete needs a filter. Without one Adobe clears every row',
	],
	[
		'dataRepair.createJob',
		{
			reportSuiteId: 'a',
			validationToken: 'b',
			validateOnly: true,
			dateRangeStart: '2026-01-01',
			dateRangeEnd: '2026-01-02',
			body: {
				variables: {
					evar1: {
						action: 'delete',
						fliter: { condition: 'inList', matchValues: ['Fox'] },
					},
				},
			},
		},
		'body.variables.*. It has a field that this operation does not take',
	],
	[
		'dataRepair.createJob',
		{
			reportSuiteId: 'a',
			validationToken: 'b',
			validateOnly: true,
			dateRangeStart: '2026-01-01',
			dateRangeEnd: '2026-01-02',
			body: {
				variables: {
					evar1: {
						action: 'delete',
						filter: {
							condition: 'inList',
							matchValues: ['Fox'],
							matchValue: 'Fox',
						},
					},
				},
			},
		},
		'body.variables.*.filter. It has a field that this operation does not take',
	],
	[
		'dataRepair.createJob',
		{
			reportSuiteId: 'a',
			validationToken: 'b',
			validateOnly: true,
			dateRangeStart: '2026-01-01',
			dateRangeEnd: '2026-01-02',
			body: {
				variables: {
					evar1: { action: 'delete', filter: { condition: 'contains' } },
				},
			},
		},
		'body.variables.*.filter.matchValue',
	],
	[
		'dataRepair.createJob',
		{
			reportSuiteId: 'a',
			validationToken: 'b',
			validateOnly: true,
			dateRangeStart: '2026-01-01',
			dateRangeEnd: '2026-01-02',
			body: {
				variables: {
					evar1: {
						action: 'delete',
						filter: { condition: 'contains', matchValue: '' },
					},
				},
			},
		},
		'body.variables.*.filter.matchValue',
	],
	[
		'dataRepair.createJob',
		{
			reportSuiteId: 'a',
			validationToken: 'b',
			validateOnly: true,
			dateRangeStart: '2026-01-01',
			dateRangeEnd: '2026-01-02',
			body: {
				variables: {
					evar1: { action: 'delete', filter: { condition: 'isEmpty' } },
				},
			},
		},
		'body.variables.*. isEmpty does not go with delete',
	],
	[
		'dataRepair.createJob',
		{
			reportSuiteId: 'a',
			validationToken: 'b',
			validateOnly: true,
			dateRangeStart: '2026-01-01',
			dateRangeEnd: '2026-01-02',
			body: { variables: { evar1: { action: 'delete', filters: [] } } },
		},
		'body.variables.*.filters',
	],
	[
		'dataRepair.createJob',
		{
			reportSuiteId: 'a',
			validationToken: 'b',
			validateOnly: true,
			dateRangeStart: '2026-01-01',
			dateRangeEnd: '2026-01-02',
			body: {
				variables: {
					evar1: {
						action: 'delete',
						filter: { condition: 'inList', matchValues: ['Fox'] },
						allRows: true,
					},
				},
			},
		},
		'body.variables.*. It has a field that this operation does not take',
	],
	[
		'dataRepair.createJob',
		{
			reportSuiteId: 'a',
			validationToken: 'b',
			validateOnly: true,
			dateRangeStart: '2026-01-01',
			dateRangeEnd: '2026-01-02',
			body: {
				variables: {
					evar1: {
						action: 'delete',
						filter: {
							condition: 'inList',
							matchValues: ['Fox'],
							variable: 'evar300',
						},
					},
				},
			},
		},
		'body.variables.*.filter.variable. Not a variable that Data Repair knows',
	],
	[
		'dataRepair.createJob',
		{
			reportSuiteId: 'a',
			validationToken: 'b',
			validateOnly: true,
			dateRangeStart: '2026-01-01',
			dateRangeEnd: '2026-01-02',
			body: {
				variables: {
					activitymap: {
						action: 'delete',
						filter: { condition: 'inList', matchValues: ['Fox'] },
					},
				},
			},
		},
		'body.variables.*. Adobe takes no filter here, so this would clear every row. Not offered',
	],
	[
		'dataRepair.createJob',
		{
			reportSuiteId: 'a',
			validationToken: 'b',
			validateOnly: true,
			dateRangeStart: '2026-01-01',
			dateRangeEnd: '2026-01-02',
			body: {
				variables: {
					ipaddress: {
						action: 'delete',
						filter: { condition: 'contains', matchValue: '1' },
					},
				},
			},
		},
		'body.variables.*. Adobe takes only inList for this variable',
	],
	[
		'dataRepair.createJob',
		{
			reportSuiteId: 'a',
			validationToken: 'b',
			validateOnly: true,
			dateRangeStart: '2026-01-01',
			dateRangeEnd: '2026-01-02',
			body: {
				variables: {
					page: {
						action: 'delete',
						filter: { condition: 'inList', matchValues: ['Fox'] },
					},
				},
			},
		},
		'body.variables.*. Adobe has no delete for this variable',
	],
	[
		'dataRepair.createJob',
		{
			reportSuiteId: 'a',
			validationToken: 'b',
			validateOnly: true,
			dateRangeStart: '2026-01-01',
			dateRangeEnd: '2026-01-02',
			body: {
				variables: {
					evar1: {
						action: 'set',
						filter: { condition: 'inList', matchValues: ['Fox'] },
					},
				},
			},
		},
		'body.variables.*.setValue',
	],
	[
		'dataRepair.createJob',
		{
			reportSuiteId: 'a',
			validationToken: 'b',
			validateOnly: true,
			dateRangeStart: '2026-01-01',
			dateRangeEnd: '2026-01-02',
			body: { variables: { evar1: { action: 'set', setValue: 'x' } } },
		},
		'body.variables.*. Give a filter, or allRows true to overwrite every row',
	],
	[
		'dataRepair.createJob',
		{
			reportSuiteId: 'a',
			validationToken: 'b',
			validateOnly: true,
			dateRangeStart: '2026-01-01',
			dateRangeEnd: '2026-01-02',
			body: {
				variables: { evar1: { action: 'set', setValue: '', allRows: true } },
			},
		},
		'body.variables.*.setValue',
	],
	[
		'dataRepair.createJob',
		{
			reportSuiteId: 'a',
			validationToken: 'b',
			validateOnly: true,
			dateRangeStart: '2026-01-01',
			dateRangeEnd: '2026-01-02',
			body: {
				variables: {
					evar1: {
						action: 'deleteQueryString',
						filter: { condition: 'inList', matchValues: ['Fox'] },
					},
				},
			},
		},
		'body.variables.*. It has a field that this operation does not take',
	],
	[
		'dataRepair.createJob',
		{
			reportSuiteId: 'a',
			validateOnly: true,
			dateRangeStart: '2026-01-01',
			dateRangeEnd: '2026-01-02',
			body: {
				variables: {
					evar1: {
						action: 'delete',
						filter: { condition: 'inList', matchValues: ['Fox'] },
					},
				},
			},
		},
		'validationToken',
	],
	[
		'dataRepair.createJob',
		{
			reportSuiteId: 'a',
			validationToken: 'b',
			dateRangeStart: '2026-01-01',
			dateRangeEnd: '2026-01-02',
			body: {
				variables: {
					evar1: {
						action: 'delete',
						filter: { condition: 'inList', matchValues: ['Fox'] },
					},
				},
			},
		},
		'validateOnly',
	],
	[
		'dataRepair.createJob',
		{
			reportSuiteId: 'a',
			validationToken: 'b',
			validateOnly: true,
			dateRangeStart: '2026-01-05',
			dateRangeEnd: '2026-01-02',
			body: {
				variables: {
					evar1: {
						action: 'delete',
						filter: { condition: 'inList', matchValues: ['Fox'] },
					},
				},
			},
		},
		'dateRangeEnd. The end is before the start',
	],
	[
		'dataRepair.createJob',
		{
			reportSuiteId: 'a',
			validationToken: 'b',
			validateOnly: true,
			dateRangeStart: '2026-01-01',
			dateRangeEnd: '2099-01-05',
			body: {
				variables: {
					evar1: {
						action: 'delete',
						filter: { condition: 'inList', matchValues: ['Fox'] },
					},
				},
			},
		},
		'dateRangeEnd. Has to be before the current month',
	],
	[
		'dataRepair.createJob',
		{
			reportSuiteId: 'a',
			validationToken: 'b',
			validateOnly: true,
			dateRangeStart: '2001-01-05',
			dateRangeEnd: '2026-01-02',
			body: {
				variables: {
					evar1: {
						action: 'delete',
						filter: { condition: 'inList', matchValues: ['Fox'] },
					},
				},
			},
		},
		'dateRangeStart. Adobe goes back 60 months',
	],
	[
		'classifications.importRows',
		{
			dataset_id: 'a',
			body: {
				dataFormat: 'json',
				jobName: 'b',
				data: [{ key: 'k', data: { Brand: '' } }],
			},
		},
		'body.data.0. An empty value without action delete-field empties the whole column for every key. Set clearColumn true if that is meant',
	],
	[
		'classifications.importRows',
		{
			dataset_id: 'a',
			body: {
				dataFormat: 'json',
				jobName: 'b',
				data: [{ key: 'k', data: { Brand: '~empty~' } }],
			},
		},
		'body.data.0. An empty value without action delete-field empties the whole column for every key. Set clearColumn true if that is meant',
	],
	[
		'classifications.importRows',
		{
			dataset_id: 'a',
			body: {
				dataFormat: 'json',
				jobName: 'b',
				data: [{ key: 'k', data: { Brand: '~deletekey~' } }],
				clearColumn: true,
			},
		},
		'body.data.0. Use action delete-key',
	],
	[
		'classifications.importRows',
		{
			dataset_id: 'a',
			body: { dataFormat: 'json', jobName: 'b', data: [{ key: 'k' }] },
		},
		'body.data.0. Name at least one column in data',
	],
	[
		'classifications.importRows',
		{
			dataset_id: 'a',
			body: {
				dataFormat: 'json',
				jobName: 'b',
				data: [{ key: 'k', action: 'delete-field', data: { Brand: 'x' } }],
			},
		},
		'body.data.0. delete-field takes an empty text for each column',
	],
	[
		'classifications.importRows',
		{
			dataset_id: 'a',
			body: {
				dataFormat: 'json',
				jobName: 'b',
				data: [{ key: 'k', action: 'delete-key', data: { Brand: 'x' } }],
			},
		},
		'body.data.0. delete-key takes no data',
	],
	[
		'dateRanges.create',
		{ body: { name: 'a', definition: { func: 'date-range' } } },
		'body.definition',
	],
	[
		'dateRanges.create',
		{ body: { name: 'a', definition: 'January' } },
		'body.definition. Give a start and an end with / between them',
	],
	[
		'dataWarehouse.resendReport',
		{ UUID: 'a', body: { metadata: { status: 'Canceled' } } },
		'body.metadata.status',
	],
	['dataWarehouse.listRequests', {}, 'rsid'],
	['dataWarehouse.listReports', {}, 'scheduledRequestUUID'],
	['segments.list', { limit: 0 }, 'limit'],
	['projects.validate', { body: { project: { name: 'a' } } }, 'rsid'],
	['tags.removeFromComponents', { componentType: 'segment' }, 'componentIds'],
	[
		'tags.removeFromComponents',
		{ componentType: 'segment', componentIds: [] },
		'componentIds',
	],
	[
		'tags.removeFromComponents',
		{ componentType: 'segment', componentIds: [''] },
		'componentIds.0',
	],
	[
		'tags.removeFromComponents',
		{ componentType: 'segment', componentIds: [','] },
		'componentIds.0',
	],
	[
		'usageLogs.list',
		{ startDate: 'yesterday', endDate: '2026-01-02T00:00:00Z' },
		'startDate',
	],
	[
		'usageLogs.list',
		{ startDate: '2026-01-01T00:00:00Z', endDate: '2026-06-01T00:00:00Z' },
		'endDate. One call covers 3 months at most',
	],
	[
		'virtualReportSuites.create',
		{ body: { name: 'a', parentRsid: 'b', owner: 1 } },
		'body. It has a field that this operation does not take',
	],
])('%s refuses %j', async (id, args, place) => {
	const spy = mock();
	await expect(call(id, args)).rejects.toThrow('input at ' + place + '.');
	expect(spy).not.toHaveBeenCalled();
});

it('never retries a throttled write and warns after an uncertain one', async () => {
	const c = byRisk('destructive');
	mock()
		.mockResolvedValueOnce(Response.json({}, { status: 429 }))
		.mockRejectedValueOnce(new Error('private'))
		.mockResolvedValueOnce(Response.json({}, { status: 502 }));
	const error = await refusal(c);
	expect(await errorHandlers.RATE_LIMIT.handler(error)).toEqual({
		maxRetries: 0,
	});
	for (let i = 0; i < 2; i++)
		await expect(call(c.id, c.args)).rejects.toThrow(
			'Check the outcome before retrying',
		);
});
it('renews a refused write once and gives up on the second refusal', async () => {
	const c = byRisk('destructive');
	const fresh = signIn('fresh');
	const refresh = jest.fn(async () => fresh);
	const spy = mock().mockImplementation(async () =>
		Response.json({}, { status: 401 }),
	);
	await expect(
		call(c.id, c.args, { key, _refreshAuth: refresh }),
	).rejects.toMatchObject({ status: 401 });
	expect(refresh).toHaveBeenCalledTimes(1);
	expect(spy).toHaveBeenCalledTimes(2);
	expect(new Headers(spy.mock.calls[1]![1]?.headers).get('Authorization')).toBe(
		'Bearer fresh',
	);
});

it('leaves the logins of upload accounts out of every reply', async () => {
	const login = { ftp_username: 'private', ftp_password: 'private' };
	const some = cases.filter(({ id }) => id.startsWith('dataSources.'));
	expect(some.length).toBe(4);
	for (const c of some)
		for (const body of [
			login,
			[login],
			{ delivery: { legacyS3: { awsAccessKey: 'private' } } },
		]) {
			mock().mockResolvedValueOnce(Response.json(body));
			const said = await call(c.id, c.args).then(JSON.stringify, String);
			expect(said).not.toContain('private');
		}
});

it('asks for project pages, which Adobe otherwise returns whole', async () => {
	const spy = mock().mockResolvedValueOnce(Response.json({ content: [] }));
	await call('projects.list', { limit: 5 });
	const { searchParams } = new URL(String(spy.mock.calls[0]![0]));
	expect([searchParams.get('pagination'), searchParams.get('limit')]).toEqual([
		'true',
		'5',
	]);
});

it('says which columns of a report are missing', async () => {
	const c = cases.find(({ id }) => id === 'reports.run')!;
	const args = {
		body: {
			...(c.args.body as Json),
			metricContainer: {
				metrics: [
					{ columnId: 'a', id: 'metrics/visits' },
					{ columnId: 'b', id: 'metrics/revenue' },
					{ columnId: 'c', id: 'metrics/orders' },
				],
			},
		},
	};
	const reply = (columns: Json) => ({
		rows: [{ itemId: '1', data: [5] }],
		columns,
	});
	const error = {
		columnId: 'b',
		errorCode: 'unauthorized_metric',
		errorDescription: 'x',
	};
	const spy = mock()
		.mockResolvedValueOnce(
			Response.json(reply({ columnIds: ['a'], columnErrors: [error] }), {
				status: 206,
			}),
		)
		.mockResolvedValueOnce(Response.json({ rows: [] }, { status: 206 }))
		.mockResolvedValueOnce(
			Response.json(reply({ columnIds: ['a', 'b', 'c'] })),
		);
	const said = async () => ((await call(c.id, args)) as Json).note;
	expect(await said()).toBe(
		'Columns missing from this report: b (unauthorized_metric), c. Match data to columns.columnIds, not to the metrics you asked for.',
	);
	expect(await said()).toContain('did not say what is missing');
	expect(await said()).toBeUndefined();
	expect(spy).toHaveBeenCalledTimes(3);
});
it.each(['reports.run', 'reports.runRealtime'])(
	'%s takes totals without rows',
	async (id) => {
		const c = cases.find((one) => one.id === id)!;
		const body = {
			totalElements: 0,
			summaryData: { totals: [6473], filteredTotals: ['NaN'] },
		};
		mock().mockResolvedValueOnce(Response.json(body));
		expect(await call(id, c.args)).toEqual(body);
		for (const some of [
			{ rows: [] },
			{ summaryData: { totals: [] } },
			{ summaryData: { filteredTotals: [1] } },
		]) {
			mock().mockResolvedValueOnce(Response.json(some));
			expect(await call(id, c.args)).toEqual(some);
		}
		for (const none of [
			{ totalElements: 0 },
			{ summaryData: {} },
			{ summaryData: { totals: null, note: 'a' } },
		]) {
			mock().mockResolvedValueOnce(Response.json(none));
			await expect(call(id, c.args)).rejects.toThrow('response at rows');
		}
	},
);
it('sends what decides over a deletion, and none of its own switches', async () => {
	const sent = async (id: string, args: Json, reply: Value) => {
		const spy = mock().mockResolvedValueOnce(Response.json(reply));
		await call(id, args);
		return JSON.parse(String(spy.mock.calls.at(-1)![1]?.body));
	};
	const job = cases.find(({ id }) => id === 'dataRepair.createJob')!;
	const evar1 = { action: 'set', setValue: 'x' };
	expect(
		await sent(
			job.id,
			{
				...job.args,
				body: { variables: { evar1: { ...evar1, allRows: true } } },
			},
			job.response,
		),
	).toEqual({ variables: { evar1 } });
	const load = cases.find(({ id }) => id === 'classifications.importRows')!;
	const data = [{ key: 'k', data: { Brand: '' } }];
	const { clearColumn, ...body } = await sent(
		load.id,
		{
			...load.args,
			body: { ...(load.args.body as Json), clearColumn: true, data },
		},
		load.response,
	);
	expect(clearColumn).toBeUndefined();
	expect(body.data).toEqual(data);
});
it('takes an empty answer to a data repair only when it was a check', async () => {
	const job = cases.find(({ id }) => id === 'dataRepair.createJob')!;
	mock().mockImplementation(async () => new Response(null, { status: 204 }));
	expect(await call(job.id, { ...job.args, validateOnly: true })).toBeNull();
	await expect(call(job.id, job.args)).rejects.toThrow(
		'Check the outcome before retrying',
	);
	const estimate = cases.find(({ id }) => id === 'dataRepair.estimate')!;
	mock().mockResolvedValueOnce(Response.json({ serverCallEstimate: 5 }));
	await expect(call(estimate.id, estimate.args)).rejects.toThrow(
		'response at validationToken',
	);
});
it('leaves the login of an old delivery out of a request', async () => {
	const c = cases.find(({ id }) => id === 'dataWarehouse.getRequest')!;
	const place = {
		host: 'ftp.example.org',
		username: 'private',
		password: 'private',
	};
	mock().mockResolvedValueOnce(
		Response.json({ delivery: { legacyFTP: place } }),
	);
	expect(await call(c.id, c.args)).toEqual({
		delivery: { legacyFTP: { host: place.host } },
	});
});
