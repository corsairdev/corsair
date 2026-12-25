import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import type { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { reason, send } from './client';
import { endpointMeta, endpointSchemas } from './endpoints';
import type { RouteId } from './endpoints/routes';
import { errorHandlers } from './error-handlers';
import { lulu } from './index';

// Requests and replies are the examples of Lulu's OpenAPI file and developer
// home page. List pages and shipping options have none, so those follow its schemas.
// Bodies and replies differ per operation, so they stay unknown and are compared whole.
type Case = {
	id: RouteId;
	args: object;
	method: string;
	path: string;
	query: string[][];
	body: unknown;
	status: number;
	response: unknown;
	risk: string;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const production = 'https://api.lulu.com';
const sandbox = 'https://api.sandbox.lulu.com';
const tokenPath = '/auth/realms/glasstree/protocol/openid-connect/token';

const mock = jest.spyOn(globalThis, 'fetch');
afterAll(() => mock.mockRestore());
beforeEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));

const grant = (value: string, expires_in = 3600) =>
	Response.json({ access_token: value, expires_in, token_type: 'bearer' });
const unknownClient = () =>
	Response.json({ error: 'invalid_client' }, { status: 401 });
// Tokens are kept per credential, so each test gets its own.
const fresh = (environment?: 'production' | 'sandbox') =>
	JSON.stringify({
		clientId: 'client',
		key: randomBytes(12).toString('hex'),
		environment,
	});
const urls = () => mock.mock.calls.map(([url]) => String(url));
const auth = (index: number) =>
	new Headers(mock.mock.calls.at(index)?.[1]?.headers).get('authorization');

const api = createCorsair({
	plugins: [
		lulu({
			key: randomBytes(12).toString('hex'),
			clientId: 'client',
			permissions: { mode: 'open' },
		}),
	],
}).lulu.api;
// The operation is picked by name at run time, so its reply type isn't known here.
function call(id: RouteId, args: object): Promise<unknown> {
	const [group, action] = id.split('.');
	return Reflect.get(Reflect.get(api, group!), action!)(args);
}

it('has a case for every operation', () =>
	expect([...new Set(cases.map((c) => c.id))].sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	));

it.each(cases)('$id sends $method $path', async (c) => {
	mock.mockImplementation(async (url) =>
		String(url).endsWith(tokenPath)
			? grant('token')
			: new Response(c.status === 204 ? null : JSON.stringify(c.response), {
					status: c.status,
				}),
	);
	expect(await call(c.id, c.args)).toEqual(c.response);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
	const [target, init] = mock.mock.calls.at(-1)!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(production + c.path);
	expect([...url.searchParams]).toEqual(c.query);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('authorization')).toBe('Bearer token');
	expect(headers.get('accept')).toBe('application/json');
	expect(headers.get('content-type')).toBe(c.body ? 'application/json' : null);
	expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(c.body);
});

describe('sign-in', () => {
	it('shares one token, then renews it once when Lulu refuses it', async () => {
		const key = fresh();
		mock
			.mockResolvedValueOnce(grant('first'))
			.mockResolvedValueOnce(Response.json({ results: [] }))
			.mockResolvedValueOnce(Response.json({ results: [] }));
		await Promise.all([
			send(key, 'webhooks.list', {}),
			send(key, 'webhooks.list', {}),
		]);
		expect(mock).toHaveBeenCalledTimes(3);
		expect(urls()[0]).toBe(production + tokenPath);
		expect(auth(0)).toBe(
			'Basic ' +
				Buffer.from('client:' + JSON.parse(key).key).toString('base64'),
		);
		expect(mock.mock.calls[0]?.[1]?.body).toBe('grant_type=client_credentials');
		mock
			.mockResolvedValueOnce(new Response(null, { status: 401 }))
			.mockResolvedValueOnce(grant('second'))
			.mockResolvedValueOnce(new Response(null, { status: 401 }));
		await expect(send(key, 'webhooks.list', {})).rejects.toMatchObject({
			status: 401,
		});
		expect(mock).toHaveBeenCalledTimes(6);
		expect(auth(-1)).toBe('Bearer second');
	});

	it('finds a sandbox account without being told', async () => {
		const key = fresh();
		mock
			.mockResolvedValueOnce(unknownClient())
			.mockResolvedValueOnce(grant('sandbox'))
			.mockImplementation(async () => Response.json({ results: [] }));
		await send(key, 'webhooks.list', {});
		await send(key, 'webhooks.list', {});
		expect(urls()).toEqual([
			production + tokenPath,
			sandbox + tokenPath,
			sandbox + '/webhooks/',
			sandbox + '/webhooks/',
		]);
	});

	it('asks only the chosen environment', async () => {
		mock.mockResolvedValueOnce(unknownClient());
		await expect(
			send(fresh('production'), 'webhooks.list', {}),
		).rejects.toThrow(/does not know this client key/);
		expect(urls()).toEqual([production + tokenPath]);
	});

	it('does not try the sandbox when production is down', async () => {
		mock.mockResolvedValueOnce(new Response(null, { status: 503 }));
		await expect(send(fresh(), 'webhooks.list', {})).rejects.toMatchObject({
			status: 503,
		});
		expect(mock).toHaveBeenCalledTimes(1);
	});

	it('uses the saved account and never the options of another tenant', async () => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'lulu');
			const account = createCorsair({
				plugins: [lulu({ key: 'option', clientId: 'option' })],
				database: db,
				kek: randomBytes(32).toString('base64'),
			}).lulu;
			await account.keys.issue_new_dek();
			await account.keys.set_client_id('saved');
			await account.keys.set_api_key('secret');
			await account.keys.set_environment('Sandbox');
			mock
				.mockResolvedValueOnce(grant('ok'))
				.mockResolvedValueOnce(
					Response.json({ count: 0, next: null, previous: null, results: [] }),
				);
			await expect(account.api.webhooks.list({})).resolves.toMatchObject({
				results: [],
			});
			expect(urls()[0]).toBe(sandbox + tokenPath);
			expect(auth(0)).toBe(
				'Basic ' + Buffer.from('saved:secret').toString('base64'),
			);
		} finally {
			cleanup();
		}
		const build = lulu({ key: 'option', clientId: 'option' }).keyBuilder!;
		// Only the fields keyBuilder reads are given.
		for (const flags of [
			{ tenantId: 'other', hasExplicitAccount: false },
			{ tenantId: 'default', hasExplicitAccount: true },
			{ tenantId: 'default' },
		])
			await expect(build(flags as never, 'endpoint')).rejects.toThrow();
	});
});

describe('input', () => {
	const order = cases.find((c) => c.id === 'printJobs.create')!.args as {
		line_items: object[];
	};
	const withItem = (item: object) => ({ ...order, line_items: [item] });
	it.each([
		['no files and no printable', { quantity: 1, title: 'A' }],
		[
			'half a book',
			{ quantity: 1, title: 'A', interior: 'https://example.com/a.pdf' },
		],
		[
			'files without a format',
			{
				quantity: 1,
				title: 'A',
				interior: 'https://e.com/a.pdf',
				cover: 'https://e.com/b',
			},
		],
		[
			'a printable and files',
			{
				quantity: 1,
				title: 'A',
				printable_id: '11606ab3-9355-46d3-ae90-338db6f5d271',
				interior: 'https://e.com/a.pdf',
				cover: 'https://e.com/b.pdf',
				pod_package_id: '0600X0900.BW.STD.PB.060UW444.MXX',
			},
		],
	])('refuses an order with %s', async (_, item) => {
		await expect(call('printJobs.create', withItem(item))).rejects.toThrow(
			/line_items\.0\. Give a printable_id/,
		);
		expect(mock).not.toHaveBeenCalled();
	});

	it('names the wrong field and refuses unsafe IDs', async () => {
		await expect(
			call('printJobs.create', { ...order, production_delay: 5 }),
		).rejects.toThrow(/input at production_delay$/);
		await expect(call('printJobs.get', { id: 1, extra: 1 })).rejects.toThrow(
			/input at extra$/,
		);
		for (const id of ['..', 'a/b', 'a?b', ''])
			await expect(call('printJobs.get', { id })).rejects.toThrow();
		expect(mock).not.toHaveBeenCalled();
	});
});

describe('replies', () => {
	// Lulu's refusals have several shapes, which these tests cover.
	const refuse = (body: unknown, status = 400) => {
		mock
			.mockResolvedValueOnce(grant('t'))
			.mockResolvedValueOnce(Response.json(body, { status }));
		return send(fresh(), 'printJobs.create', {});
	};
	// Bodies of the sandbox, 2026-12-24.
	it.each([
		[
			{ line_items: { 0: { pod_package_id: ['Pod Package does not exist'] } } },
			'. line_items.0.pod_package_id: Pod Package does not exist',
		],
		[
			{
				shipping_address: {
					detail: {
						errors: [
							{
								code: 'REQUIRED',
								path: 'phone_number',
								message: 'Field phone_number is required',
							},
						],
					},
				},
			},
			'. shipping_address.phone_number: REQUIRED',
		],
		[
			{
				status: [
					'Select a valid choice. NOPE is not one of the available choices.',
				],
			},
			'. status',
		],
		[['Invalid pod package id'], '. Invalid pod package id'],
		[{ detail: 'Invalid page.' }, '. Invalid page.'],
		[
			['Invalid transition from PRODUCTION_READY to CANCELED requested'],
			'. a job that is PRODUCTION_READY cannot become CANCELED',
		],
		[{ detail: 'Jane Doe has no permission' }, ''],
		['<html>', ''],
	])('explains the refusal %j', (body, text) =>
		expect(reason(body)).toBe(text),
	);
	it('names the refused field without repeating what was sent', async () => {
		await expect(
			refuse({ shipping_address: { phone_number: ['555-0100 is wrong.'] } }),
		).rejects.toThrow(
			/^Lulu printJobs\.create \(400\)\. shipping_address\.phone_number$/,
		);
	});
	it('warns before a second order when the outcome is unknown', async () => {
		await expect(refuse({}, 502)).rejects.toThrow(/Check the outcome/);
		mock
			.mockResolvedValueOnce(grant('t'))
			.mockRejectedValueOnce(new Error('reset'));
		await expect(send(fresh(), 'printJobs.create', {})).rejects.toThrow(
			/connection failed\. Check the outcome/,
		);
		await expect(refuse({ detail: 'secret' }, 403)).rejects.toThrow(
			/^Lulu printJobs\.create \(403\)$/,
		);
	});
	it('retries a throttled read but never an order', async () => {
		for (const [id, maxRetries] of [
			['webhooks.list', 3],
			['printJobs.create', 0],
		] as const) {
			mock.mockResolvedValueOnce(grant('t')).mockResolvedValueOnce(
				new Response(null, {
					status: 429,
					headers: { 'Retry-After': '20' },
				}),
			);
			const error: ApiError = await send(fresh(), id, {}).then(
				() => Promise.reject(new Error('Expected a refusal')),
				(reason) => reason,
			);
			expect(errorHandlers.RATE_LIMIT.match(error)).toBe(true);
			expect(await errorHandlers.RATE_LIMIT.handler(error)).toMatchObject({
				maxRetries,
			});
			expect(error.retryAfter).toBe(20_000);
		}
	});
	it('refuses a reply that is not a list', () => {
		for (const id of ['printJobs.list', 'webhooks.list'] as const)
			expect(endpointSchemas[id].output.safeParse({}).success).toBe(false);
	});
	it('hides the password of a webhook URL and refuses it back', async () => {
		const hook = {
			id: 'a',
			url: 'https://bot:pwd@example.com/hook',
			topics: [],
			is_active: true,
		};
		mock.mockResolvedValueOnce(grant('t'));
		for (const reply of [
			hook,
			{ results: [hook] },
			{ results: [{ webhook: hook }] },
		])
			mock.mockResolvedValueOnce(Response.json(reply));
		const key = fresh();
		for (const id of [
			'webhooks.get',
			'webhooks.list',
			'webhooks.listSubmissions',
		] as const) {
			const text = JSON.stringify(await send(key, id, { id: 'a' }));
			expect(text).toContain('https://bot:***@example.com/hook');
			expect(text).not.toContain('pwd');
		}
		await expect(
			send(key, 'webhooks.update', { id: 'a', url: 'https://bot:***@e.com' }),
		).rejects.toThrow(/real password/);
	});
});
