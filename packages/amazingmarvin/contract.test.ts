import { processWebhook } from 'corsair';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { amazingmarvin } from './index';

const kek = '0123456789abcdef0123456789abcdef';
const limited = 'mock-limited';
const full = 'mock-full';
const secret = 'mock-webhook-secret';
const task = { _id: 'fixture-task', db: 'Tasks', title: 'Planning' };

afterEach(() => jest.restoreAllMocks());

it('uses only the least-privilege token for each documented request', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json([]));
	const corsair = createCorsair({
		plugins: [amazingmarvin({ key: limited, fullAccessToken: full })],
	});
	await corsair.amazingmarvin.api.habits.list({});
	await corsair.amazingmarvin.api.habits.list({ raw: 1 });
	expect(String(mock.mock.calls[1]?.[0])).toBe(
		'https://serv.amazingmarvin.com/api/habits?raw=1',
	);
	const calls = mock.mock.calls.map(([, init]) => new Headers(init?.headers));
	expect(
		calls.map((headers) => [
			headers.get('X-API-Token'),
			headers.get('X-Full-Access-Token'),
		]),
	).toEqual([
		[limited, null],
		[null, full],
	]);
	expect(mock.mock.calls[1]?.[1]?.redirect).toBe('manual');
});

it('refuses a full-access route when only a limited token is configured', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected outbound request'));
	const corsair = createCorsair({
		plugins: [amazingmarvin({ key: limited, fullAccessToken: ' ' })],
	});
	await expect(
		corsair.amazingmarvin.api.habits.list({ raw: 1 }),
	).rejects.toBeInstanceOf(AuthMissingError);
	expect(mock).not.toHaveBeenCalled();
});

it('resolves each credential independently and prefers the stored token', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'amazingmarvin', 'default');
		const corsair = createCorsair({
			plugins: [amazingmarvin({ key: limited, fullAccessToken: full })],
			database: db.db,
			kek,
		});
		await corsair.amazingmarvin.keys.issue_new_dek();
		await corsair.amazingmarvin.keys.set_api_key('mock-stored-limited');
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json([]));
		await corsair.amazingmarvin.api.habits.list({});
		await corsair.amazingmarvin.api.habits.list({ raw: 1 });
		await corsair.amazingmarvin.keys.set_full_access_token('mock-stored-full');
		await corsair.amazingmarvin.api.habits.list({ raw: 1 });
		const calls = mock.mock.calls.map(([, init]) => new Headers(init?.headers));
		expect(
			calls.map((headers) => [
				headers.get('X-API-Token'),
				headers.get('X-Full-Access-Token'),
			]),
		).toEqual([
			['mock-stored-limited', null],
			[null, full],
			[null, 'mock-stored-full'],
		]);
	} finally {
		db.cleanup();
	}
});

it('checks the webhook secret and event selected by the callback URL', async () => {
	const after = jest.fn();
	const before = jest.fn();
	const hooks = { before, after };
	const corsair = createCorsair({
		plugins: [
			amazingmarvin({
				webhookSecret: secret,
				webhookHooks: { events: { addTask: hooks } },
			}),
		],
		multiTenancy: true,
	});
	const headers = { 'X-Marvin-Webhook-Secret': secret };
	await expect(
		processWebhook(corsair, headers, JSON.stringify(task), {
			marvinEvent: 'addTask',
		}),
	).resolves.toMatchObject({
		action: 'events.addTask',
		response: { success: true },
	});
	expect(after).toHaveBeenCalledTimes(1);
	await expect(
		processWebhook(corsair, {}, JSON.stringify(task), {
			marvinEvent: 'addTask',
		}),
	).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	expect(after).toHaveBeenCalledTimes(1);
	await expect(
		processWebhook(corsair, headers, JSON.stringify(task), {
			marvinEvent: 'addTask',
			tenantId: 'other',
		}),
	).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	expect(after).toHaveBeenCalledTimes(1);
	await expect(
		processWebhook(
			corsair,
			{},
			JSON.stringify(task),
			{ marvinEvent: 'addTask' },
			{
				plugin: 'amazingmarvin',
				hubVerified: true,
			},
		),
	).resolves.toMatchObject({
		action: 'events.addTask',
		response: { success: true },
	});
	expect(after).toHaveBeenCalledTimes(2);
	expect(before).not.toHaveBeenCalled();
});

it('verifies a named callback using its stored webhook secret', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'amazingmarvin', 'example');
		const corsair = createCorsair({
			plugins: [amazingmarvin({ webhookSecret: 'wrong-default' })],
			database: db.db,
			kek,
			multiTenancy: true,
		});
		const keys = corsair.withTenant('example').amazingmarvin.keys;
		await keys.issue_new_dek();
		await keys.set_webhook_signature(secret);
		await expect(
			processWebhook(
				corsair,
				{ 'X-Marvin-Webhook-Secret': secret },
				JSON.stringify(task),
				{
					marvinEvent: 'addTask',
					tenantId: 'example',
				},
			),
		).resolves.toMatchObject({
			action: 'events.addTask',
			response: { success: true },
		});
	} finally {
		db.cleanup();
	}
});

it('uses one request and retains retry timing when the shared quota is exhausted', async () => {
	const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		new Response('', {
			status: 429,
			headers: { 'Retry-After': '3600' },
		}),
	);
	const corsair = createCorsair({ plugins: [amazingmarvin({ key: limited })] });
	await expect(
		corsair.amazingmarvin.api.items.listScheduled({}),
	).rejects.toMatchObject({
		status: 429,
		retryAfter: 3_600_000,
	});
	expect(mock).toHaveBeenCalledTimes(1);
});

it('returns an HTTP-date Retry-After without retrying a quota response', async () => {
	const retry = new Date(Date.now() + 120_000).toUTCString();
	const cancel = jest.fn();
	const body = new ReadableStream({ cancel });
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			new Response(body, { status: 429, headers: { 'Retry-After': retry } }),
		);
	const corsair = createCorsair({ plugins: [amazingmarvin({ key: limited })] });
	const result = corsair.amazingmarvin.api.items.listScheduled({});
	await expect(result).rejects.toMatchObject({ status: 429 });
	const error = await result.catch((error: { retryAfter: number }) => error);
	expect(error).toHaveProperty('retryAfter', expect.any(Number));
	expect(error).toHaveProperty('retryAfter', expect.closeTo(120_000, -4));
	expect(mock).toHaveBeenCalledTimes(1);
	expect(cancel).toHaveBeenCalledTimes(1);
});
