import { readFileSync } from 'node:fs';
import type { ApiError } from 'corsair/http';
import type { z } from 'zod';
import {
	endpointMeta,
	endpointSchemas,
	endpoints as endpointTree,
} from './endpoints';
import { fileMeta } from './endpoints/files';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import { errorHandlers } from './error-handlers';

// auth.ts has tests of its own.
jest.mock('./auth', () => ({
	accessToken: async () => 'mock-access',
	forget: async () => undefined,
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
	accept?: string;
	type?: string;
};
const load = (file: string) =>
	JSON.parse(readFileSync(__dirname + '/' + file, 'utf8'));
const cases: Case[] = load('wire.json');
const examples: { requests: [string, Json][]; replies: [string, Value][] } =
	load('examples.json');
const key = JSON.stringify({ key: 'secret', client_id: 'client' });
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
	expect(Object.keys(endpointMeta).length).toBe(
		cases.length + Object.keys(fileMeta).length,
	);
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
	expect(headers.get('Accept')).toBe(c.accept ?? 'application/json');
	expect(headers.get('Content-Type')).toBe(c.type ?? null);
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
		const error = await call(c.id, c.args, {
			key: JSON.stringify({ key: bad, client_id: 'client' }),
		}).catch((e) => e);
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
		'Invalid Paychex',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ errors: [{ code: 'API-429', description: 'private' }] },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('API-429');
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
	const check = cases.find((c) => c.id === 'companies.list')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockImplementation(async () =>
			Response.json(
				{
					content: [],
					errors: [
						{
							code: 'API-103',
							description: 'Bearer token is expired or invalid.',
							resolution:
								'Use the authorization service to generate a new token.',
						},
					],
				},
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
		expect(message).toContain('Paychex accepted ' + change.id);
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
			[{ errors: [{ code: 'API-40', description: 'private' }] }, 400],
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
	'checks.createForWorker',
	'checks.createForCompany',
	'payRates.update',
	'directDeposits.create',
	'workerPayComponents.create',
	'workers.setStatus',
	'federalTax.update',
	'stateTaxes.add',
	'checks.deleteAllFromApp',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'directDeposits.create',
		{
			workerId: 'a',
			body: {
				paymentType: 'REMAINDER',
				accountType: 'CHECKING',
				routingNumber: '122100024',
				accountNumber: '***7865',
			},
		},
		'body.accountNumber',
	],
	[
		'directDeposits.create',
		{
			workerId: 'a',
			body: {
				paymentType: 'REMAINDER',
				accountType: 'CHECKING',
				routingNumber: '***0024',
				accountNumber: '1',
			},
		},
		'body.routingNumber',
	],
	[
		'directDeposits.update',
		{ workerId: 'a', directDepositId: 'b', body: { accountNumber: '1' } },
		'body',
	],
	[
		'workers.create',
		{
			companyId: 'a',
			body: [
				{
					workerType: 'EMPLOYEE',
					name: { familyName: 'Lee' },
					legalId: { legalIdType: 'SSN', legalIdValue: '***6789' },
				},
			],
		},
		'body.0.legalId.legalIdValue',
	],
	[
		'directDeposits.updateMany',
		{ workerId: 'a', body: [{ directDepositId: 'b', accountNumber: '1' }] },
		'body.0',
	],
	[
		'workers.setStatus',
		{
			workerId: 'a',
			body: { currentStatus: { effectiveDate: '2026-01-01T00:00:00Z' } },
		},
		'body.currentStatus.statusType',
	],
	[
		'payRates.create',
		{ workerId: 'a', body: { rateType: 'HOURLY_RATE', amount: '$1,000' } },
		'body.amount',
	],
	[
		'directDeposits.create',
		{
			workerId: 'a',
			body: {
				paymentType: 'PERCENTAGE',
				accountType: 'CHECKING',
				routingNumber: '122100024',
				accountNumber: '1',
			},
		},
		'body.value',
	],
	['jobs.list', { companyId: 'a', asof: '2026-02-30T00:00:00Z' }, 'asof'],
	['workers.create', { companyId: 'a', body: [] }, 'body'],
	[
		'workers.create',
		{
			companyId: 'a',
			body: [
				{ workerType: 'EMPLOYEE', name: { familyName: 'Lee' } },
				{ workerType: 'EMPLOYEE', name: { familyName: 'Lee' } },
			],
		},
		'body.workerCorrelationId',
	],
	[
		'workers.update',
		{ workerId: 'a', body: { currentStatus: { statusType: 'TERMINATED' } } },
		'body',
	],
	['workers.update', { workerId: 'a', body: {} }, 'body'],
	[
		'checks.createForWorker',
		{ workerId: 'a', body: { earnings: [] } },
		'body.payPeriodId',
	],
	[
		'payRates.create',
		{ workerId: 'a', body: { rateType: 'HOURLY_RATE' } },
		'body.amount',
	],
	['payPeriods.list', { companyId: 'a', from: '2026-01-01T00:00:00Z' }, 'to'],
	['checks.deleteAllFromApp', {}, 'payperiodid'],
	['stateTaxes.update', { workerId: 'a', workerTaxId: 'b', body: {} }, 'body'],
	[
		'stateTaxes.update',
		{ workerId: 'a', workerTaxId: 'b/c', body: { isResidentState: true } },
		'workerTaxId',
	],
])('%s refuses %j', async (id, args, place) => {
	const spy = mock();
	await expect(call(id, args)).rejects.toThrow('input at ' + place + '.');
	expect(spy).not.toHaveBeenCalled();
});

it('takes any readable answer where the reply says nothing', async () => {
	const change = cases.find((c) => byId[c.id]!.empty)!;
	for (const body of ['', ' ', '{}', 'true', '{"id":1}']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect(await call(change.id, change.args)).toBeNull();
	}
	for (const body of ['false', '0', '"Failed"']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect((await refusal(change)).message).toContain(
			'in a way it does not document. Check the outcome before retrying',
		);
	}
	for (const body of ['<html>', '{"id":']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect((await refusal(change)).message).toContain(
			'accepted ' + change.id + ", but its reply couldn't be read",
		);
	}
	mock().mockResolvedValueOnce(
		Response.json({ error: { message: 'private' } }),
	);
	const { message } = await refusal(change);
	expect(message).toContain(change.id + ' failed with 400');
	expect(message).not.toContain('private');
});

it.each([
	[
		{
			content: [],
			errors: [{ code: 'API-7', description: 'private' }],
			links: [],
		},
		'Nothing was found. Either there is none yet, or an ID is wrong',
	],
])('explains %j', async (body, text) => {
	mock().mockResolvedValueOnce(Response.json(body, { status: 403 }));
	const { message } = await refusal(byRisk('destructive'));
	expect(message).toContain(text);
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

it('returns the end of tax IDs and bank details only', async () => {
	const bank = { accountNumber: '1234567865', routingNumber: 122100024 };
	const legalId = { legalIdType: 'SSN', legalIdValue: '432066789' };
	const text = { textValue: 'accountNumber 1234567865' };
	mock().mockResolvedValueOnce(
		Response.json({
			content: [{ ...bank, legalId, ...text, nested: [{ legalId }] }],
		}),
	);
	const reply = await call('workers.get', { workerId: 'W1' });
	expect(reply).toEqual({
		content: [
			{
				accountNumber: '***7865',
				routingNumber: '***0024',
				legalId: { legalIdType: 'SSN', legalIdValue: '***6789' },
				...text,
				nested: [{ legalId: { legalIdType: 'SSN', legalIdValue: '***6789' } }],
			},
		],
	});
});
it('returns what a batch did when a part of it failed', async () => {
	const c = cases.find(({ id }) => id === 'workers.create')!;
	const body = {
		content: [{ workerId: 'W1', workerCorrelationId: '1' }],
		errors: [{ code: 'API-40', description: 'Second worker refused' }],
	};
	mock().mockResolvedValueOnce(Response.json(body, { status: 207 }));
	expect(await call(c.id, c.args)).toEqual(body);
});
it('reads the refusal in an answer that holds nothing else', async () => {
	const c = byRisk('destructive');
	const errors = [
		{ code: 'API-100', description: 'private', resolution: 'null' },
	];
	mock().mockResolvedValueOnce(
		Response.json({ content: [], errors, links: [] }),
	);
	const { message } = await refusal(c);
	expect(message).toContain('(API-100)');
	expect(message).not.toContain('private');
});
