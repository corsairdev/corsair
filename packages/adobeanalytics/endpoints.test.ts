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
it('names an unknown field without sending it', async () => {
	const spy = mock();
	const c = byRisk('read');
	await expect(call(c.id, { ...c.args, unknownField: 1 })).rejects.toThrow(
		'Invalid Adobe Analytics',
	);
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
	['segments.update', { id: 'a', body: {} }, 'body'],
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
		'body',
	],
	[
		'segments.replaceDefinition',
		{ id: 'a', body: { definition: {} } },
		'body.definition',
	],
	['projects.update', { id: 'a', body: { owner: 1 } }, 'body'],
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
		'body.globalFilters.0.dateRange',
	],
	[
		'shares.create',
		{
			body: { componentId: 'a', componentType: 'segment', shareToType: 'user' },
		},
		'body.shareToId',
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
		'body.shareToId',
	],
	[
		'dataRepair.createJob',
		{
			reportSuiteId: 'a',
			validationToken: 'b',
			dateRangeStart: '2026-01-01',
			dateRangeEnd: '2026-01-02',
			body: { variables: {} },
		},
		'body.variables',
	],
	[
		'dataRepair.createJob',
		{
			reportSuiteId: 'a',
			dateRangeStart: '2026-01-01',
			dateRangeEnd: '2026-01-02',
			body: { variables: { a: { action: 'delete' } } },
		},
		'validationToken',
	],
	[
		'dataWarehouse.resendReport',
		{ UUID: 'a', body: { metadata: { status: 'Canceled' } } },
		'body.metadata.status',
	],
	['segments.list', { limit: 0 }, 'limit'],
	[
		'reports.run',
		{
			body: {
				rsid: 'a b',
				globalFilters: [{ type: 'segment', segmentId: 's1' }],
				metricContainer: { metrics: [{ id: 'metrics/visits' }] },
			},
		},
		'body.rsid',
	],
	['tags.removeFromComponents', { componentType: 'segment' }, 'componentIds'],
	[
		'virtualReportSuites.create',
		{ body: { name: 'a', parentRsid: 'b', owner: 1 } },
		'body',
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
