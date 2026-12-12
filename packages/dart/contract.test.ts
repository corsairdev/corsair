import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { dart } from './index';

const id = 'drt00Example';
const key = 'mock-dart-token';
const secret = 'mock-dart-signing-secret';
const kek = '0123456789abcdef0123456789abcdef';
afterEach(() => jest.restoreAllMocks());

it('copies the path ID into the vendor update envelope and encodes ordering once', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ item: { id, title: 'Updated agenda' } }),
		)
		.mockResolvedValueOnce(Response.json({ count: 0, results: [] }));
	const corsair = createCorsair({ plugins: [dart({ key })] });
	await corsair.dart.api.tasks.update({
		id,
		item: { title: 'Updated agenda' },
	});
	await corsair.dart.api.tasks.list({ o: ['-created_at', 'title'], limit: 10 });
	const [url, init] = mock.mock.calls[0] ?? [];
	expect(String(url)).toBe(`https://app.dartai.com/api/v0/public/tasks/${id}`);
	expect(JSON.parse(String(init?.body))).toEqual({
		item: { id, title: 'Updated agenda' },
	});
	expect(init?.redirect).toBe('manual');
	const list = new URL(String(mock.mock.calls[1]?.[0]));
	expect(list.searchParams.getAll('o')).toEqual(['-created_at,title']);
	expect(list.searchParams.get('limit')).toBe('10');
});

it('acknowledges an empty read and write and does not replay a malformed successful write', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(new Response('', { status: 200 }))
		.mockResolvedValueOnce(
			new Response('<html>unexpected response</html>', { status: 202 }),
		);
	const corsair = createCorsair({ plugins: [dart({ key })] });
	await expect(corsair.dart.api.tasks.list({})).resolves.toEqual({
		success: true,
	});
	await expect(
		corsair.dart.api.tasks.create({ item: { title: 'Agenda' } }),
	).resolves.toEqual({ success: true });
	await expect(
		corsair.dart.api.tasks.create({ item: { title: 'Follow-up' } }),
	).resolves.toEqual({
		success: true,
		status: 202,
		unrecognizedResponse: true,
	});
	expect(mock).toHaveBeenCalledTimes(3);
});

it('keeps the error reason when forwarded headers and ordinary fields are empty', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json(
				{ detail: 'An agent already exists with that name.' },
				{ status: 400 },
			),
		);
	const corsair = createCorsair({ plugins: [dart({ key })] });
	await expect(
		corsair.dart.api.agents.create({
			item: {
				name: 'Planning',
				forwarding: { url: '', headers: { Authorization: '' }, body: '' },
			},
		}),
	).rejects.toMatchObject({
		message: 'Dart 400: An agent already exists with that name.',
	});
});

it('uses the stored key before the default inline key and rejects a blank key', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'dart', 'default');
		const corsair = createCorsair({
			plugins: [dart({ key })],
			database: db.db,
			kek,
		});
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json({ count: 0, results: [] }));
		await corsair.dart.api.tasks.list({});
		await corsair.dart.keys.issue_new_dek();
		await corsair.dart.keys.set_api_key('mock-stored-token');
		await corsair.dart.api.tasks.list({});
		expect(
			mock.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('Authorization'),
			),
		).toEqual([`Bearer ${key}`, 'Bearer mock-stored-token']);
		const blank = createCorsair({ plugins: [dart({ key: ' ' })] });
		await expect(blank.dart.api.tasks.list({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
	} finally {
		db.cleanup();
	}
});

it('refreshes an expired OAuth access token using the documented form exchange', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'dart', 'default');
		const corsair = createCorsair({
			plugins: [dart({ authType: 'oauth_2' })],
			database: db.db,
			kek,
		});
		await corsair.keys.dart.issue_new_dek();
		await corsair.keys.dart.set_client_id('mock-client-id');
		await corsair.keys.dart.set_client_secret('mock-client-secret');
		await corsair.dart.keys.issue_new_dek();
		await corsair.dart.keys.set_refresh_token('mock-refresh');
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ access_token: 'mock-oauth', expires_in: 900 }),
			)
			.mockResolvedValueOnce(Response.json({ count: 0, results: [] }));
		await corsair.dart.api.tasks.list({});
		expect(String(mock.mock.calls[0]?.[0])).toBe(
			'https://app.dartai.com/api/oauth/token/',
		);
		const body = new URLSearchParams(String(mock.mock.calls[0]?.[1]?.body));
		expect(body.get('grant_type')).toBe('refresh_token');
		expect(body.get('client_secret')).toBe('mock-client-secret');
		expect(body.get('refresh_token')).toBe('mock-refresh');
		expect(
			new Headers(mock.mock.calls[1]?.[1]?.headers).get('Authorization'),
		).toBe('Bearer mock-oauth');
		expect(await corsair.dart.keys.get_access_token()).toBe('mock-oauth');
	} finally {
		db.cleanup();
	}
});

const event = {
	type: 'task.updated',
	data: { model: { id, title: 'Agenda' }, oldModel: { id, title: 'Planning' } },
};
function delivery(signingSecret: string) {
	const body = JSON.stringify(event, null, 2);
	return {
		body,
		headers: {
			'Dart-Signature': createHmac('sha256', signingSecret)
				.update(body)
				.digest('hex'),
		},
	};
}

it('checks the raw signed delivery, rejects changed bytes, and accepts host-verified retries', async () => {
	const hooks = { before: jest.fn(), after: jest.fn() };
	const corsair = createCorsair({
		plugins: [
			dart({
				webhookSecret: secret,
				webhookHooks: { events: { taskUpdated: hooks } },
			}),
		],
	});
	const { body, headers } = delivery(secret);
	await expect(processWebhook(corsair, headers, body)).resolves.toMatchObject({
		action: 'events.taskUpdated',
		response: { success: true },
	});
	await expect(
		processWebhook(corsair, headers, body + '\n'),
	).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	expect(hooks.after).toHaveBeenCalledTimes(1);
	await expect(
		processWebhook(corsair, {}, body, undefined, {
			plugin: 'dart',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'events.taskUpdated',
		response: { success: true },
	});
	expect(hooks.after).toHaveBeenCalledTimes(2);
	expect(hooks.before).not.toHaveBeenCalled();
});

it('routes a named Dart callback to its stored tenant secret', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'dart', 'example');
		const corsair = createCorsair({
			plugins: [dart({ webhookSecret: 'mock-default' })],
			database: db.db,
			multiTenancy: true,
			kek,
		});
		const keys = corsair.withTenant('example').dart.keys;
		await keys.issue_new_dek();
		await keys.set_webhook_signature(secret);
		const valid = delivery(secret);
		const other = delivery('mock-default');
		await expect(
			processWebhook(corsair, valid.headers, valid.body, {
				tenantId: 'example',
			}),
		).resolves.toMatchObject({ response: { success: true } });
		await expect(
			processWebhook(corsair, other.headers, other.body, {
				tenantId: 'example',
			}),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	} finally {
		db.cleanup();
	}
});
