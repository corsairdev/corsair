// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints/index.js';
import { routes } from './endpoints/routes.js';
import { checkly } from './index.js';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	path: string;
	method: string;
	status: number;
	risk: string;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const plugin = checkly({
	key,
	accountId: 'account-1',
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).checkly.api;
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function call(id: Id, args: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());
function reply(data: unknown, status: number) {
	return new Response(status === 204 ? null : JSON.stringify(data), { status });
}
it('has an independent transport case for every operation', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	);
});
it.each(cases)(
	'$id validates the response, parameters, authorization and risk level',
	async (c) => {
		mock.mockResolvedValueOnce(reply(c.response, c.status));
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(
			'https://api.checklyhq.com' + c.path,
		);
		for (const [name, value] of Object.entries(c.args)) {
			if (
				name === 'body' ||
				value == null ||
				routes[c.id].path.includes('{' + name + '}')
			)
				continue;
			expect(url.searchParams.getAll(name)).toEqual(
				(Array.isArray(value) ? value : [value]).map((item) =>
					typeof item === 'object' ? JSON.stringify(item) : String(item),
				),
			);
		}
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			c.args.body,
		);
		const h = new Headers(init?.headers);
		expect(h.get('Authorization')).toBe('Bearer ' + key);
		expect(h.get('X-Checkly-Account')).toBe(
			c.id === 'accounts.list' ? null : 'account-1',
		);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(new Response('invalid JSON'));
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);

it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'accounts.current') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	expect(await resolve(scope)).toBe(
		JSON.stringify({ key, accountId: 'account-1' }),
	);
	await expect(
		resolve(scope, { get_api_key: async () => saved }),
	).rejects.toThrow();
	expect(
		await resolve(scope, {
			get_api_key: async () => saved,
			get_account_id: async () => 'stored-account',
		}),
	).toBe(JSON.stringify({ key: saved, accountId: 'stored-account' }));
	for (const s of [
		{},
		{ tenantId: 'default' },
		{ ...scope, tenantId: 'other' },
		{ ...scope, hasExplicitAccount: true },
	]) {
		await expect(resolve(s)).rejects.toThrow();
	}
	await expect(
		resolve(scope, { get_account_id: async () => 'stored-account' }),
	).rejects.toThrow();
	const onlyKey = checkly({ key });
	expect(
		await onlyKey.keyBuilder!(
			{ ...scope, meteredOperationId: 'accounts.list' } as never,
			'endpoint',
		),
	).toBe(JSON.stringify({ key }));
	await expect(
		onlyKey.keyBuilder!(
			{ ...scope, meteredOperationId: 'accounts.current' } as never,
			'endpoint',
		),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it('rejects an invalid route segment before transport', async () => {
	const c = cases.find(
		(item) => item.path.includes('612f5150') || item.path.includes('%40'),
	)!;
	const entry = Object.entries(c.args).find(
		([, v]) =>
			typeof v === 'string' && (v.includes('612f5150') || v.includes('@')),
	)!;
	for (const bad of ['..', '/path', '%2f', 'x?y', 'x#y'])
		await expect(call(c.id, { ...c.args, [entry[0]]: bad })).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it.each([301, 401, 403, 429, 500])(
	'preserves HTTP %i, hides echoed credentials and never repeats a mutation',
	async (status) => {
		const c = cases.find((x) => x.risk === 'destructive')!;
		mock.mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('rejects a malformed envelope and omits nested credentials from results', async () => {
	const c = cases.find((x) => x.id === 'accounts.current')!;
	mock.mockResolvedValueOnce(reply(false, 200));
	await expect(call(c.id, c.args)).rejects.toThrow();
	const wire = JSON.parse(JSON.stringify(c.response, (_k, x) => x));
	const add = (x: Record<string, unknown>) => {
		x.api_key = key;
		x.authorization = key;
		x.privateConfig = { signing_key: key };
	};
	if (Array.isArray(wire)) {
		if (wire[0]) add(wire[0]);
	} else add(wire);
	mock.mockResolvedValueOnce(reply(wire, 200));
	expect(JSON.stringify(await call(c.id, c.args))).not.toContain(key);
});

it('uses a saved key and its matching account on the wire and filters sensitive dashboard data', async () => {
	const client = checkly({ accountId: 'account-2' });
	const credential = await client.keyBuilder!(
		{
			tenantId: 'default',
			hasExplicitAccount: false,
			meteredOperationId: 'accounts.current',
			keys: {
				get_api_key: async () => key,
				get_account_id: async () => 'account-2',
			},
		} as never,
		'endpoint',
	);
	mock.mockResolvedValueOnce(
		Response.json({
			id: 'account-2',
			settings: { apiKey: key },
			keys: [{ rawKey: key }],
		}),
	);
	const { send } = await import('./client.js');
	expect(await send(String(credential), 'accounts.current', {})).toEqual({
		id: 'account-2',
	});
	const headers = new Headers(mock.mock.calls[0]?.[1]?.headers);
	expect(headers.get('authorization')).toBe('Bearer ' + key);
	expect(headers.get('X-Checkly-Account')).toBe('account-2');
});

it('retains check-specific metadata on detail and list requests without releasing executable configuration', async () => {
	const id = '612f5150-0652-4036-af81-ce72e5a17c10';
	const playwright = {
		id,
		name: 'Checkout',
		checkType: 'PLAYWRIGHT',
		frequency: 5,
		playwrightVersion: '1.54.0',
		browsers: ['chromium'],
		resolvedEngine: 'PLAYWRIGHT',
		resolvedEngineVersion: '1.54.0',
	};
	const wire = {
		...playwright,
		codeBundlePath: key,
		installCommand: key,
		dependencies: [{ path: 'setup', content: key }],
		privateConfig: key,
	};
	const icmp = {
		name: 'Ping',
		checkType: 'ICMP',
		maxPacketLossThreshold: 12,
		frequency: 2,
	};
	const apiCheck = {
		name: 'Catalog',
		checkType: 'API',
		maxResponseTime: 1500,
		setupSnippetId: 4,
	};
	mock
		.mockResolvedValueOnce(Response.json(wire))
		.mockResolvedValueOnce(
			Response.json([
				{ name: 'Pulse', checkType: 'HEARTBEAT' },
				wire,
				icmp,
				apiCheck,
			]),
		);
	await expect(api.checks.get({ id })).resolves.toEqual(playwright);
	await expect(api.checks.list({})).resolves.toEqual([
		{ name: 'Pulse', checkType: 'HEARTBEAT' },
		playwright,
		icmp,
		apiCheck,
	]);
});
it('keeps period and capacity pricing and calculations in usage summaries and series', async () => {
	const period = {
		method: 'per_period',
		period: 'day',
		price: { annualCredits: 365 },
		committed: { quantity: 2 },
	};
	const blocks = {
		method: 'capacity_blocks_per_period',
		period: 'day',
		unit: 'users',
		included: { quantity: 10 },
		block: { quantity: 5, annualCredits: 730 },
	};
	const proration = { daysPerYear: 365 };
	const contributions = [
		{
			pricingRule: period,
			calculations: [
				{
					billableResourceDays: 2,
					appliedDailyCredits: 1,
					proration,
					creditsUsed: 2,
					unitsUsed: 2,
				},
			],
		},
		{
			pricingRule: blocks,
			calculations: [
				{
					scope: 'statusPage',
					measuredQuantity: 15,
					includedQuantity: 10,
					billableBlockDays: 1,
					appliedDailyCreditsPerBlock: 2,
					proration,
					creditsUsed: 2,
					unitsUsed: 2,
				},
			],
		},
	];
	const summary = { breakdown: contributions };
	const series = { data: [{ contributions }] };
	mock
		.mockResolvedValueOnce(Response.json(summary))
		.mockResolvedValueOnce(Response.json(series));
	await expect(api.usage.summary({})).resolves.toEqual(summary);
	await expect(api.usage.series({})).resolves.toEqual(series);
});
it('rejects malformed variant fields instead of falling through to another check or calculation', async () => {
	mock
		.mockResolvedValueOnce(
			Response.json([
				{ name: 'Browser', checkType: 'PLAYWRIGHT', browsers: 42 },
			]),
		)
		.mockResolvedValueOnce(
			Response.json({
				breakdown: [{ calculations: [{ billableResourceDays: {} }] }],
			}),
		);
	await expect(api.checks.list({})).rejects.toThrow('Invalid');
	await expect(api.usage.summary({})).rejects.toThrow('Invalid');
});

it('serializes metrics and fields once while preserving repeated state filters', async () => {
	const id = '612f5150-0652-4036-af81-ce72e5a17c10';
	const projected = { length: 1, entries: [{ responseTime: 120 }] };
	mock
		.mockResolvedValueOnce(Response.json({ name: 'News' }))
		.mockResolvedValueOnce(Response.json(projected))
		.mockResolvedValueOnce(Response.json(projected))
		.mockResolvedValueOnce(Response.json({ groups: [], length: 0 }));
	await api.analytics.apiChecks({
		id,
		metrics: ['responseTime', 'availability'],
	});
	await api.checkResults.list({ checkId: id, fields: ['id', 'responseTime'] });
	await expect(
		api.checkResults.list({ checkId: id, fields: ['responseTime'] }),
	).resolves.toEqual(projected);
	await api.alertGroups.list({ state: ['FIRING', 'RESOLVED'] });
	const queries = mock.mock.calls.map(
		([target]) => new URL(String(target)).searchParams,
	);
	expect(queries[0]?.getAll('metrics')).toEqual(['responseTime,availability']);
	expect(queries[1]?.getAll('fields')).toEqual(['id,responseTime']);
	expect(queries[2]?.getAll('fields')).toEqual(['responseTime']);
	expect(queries[3]?.getAll('state')).toEqual(['FIRING', 'RESOLVED']);
});
it('returns safe projected check metadata without raw requests, logs or asset links', async () => {
	const checkId = 'sample';
	const timingPhases = { total: 123 };
	const details = {
		apiCheckResult: { response: { status: 201, timingPhases } },
		browserCheckResult: { runtimeVersion: '1.0', type: 'PLAYWRIGHT' },
		multiStepCheckResult: { startTime: 1, endTime: 3 },
		playwrightCheckResult: {
			playwrightTraceFiles: [{ filename: 'trace.zip' }],
		},
		urlCheckResult: { statusCode: 200, timingPhases },
	};
	const entry = {
		apiCheckResult: {
			request: { headers: { authorization: key } },
			response: {
				...details.apiCheckResult.response,
				body: key,
				headers: { cookie: key },
			},
		},
		browserCheckResult: { ...details.browserCheckResult, jobLog: [key] },
		multiStepCheckResult: { ...details.multiStepCheckResult, errors: [key] },
		playwrightCheckResult: {
			playwrightTraceFiles: [{ filename: 'trace.zip', url: key }],
		},
		urlCheckResult: { ...details.urlCheckResult, requestError: key },
	};
	mock.mockResolvedValueOnce(Response.json({ length: 1, entries: [entry] }));
	await expect(
		api.checkResults.list({
			checkId,
			fields: [
				'apiCheckResult',
				'browserCheckResult',
				'multiStepCheckResult',
				'playwrightCheckResult',
				'urlCheckResult',
			],
		}),
	).resolves.toEqual({ length: 1, entries: [details] });
});
it('keeps nested timeline details, nullable objects and diagnostic values', async () => {
	const id = 'sample';
	const timeline = {
		length: 2,
		entries: [
			{
				id,
				details: {
					title: 'Ready',
					count: 1,
					changes: [true, null, { state: 'OPEN' }],
				},
			},
			{ id: 'other', details: null },
		],
	};
	const diagnostics = {
		resultType: 'FINAL',
		traceId: null,
		tracerouteCheckResult: {
			timingPhases: { total: 12 },
			finalHopLatency: { median: 3 },
		},
		grpcCheckResult: { timingPhases: { total: 14 } },
		agenticCheckResult: {
			steps: [{ name: 'step', input: { retries: 1 } }],
			errors: [{ code: 400 }],
			artifactManifest: { size: 300 },
		},
	};
	const rca = {
		id,
		rootCauseAnalyses: [
			{ id, analysis: { category: 'timeout' }, userContext: ['retry', false] },
		],
	};
	const session = {
		id,
		agenticCheckResult: {
			errors: ['timeout', null, { code: 500 }],
			artifactManifest: { size: 3 },
			steps: [{ index: 2 }],
		},
	};
	for (const data of [timeline, timeline, diagnostics, rca, session])
		mock.mockResolvedValueOnce(Response.json(data));
	await expect(api.alertGroups.timeline({ groupId: id })).resolves.toEqual(
		timeline,
	);
	await expect(api.incidents.timeline({ incidentId: id })).resolves.toEqual(
		timeline,
	);
	await expect(
		api.checkResults.get({ checkId: id, checkResultId: id }),
	).resolves.toEqual(diagnostics);
	await expect(api.sessionErrors.get({ id })).resolves.toEqual(rca);
	await expect(
		api.testSessions.result({ testSessionId: id, testSessionResultId: id }),
	).resolves.toEqual(session);
});
it('keeps public slugs only on the status page itself', async () => {
	const page = { id: 'sample', name: 'News', url: 'news-status' };
	const unsafe = { ...page, url: 'https://example.org/?token=' + key };
	mock
		.mockResolvedValueOnce(Response.json(page))
		.mockResolvedValueOnce(
			Response.json({ length: 2, entries: [page, unsafe] }),
		)
		.mockResolvedValueOnce(
			Response.json({
				entries: [{ id: 'a', details: { url: 'news-status' } }],
			}),
		);
	await expect(
		api.statusPages.get({ statusPageId: 'sample' }),
	).resolves.toEqual(page);
	await expect(api.statusPages.list({})).resolves.toEqual({
		length: 2,
		entries: [page, { id: 'sample', name: 'News' }],
	});
	await expect(
		api.incidents.timeline({ incidentId: 'sample' }),
	).resolves.toEqual({ entries: [{ id: 'a', details: {} }] });
});
