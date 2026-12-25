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
	forget: () => undefined,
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
it('refuses an unknown field without repeating its name', async () => {
	const spy = mock();
	const c = byRisk('read');
	const { message } = await refusal({ ...c, args: { ...c.args, Jane_Doe: 1 } });
	expect(message).toContain('Invalid Paychex ' + c.id);
	expect(message).toContain('a field that this operation does not take');
	expect(message).not.toContain('Jane');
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
it('repeats nothing of an error but a code of the reference', async () => {
	for (const code of ['432066789', 'sam@example.org', 'API-40x', 'W1'])
		for (const body of [
			{ errors: [{ code, description: 'private' }] },
			{ error: code },
		]) {
			mock().mockResolvedValueOnce(Response.json(body, { status: 400 }));
			const { message } = await refusal(byRisk('destructive'));
			expect(message).toMatch(/Check the request fields\.$/);
		}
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
it('takes only the documented answer to a change for done', async () => {
	const changes = cases.filter((c) => byId[c.id]!.riskLevel !== 'read');
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes) {
		const { empty, mayBeEmpty } = byId[c.id]!;
		const words = [
			'{"status":"rejected"}',
			'{"message":"Not saved"}',
			'{"success":"false"}',
			'{"status":"error","message":"private"}',
		];
		if (empty) words.push('false', '0', '"Failed"', '["x"]');
		else if (!mayBeEmpty) words.push('{}');
		for (const body of words) {
			mock().mockResolvedValueOnce(new Response(body));
			const { message } = await refusal(c);
			expect(message).toContain(c.id);
			expect(message).toContain('Check the outcome before retrying');
			expect(message).not.toContain('private');
		}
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
	'checks.createForWorker',
	'checks.createForCompany',
	'payRates.update',
	'directDeposits.create',
	'workerPayComponents.create',
	'workers.setStatus',
	'federalTax.update',
	'stateTaxes.update',
	'workers.create',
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
		'body. It has a field that this operation does not take',
	],
	[
		'workers.create',
		{
			companyId: 'a',
			body: [
				{
					workerType: 'EMPLOYEE',
					name: { givenName: 'Ann', familyName: 'Lee' },
					legalId: { legalIdType: 'SSN', legalIdValue: '***6789' },
				},
			],
		},
		'body.0.legalId.legalIdValue',
	],
	[
		'directDeposits.updateMany',
		{ workerId: 'a', body: [{ directDepositId: 'b', accountNumber: '1' }] },
		'body.0. It has a field that this operation does not take',
	],
	[
		'workers.setStatus',
		{
			workerId: 'a',
			body: { currentStatus: { effectiveDate: '2026-01-01T00:00:00Z' } },
		},
		'body.currentStatus.statusType. Needed',
	],
	[
		'workers.setStatus',
		{ workerId: 'a', body: { currentStatus: { statusType: 'TERMINATED' } } },
		'body.currentStatus.effectiveDate. Needed',
	],
	['workers.create', { companyId: 'a', body: [] }, 'body'],
	[
		'workers.create',
		{
			companyId: 'a',
			body: [
				{
					workerType: 'EMPLOYEE',
					name: { givenName: 'Ann', familyName: 'Lee' },
				},
				{
					workerType: 'EMPLOYEE',
					name: { givenName: 'Ann', familyName: 'Lee' },
				},
			],
		},
		'body.0.workerCorrelationId. Needed when there are several',
	],
	[
		'workers.create',
		{
			companyId: 'a',
			body: [{ workerType: 'EMPLOYEE', name: { familyName: 'Lee' } }],
		},
		'body.0.name.givenName. Needed',
	],
	[
		'workers.create',
		{
			companyId: 'a',
			body: [
				{
					workerType: 'CONTRACTOR',
					name: { givenName: 'Ann', familyName: 'Lee' },
				},
			],
		},
		'body.0.workerType',
	],
	[
		'workers.create',
		{
			companyId: 'a',
			body: [
				{
					workerType: 'EMPLOYEE',
					name: { givenName: 'Ann', familyName: 'Lee' },
					currentStatus: { statusType: 'ACTIVE' },
				},
			],
		},
		'body.0. It has a field that this operation does not take',
	],
	[
		'workers.update',
		{ workerId: 'a', body: { currentStatus: { statusType: 'TERMINATED' } } },
		'body. It has a field that this operation does not take',
	],
	[
		'workers.update',
		{ workerId: 'a', body: {} },
		'body. Give at least one field',
	],
	[
		'checks.createForWorker',
		{
			workerId: 'a',
			body: { earnings: [{ componentId: '1', payAmount: '10.00' }] },
		},
		'body.payPeriodId',
	],
	[
		'checks.createForWorker',
		{ workerId: 'a', body: { payPeriodId: '1', earnings: [] } },
		'body.earnings',
	],
	[
		'checks.createForWorker',
		{
			workerId: 'a',
			body: { payPeriodId: '1', earnings: [{ payAmount: '5' }] },
		},
		'body.earnings.0.componentId',
	],
	[
		'checks.createForWorker',
		{
			workerId: 'a',
			body: { payPeriodId: '1', earnings: [{ componentId: '1' }] },
		},
		'body.earnings.0. Say how it is paid with payHours, payUnits, payAmount or payRateId',
	],
	[
		'checks.createForWorker',
		{
			workerId: 'a',
			body: {
				payPeriodId: '1',
				earnings: [{ componentId: '1', payRate: '20' }],
			},
		},
		'body.earnings.0. payRate needs payHours or payUnits',
	],
	[
		'checks.createForWorker',
		{
			workerId: 'a',
			body: {
				payPeriodId: '1',
				earnings: [{ componentId: '1', payAmount: '80', payHours: '2' }],
			},
		},
		'body.earnings.0. payHours or payUnits beside payAmount need memoed true',
	],
	[
		'checks.createForWorker',
		{
			workerId: 'a',
			body: {
				payPeriodId: '1',
				earnings: [
					{ componentId: '1', payAmount: '80', payHours: '2', payRate: '40' },
				],
			},
		},
		'body.earnings.0. payAmount takes no payRate and no payRateId',
	],
	[
		'checks.createForWorker',
		{
			workerId: 'a',
			body: {
				payPeriodId: '1',
				earnings: [{ componentId: '1', payHours: '2', payUnits: '3' }],
			},
		},
		'body.earnings.0. Give payHours or payUnits, not both',
	],
	[
		'checks.createForWorker',
		{
			workerId: 'a',
			body: {
				payPeriodId: '1',
				earnings: [
					{ componentId: '1', payHours: '2', payRate: '3', payRateId: '4' },
				],
			},
		},
		'body.earnings.0. Give payRate or payRateId, not both',
	],
	[
		'checks.createForWorker',
		{
			workerId: 'a',
			body: {
				payPeriodId: '1',
				earnings: [{ componentId: '1', payHours: '2', memoed: true }],
			},
		},
		'body.earnings.0. memoed goes with payAmount, or with payHours and the payRateId of a salary',
	],
	[
		'checks.createForWorker',
		{
			workerId: 'a',
			body: {
				payPeriodId: '1',
				earnings: [{ componentId: '1', payAmount: '-500' }],
			},
		},
		'body.earnings.0.payAmount',
	],
	[
		'checks.createForWorker',
		{
			workerId: 'a',
			body: {
				payPeriodId: '1',
				earnings: [{ componentId: '1', payAmount: '50000' }],
			},
		},
		'body.earnings.0.payAmount',
	],
	[
		'checks.createForWorker',
		{
			workerId: 'a',
			body: {
				payPeriodId: '1',
				earnings: [{ componentId: '1', payHours: '-1' }],
			},
		},
		'body.earnings.0.payHours',
	],
	[
		'checks.createForWorker',
		{
			workerId: 'a',
			body: {
				payPeriodId: '1',
				earnings: [{ componentId: '1', payAmount: '10.00' }],
				deductions: [{ componentId: '1' }],
			},
		},
		'body.deductions.0. Say how it is paid with payHours, payUnits, payAmount or payRateId',
	],
	[
		'checks.createForCompany',
		{
			companyId: 'a',
			body: [
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '0',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '2',
					checkCorrelationId: '1',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
			],
		},
		'body.1.payPeriodId. All checks of one call need the same pay period',
	],
	[
		'checks.createForCompany',
		{
			companyId: 'a',
			body: [
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: 'x',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: 'x',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
			],
		},
		'body.1.checkCorrelationId. Used twice',
	],
	[
		'checks.createForCompany',
		{
			companyId: 'a',
			body: [
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '0',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '1',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '2',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '3',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '4',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '5',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '6',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '7',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '8',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '9',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '10',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '11',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '12',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '13',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '14',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '15',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '16',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '17',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '18',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '19',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '20',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '21',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '22',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '23',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '24',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '25',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '26',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '27',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '28',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '29',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '30',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '31',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '32',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '33',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '34',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '35',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '36',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '37',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '38',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '39',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '40',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '41',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '42',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '43',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '44',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '45',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '46',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '47',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '48',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '49',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '50',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '51',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '52',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '53',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '54',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '55',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '56',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '57',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '58',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '59',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '60',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '61',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '62',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '63',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '64',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '65',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '66',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '67',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '68',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '69',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '70',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '71',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '72',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '73',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '74',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '75',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '76',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '77',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '78',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '79',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '80',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '81',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '82',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '83',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '84',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '85',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '86',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '87',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '88',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '89',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '90',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '91',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '92',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '93',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '94',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '95',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '96',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '97',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '98',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '99',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '100',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
			],
		},
		'body',
	],
	[
		'checks.createForCompany',
		{
			companyId: 'a',
			body: [
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '0',
					earnings: [{ componentId: '1', payAmount: '10.00' }],
				},
				{
					workerId: 'w',
					payPeriodId: '1',
					checkCorrelationId: '1',
					earnings: [{ componentId: '1', payRate: '9' }],
				},
			],
		},
		'body.1.earnings.0. payRate needs payHours or payUnits',
	],
	[
		'checks.addComponent',
		{ checkId: 'a', body: { componentId: '1' } },
		'body. Say how it is paid with payHours, payUnits, payAmount or payRateId',
	],
	[
		'checks.updateComponent',
		{ checkId: 'a', checkComponentId: 'b', body: { payRate: '9' } },
		'body. payRate needs payHours or payUnits',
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
		'body.value. Needed with the type',
	],
	[
		'directDeposits.create',
		{
			workerId: 'a',
			body: {
				paymentType: 'REMAINDER',
				accountType: 'CHECKING',
				routingNumber: '122100024',
				accountNumber: '1',
				value: 5,
			},
		},
		'body.value. REMAINDER takes no value',
	],
	[
		'directDeposits.update',
		{
			workerId: 'a',
			directDepositId: 'b',
			body: { paymentType: 'PERCENTAGE', value: 500 },
		},
		'body.value. A percentage is 0 to 100',
	],
	[
		'directDeposits.update',
		{
			workerId: 'a',
			directDepositId: 'b',
			body: { paymentType: 'FLAT_DOLLAR_AMOUNT', value: -5 },
		},
		'body.value. Use a plain number, such as 75 or 100.50',
	],
	[
		'directDeposits.update',
		{
			workerId: 'a',
			directDepositId: 'b',
			body: { paymentType: 'FLAT_DOLLAR_AMOUNT', value: 0 },
		},
		'body.value. Has to be above 0',
	],
	[
		'directDeposits.update',
		{
			workerId: 'a',
			directDepositId: 'b',
			body: { paymentType: 'FLAT_DOLLAR_AMOUNT', value: 'one hundred' },
		},
		'body.value. Use a plain number, such as 75 or 100.50',
	],
	[
		'directDeposits.update',
		{
			workerId: 'a',
			directDepositId: 'b',
			body: { paymentType: 'FLAT_DOLLAR_AMOUNT', value: '' },
		},
		'body.value. Use a plain number, such as 75 or 100.50',
	],
	[
		'directDeposits.update',
		{
			workerId: 'a',
			directDepositId: 'b',
			body: { paymentType: 'PERCENTAGE' },
		},
		'body.value. Needed with the type',
	],
	[
		'directDeposits.update',
		{ workerId: 'a', directDepositId: 'b', body: { value: 75 } },
		'body.paymentType. Needed with value: dollars or percent',
	],
	[
		'directDeposits.updateMany',
		{
			workerId: 'a',
			body: [
				{ directDepositId: 'b', paymentType: 'PERCENTAGE', value: 60 },
				{ directDepositId: 'c', paymentType: 'PERCENTAGE', value: 50 },
			],
		},
		'body. The percentages add up to more than 100',
	],
	[
		'directDeposits.updateMany',
		{
			workerId: 'a',
			body: [
				{ directDepositId: 'b', paymentType: 'REMAINDER' },
				{ directDepositId: 'b', nickname: 'x' },
			],
		},
		'body.1.directDepositId. Used twice',
	],
	[
		'directDeposits.updateMany',
		{ workerId: 'a', body: [{ directDepositId: 'b' }] },
		'body.0. Give at least one field to change',
	],
	[
		'workerPayComponents.update',
		{
			workerId: 'a',
			workerComponentId: 'b',
			body: { calculationType: 'PERCENTAGE', calculationBaseId: 'c' },
		},
		'body.value. Needed with the type',
	],
	[
		'workerPayComponents.update',
		{ workerId: 'a', workerComponentId: 'b', body: { value: 250 } },
		'body.calculationType. Needed with value: dollars or percent',
	],
	[
		'workerPayComponents.update',
		{
			workerId: 'a',
			workerComponentId: 'b',
			body: { calculationType: 'PERCENTAGE', value: 5 },
		},
		'body.calculationBaseId. Needed unless calculationType is FLAT_DOLLAR_AMOUNT',
	],
	[
		'workerPayComponents.updateMany',
		{ workerId: 'a', body: [{ workerComponentId: 'b' }] },
		'body.0. Give at least one field to change',
	],
	[
		'workerPayComponents.create',
		{
			workerId: 'a',
			body: { componentId: '1', value: 5, startDate: '2026-01-01T00:00:00Z' },
		},
		'body.calculationType',
	],
	[
		'payRates.create',
		{ workerId: 'a', body: { rateType: 'HOURLY_RATE' } },
		'body.amount',
	],
	[
		'payRates.create',
		{ workerId: 'a', body: { rateType: 'HOURLY_RATE', amount: '$1,000' } },
		'body.amount',
	],
	[
		'payRates.create',
		{ workerId: 'a', body: { rateType: 'HOURLY_RATE', amount: '-40' } },
		'body.amount',
	],
	[
		'payRates.create',
		{ workerId: 'a', body: { rateType: 'HOURLY_RATE', amount: '0.00' } },
		'body.amount',
	],
	[
		'payRates.create',
		{
			workerId: 'a',
			body: {
				rateType: 'HOURLY_RATE',
				amount: '40',
				effectiveDate: 'next monday',
			},
		},
		'body.effectiveDate',
	],
	[
		'payRates.update',
		{ workerId: 'a', rateId: 'b', body: { rateType: 'ANNUAL_SALARY' } },
		'body.amount. Give rateType and amount together',
	],
	[
		'federalTax.update',
		{ workerId: 'a', body: { extraWithholdingAmount: 'lots' } },
		'body.extraWithholdingAmount',
	],
	[
		'federalTax.update',
		{
			workerId: 'a',
			body: { extraWithholdingAmount: '5', overrideWithholdingAmount: '9' },
		},
		'body. An override amount goes with no other extra withholding',
	],
	[
		'federalTax.update',
		{ workerId: 'a', body: { extraWithholdingPercentage: '500' } },
		'body.extraWithholdingPercentage',
	],
	['jobs.list', { companyId: 'a', asof: '2026-02-30T00:00:00Z' }, 'asof'],
	[
		'payPeriods.list',
		{ companyId: 'a', from: '2026-01-01T00:00:00Z' },
		'to. Give from and to together',
	],
	[
		'workers.list',
		{ companyId: 'a', limit: 100 },
		'offset. Give offset and limit together',
	],
	[
		'workers.list',
		{ companyId: 'a', offset: 0, limit: 100, familyname: 'Lee' },
		'offset. Paychex does not take this together with givenname, familyname, legallastfour',
	],
	[
		'workers.list',
		{ companyId: 'a', employeeid: '7', locationid: '8' },
		'locationid. Paychex does not take this together with employeeid',
	],
	['companies.list', { offset: 0 }, 'limit. Give offset and limit together'],
	[
		'checks.listForCompany',
		{
			companyId: 'a',
			payperiodid: '1',
			processed: false,
			offset: 0,
			limit: 50,
		},
		'limit. Only processed checks come in pages',
	],
	['checks.listForWorker', { workerId: 'a', payperiodid: '1' }, 'processed'],
	['checks.deleteAllFromApp', {}, 'payperiodid'],
	[
		'stateTaxes.update',
		{ workerId: 'a', body: {} },
		'body. Give add, change or both',
	],
	[
		'stateTaxes.update',
		{ workerId: 'a', body: { change: [{ workerTaxId: 'b' }] } },
		'body.change.0. Give at least one field to change',
	],
	[
		'stateTaxes.update',
		{
			workerId: 'a',
			body: { change: [{ workerTaxId: 'b/c', isResidentState: true }] },
		},
		'body.change.0.workerTaxId',
	],
	[
		'stateTaxes.update',
		{
			workerId: 'a',
			body: {
				add: [
					{
						countrySubdivisionCode: 'OH',
						stateAllocationPercent: 30,
						isResidentState: false,
					},
				],
				change: [{ workerTaxId: 'b', stateAllocationPercent: 80 }],
			},
		},
		'body. The shares add up to more than 100',
	],
	[
		'stateTaxes.update',
		{
			workerId: 'a',
			body: {
				add: [
					{
						countrySubdivisionCode: 'OH',
						stateAllocationPercent: 30,
						isResidentState: true,
					},
				],
				change: [{ workerTaxId: 'b', isResidentState: true }],
			},
		},
		'body. A worker is a resident of one state',
	],
	[
		'stateTaxes.update',
		{
			workerId: 'a',
			body: {
				add: [
					{
						countrySubdivisionCode: 'MD',
						stateAllocationPercent: 30,
						isResidentState: true,
					},
				],
			},
		},
		'body.add.0.countyName. Needed for a resident of Maryland',
	],
	[
		'stateTaxes.update',
		{
			workerId: 'a',
			body: {
				add: [
					{
						countrySubdivisionCode: 'OH',
						stateAllocationPercent: 30,
						isResidentState: false,
						countyName: 'Kent',
					},
				],
			},
		},
		'body.add.0.countyName. Only for MD',
	],
	[
		'stateTaxes.update',
		{
			workerId: 'a',
			body: {
				add: [
					{
						countrySubdivisionCode: 'OH',
						stateAllocationPercent: 30,
						isResidentState: false,
						taxStatusType: 'EXEMPT',
					},
				],
			},
		},
		'body.add.0.exemptionReasonDescription. Needed with EXEMPT',
	],
	[
		'stateTaxes.update',
		{
			workerId: 'a',
			body: {
				add: [
					{
						countrySubdivisionCode: 'OH',
						stateAllocationPercent: 30,
						isResidentState: false,
						taxStatusType: 'EXEMPT',
						exemptionReasonDescription: 'x',
						additionalAmount: 5,
					},
				],
			},
		},
		'body.add.0.additionalAmount. Paychex does not take this with EXEMPT',
	],
	[
		'stateTaxes.update',
		{
			workerId: 'a',
			body: {
				add: [
					{
						countrySubdivisionCode: 'OH',
						stateAllocationPercent: 30,
						isResidentState: false,
						taxStatusType: 'EXEMPT_FROM_WITHHOLDING',
					},
				],
			},
		},
		'body.add.0.taxStatusType',
	],
	[
		'stateTaxes.update',
		{
			workerId: 'a',
			body: {
				add: [
					{
						countrySubdivisionCode: 'OH',
						stateAllocationPercent: 30,
						isResidentState: false,
					},
					{
						countrySubdivisionCode: 'OH',
						stateAllocationPercent: 30,
						isResidentState: false,
					},
				],
			},
		},
		'body.add.1.countrySubdivisionCode. Used twice',
	],
	[
		'stateTaxes.update',
		{
			workerId: 'a',
			body: {
				add: [
					{
						countrySubdivisionCode: 'OH',
						stateAllocationPercent: 30,
						isResidentState: false,
						additionalAmount: 5,
						flatDollarOverride: 9,
					},
				],
			},
		},
		'body.add.0.additionalAmount. An override amount goes with no other extra withholding',
	],
])('%s refuses %j', async (id, args, place) => {
	const spy = mock();
	await expect(call(id, args)).rejects.toThrow('input at ' + place + '.');
	expect(spy).not.toHaveBeenCalled();
});

it('takes a blank answer where the reply says nothing', async () => {
	const change = cases.find((c) => byId[c.id]!.empty)!;
	for (const body of ['', ' ', '{}', 'true', 'null']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect(await call(change.id, change.args)).toBeNull();
	}
	for (const body of [
		'false',
		'0',
		'"Failed"',
		'{"id":1}',
		'{"status":"rejected"}',
	]) {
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
	[
		{
			content: [],
			errors: [{ code: 'API-43', description: 'private' }],
			links: [],
		},
		'Nothing was found for these filters',
	],
	[
		{
			content: [],
			errors: [{ code: 'API-10', description: 'private' }],
			links: [],
		},
		'The company is locked because another user or process is updating it. Nothing was changed, so try again later',
	],
	[
		{
			content: [],
			errors: [{ code: 'API-19', description: 'private' }],
			links: [],
		},
		'The worker or the check is in a status that does not allow this',
	],
	[
		{
			content: [],
			errors: [{ code: 'API-28', description: 'private' }],
			links: [],
		},
		'The amount is not accepted. On a check it has to be 0.00 to 9999.99',
	],
	[
		{
			content: [],
			errors: [{ code: 'API-38', description: 'private' }],
			links: [],
		},
		'REMAINDER can be used once for each worker',
	],
	[
		{
			content: [],
			errors: [{ code: 'API-51', description: 'private' }],
			links: [],
		},
		'The pay period no longer lets its checks be changed',
	],
	[
		{
			content: [],
			errors: [{ code: 'API-53', description: 'private' }],
			links: [],
		},
		'All checks of one call need the same pay period',
	],
	[
		{
			content: [],
			errors: [{ code: 'API-56', description: 'private' }],
			links: [],
		},
		'A correlation ID was used twice',
	],
	[
		{
			content: [],
			errors: [{ code: 'API-60', description: 'private' }],
			links: [],
		},
		'An earning cannot use a component that reduces the pay',
	],
	[
		{
			content: [],
			errors: [{ code: 'API-67', description: 'private' }],
			links: [],
		},
		'A worker who supervises others cannot be terminated',
	],
	[
		{
			content: [],
			errors: [{ code: 'API-70', description: 'private' }],
			links: [],
		},
		'This worker has no default pay rate, so give payRate or payRateId',
	],
	[
		{
			content: [],
			errors: [{ code: 'API-73', description: 'private' }],
			links: [],
		},
		'It cannot be deleted today. Paychex asks to try again tomorrow',
	],
	[
		{
			content: [],
			errors: [{ code: 'TAX111', description: 'private' }],
			links: [],
		},
		'One state has to be the state of residence',
	],
	[
		{
			content: [],
			errors: [{ code: 'TAX112', description: 'private' }],
			links: [],
		},
		'Only one state can be the state of residence',
	],
	[
		{
			content: [],
			errors: [{ code: 'TAX114', description: 'private' }],
			links: [],
		},
		'The shares of all states have to add up to 100. Send every share that changes in one call',
	],
	[
		{
			content: [],
			errors: [{ code: 'TAX116', description: 'private' }],
			links: [],
		},
		'These kinds of extra withholding cannot be combined',
	],
	[
		{
			content: [],
			errors: [{ code: 'TAX122', description: 'private' }],
			links: [],
		},
		'The worker has this state already, so change it instead',
	],
	[
		{
			content: [],
			errors: [{ code: 'TAX147', description: 'private' }],
			links: [],
		},
		'Unprocessed checks of this worker block changes to the taxes',
	],
	[
		{
			content: [],
			errors: [{ code: 'TAX167', description: 'private' }],
			links: [],
		},
		'The company has no tax set up for this state',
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
it('hides the tax IDs of related companies and in the text of a partial refusal', async () => {
	const lineage = (id: Json) => ({
		lineage: { successors: [{ companyId: 'C2', ...id }] },
	});
	mock()
		.mockResolvedValueOnce(
			Response.json({
				content: [
					lineage({
						taxPayerIdentification: { id: '933340406', type: 'FEIN' },
					}),
					lineage({ legalId: { legalId: '933340406', legalType: 'FEIN' } }),
				],
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				content: [{ workerId: 'W1' }],
				errors: [
					{
						code: 'API-40',
						description: 'Refused 432-06-6789 and 12-3456789 of W2',
					},
				],
			}),
		);
	expect(
		await call('companies.get', { companyId: 'C1', includelineage: true }),
	).toEqual({
		content: [
			lineage({ taxPayerIdentification: { id: '***0406', type: 'FEIN' } }),
			lineage({ legalId: { legalId: '***0406', legalType: 'FEIN' } }),
		],
	});
	const c = cases.find(({ id }) => id === 'workers.create')!;
	expect(JSON.stringify(await call(c.id, c.args))).toContain(
		'Refused ***6789 and ***6789 of W2',
	);
});
it('names every change, and keeps the name when it is sent again', async () => {
	const c = cases.find(({ id }) => id === 'checks.createForWorker')!;
	const name = (init?: RequestInit) =>
		new Headers(init?.headers).get('X-payx-client-correlationId');
	const spy = mock()
		.mockResolvedValueOnce(Response.json({}, { status: 401 }))
		.mockRejectedValueOnce(new Error('private'))
		.mockImplementation(async () => Response.json(c.response));
	const error = await refusal(c);
	const [first, second] = spy.mock.calls.map(([, init]) => name(init));
	expect(first).toMatch(/^[\w-]{36}$/);
	expect(second).toBe(first);
	expect(error.message).toContain(
		'To send the same request again, use requestId ' + first,
	);
	await call(c.id, { ...c.args, requestId: first! });
	expect(name(spy.mock.calls[2]![1])).toBe(first);
	for (const other of cases.filter(({ id }) => byId[id]!.riskLevel !== 'read'))
		expect(byId[other.id]!.headers).toEqual({
			'X-payx-client-correlationId': 'requestId',
		});
});
it('names the request in every error after a change was accepted', async () => {
	const changes = cases.filter((c) => byId[c.id]!.method === 'POST');
	expect(changes.length).toBeGreaterThan(5);
	const spy = mock();
	for (const c of changes)
		for (const body of [
			'{"content":"text"}',
			'{"content":[1]}',
			'"text"',
			'{"status":"rejected"}',
			'{"id":',
		])
			for (const requestId of [undefined, 'my-own-request-1']) {
				spy.mockResolvedValueOnce(new Response(body));
				const given = requestId ? { ...c.args, requestId } : c.args;
				const { message } = await refusal({ ...c, args: given });
				const [, init] = spy.mock.calls.at(-1)!;
				const sent = new Headers(init?.headers).get(
					'X-payx-client-correlationId',
				);
				expect(sent).toMatch(requestId ? /^my-own-request-1$/ : /^[\w-]{36}$/);
				expect(message).toContain(
					'Check the outcome before retrying. To send the same request again, use requestId ' +
						sent,
				);
			}
});
it.each(['checks.listForCompany', 'checks.listForWorker', 'checks.get'])(
	'%s asks for the version that fits the pay period',
	async (id) => {
		const c = cases.find((one) => one.id === id)!;
		const spy = mock().mockImplementation(async () =>
			Response.json(c.response),
		);
		await call(id, { ...c.args, processed: true });
		await call(id, { ...c.args, processed: false });
		const [open, closed] = spy.mock.calls
			.map(([, init]) => new Headers(init?.headers).get('Accept'))
			.reverse();
		expect(closed).toMatch(/vnd\.paychex\.payroll\.processedchecks?\.v1/);
		expect(open).toMatch(/vnd\.paychex\.payroll\.checks?\.v1/);
	},
);
it('takes a list without a record for no change', async () => {
	for (const c of cases.filter(({ id }) =>
		byId[id]!.tells?.includes('content'),
	)) {
		mock().mockResolvedValueOnce(Response.json({ content: [], links: [] }));
		expect((await refusal(c)).message).toContain(
			'Check the outcome before retrying',
		);
	}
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

it('says which rows of a batch were refused', () => {
	for (const id of ['workers.create', 'checks.createForCompany'] as const) {
		const { shape } = endpointSchemas[id].output;
		expect(Object.keys(shape)).toEqual(
			expect.arrayContaining(['content', 'errors']),
		);
	}
	const lines = endpointSchemas['checks.addComponent'].output;
	expect(lines.safeParse({ content: { payAmount: '1' } }).success).toBe(false);
	const contact = endpointSchemas['contacts.update'].output;
	expect(contact.safeParse({ relationship: 'text' }).success).toBe(false);
});
