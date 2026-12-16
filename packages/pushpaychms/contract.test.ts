import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { pushpaychmsEndpointMeta } from './endpoints/catalog';
import {
	PushpayChmsManifestSchema,
	pushpaychmsManifest,
} from './endpoints/manifest';
import { getPushpayChmsOutputSchema } from './endpoints/openapi-schema';
import type { PushpayChmsContext, PushpayChmsOperationId } from './index';
import {
	createPushpayChmsOperation,
	exchangePushpayChmsCode,
	pushpayChmsAuthorizeUrl,
	pushpaychms,
} from './index';
import type { Echo } from './privacy';
import { collectEcho, maskOutput, scrubText } from './privacy';
import fixtures from './wire-fixtures.json';

const key = 'mock-chms-token';
const ctx = { key: JSON.stringify(['production', key]) } as PushpayChmsContext;
const accept = 'application/vnd.ccbchurch.v2+json';
const fetchMock = () => jest.spyOn(globalThis, 'fetch');
function response(
	value: unknown = null,
	status = 200,
	headers?: Record<string, string>,
) {
	return new Response(value === null ? null : JSON.stringify(value), {
		status,
		headers,
	});
}

it('declares a fixture for every retained operation and approval for each delete', () => {
	expect(
		PushpayChmsManifestSchema.parse(pushpaychmsManifest).operations.map(
			(op) => op.id,
		),
	).toEqual(fixtures.map((fixture) => fixture.id));
	expect(
		pushpaychmsManifest.operations
			.filter((op) => op.method === 'DELETE')
			.every(
				(op) =>
					pushpaychmsEndpointMeta[op.id as PushpayChmsOperationId].riskLevel ===
					'destructive',
			),
	).toBe(true);
	expect(
		pushpaychmsManifest.operations
			.filter((op) => op.method !== 'GET')
			.every(
				(op) =>
					String(
						pushpaychmsEndpointMeta[op.id as PushpayChmsOperationId].riskLevel,
					) !== 'read',
			),
	).toBe(true);
});

it.each(fixtures)(
	'$id sends the documented request',
	async ({ id, args, method, url, body, media, status, response: fixture }) => {
		const fetch = fetchMock().mockResolvedValueOnce(response(fixture, status));
		const result = await createPushpayChmsOperation(
			id as PushpayChmsOperationId,
		)(ctx, args as never);
		expect(fetch).toHaveBeenCalledTimes(1);
		const [actualUrl, init] = fetch.mock.calls[0] ?? [];
		expect(String(actualUrl)).toBe(url);
		expect(init?.method).toBe(method);
		const headers = new Headers(init?.headers);
		expect(headers.get('Accept')).toBe(accept);
		expect(headers.get('Authorization')).toBe(`Bearer ${key}`);
		if (media === 'application/json') {
			expect(headers.get('Content-Type')).toBe(media);
			expect(JSON.parse(String(init?.body))).toEqual(body);
		} else if (media === 'multipart/form-data') {
			expect(init?.body).toBeInstanceOf(FormData);
			const form = init?.body as FormData;
			expect([...form.keys()].length).toBeGreaterThan(0);
		} else expect(init?.body).toBeUndefined();
		expect(getPushpayChmsOutputSchema(id).safeParse(result).success).toBe(true);
	},
);

it('follows workflow pagination using bracketed array filters and the returned page headers', async () => {
	const fetch = fetchMock()
		.mockResolvedValueOnce(
			response([{ id: 41, name: 'New Visitor Follow-Up' }], 200, {
				'X-Total': '32',
				'X-Total-Pages': '2',
				'X-Page': '1',
				'X-Per-Page': '25',
				'X-Offset': '0',
			}),
		)
		.mockResolvedValueOnce(
			response([{ id: 42 }], 200, { 'X-Total-Pages': '2', 'X-Page': '2' }),
		);
	const endpoint = createPushpayChmsOperation('workflows.list');
	const args = {
		campus_ids: [1, 3],
		statuses: ['ACTIVE', 'PRIVATE'] as ('ACTIVE' | 'PRIVATE')[],
		page: 1,
		per_page: 25 as const,
	};
	const first = await endpoint(ctx, args);
	expect(first).toMatchObject({
		data: [{ id: 41, name: 'New Visitor Follow-Up' }],
		pagination: { page: 1, perPage: 25, total: 32, totalPages: 2, offset: 0 },
	});
	await endpoint(ctx, { ...args, page: 2 });
	expect(fetch.mock.calls.map(([url]) => String(url))).toEqual([
		'https://api.ccbchurch.com/workflows?campus_ids%5B%5D=1&campus_ids%5B%5D=3&statuses%5B%5D=ACTIVE&statuses%5B%5D=PRIVATE&page=1&per_page=25',
		'https://api.ccbchurch.com/workflows?campus_ids%5B%5D=1&campus_ids%5B%5D=3&statuses%5B%5D=ACTIVE&statuses%5B%5D=PRIVATE&page=2&per_page=25',
	]);
});

it('sends a private individual file as the documented multipart fields', async () => {
	const fetch = fetchMock().mockResolvedValueOnce(
		response([{ id: 14, file: { description: 'Sunday roster' } }]),
	);
	await createPushpayChmsOperation('files.uploadIndividualFile')(ctx, {
		id: 101,
		file: {
			base64: 'cm9zdGVyCg==',
			filename: 'volunteers.csv',
			contentType: 'text/csv',
		},
		label: 'Sunday roster',
		description: 'Sunday morning volunteers',
		private: true,
	});
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://api.ccbchurch.com/individuals/101/files');
	expect(init?.method).toBe('POST');
	const form = init?.body as FormData;
	expect(form.get('label')).toBe('Sunday roster');
	expect(form.get('description')).toBe('Sunday morning volunteers');
	expect(form.get('private')).toBe('true');
	const file = form.get('file') as File;
	expect(file.name).toBe('volunteers.csv');
	expect(await file.text()).toBe('roster\n');
});

it('deletes an event on the event route with no body', async () => {
	const fetch = fetchMock().mockResolvedValueOnce(response(null, 204));
	await expect(
		createPushpayChmsOperation('events.delete')(ctx, { id: 42 }),
	).resolves.toMatchObject({ success: true, status: 204 });
	expect(fetch).toHaveBeenCalledWith(
		'https://api.ccbchurch.com/events/42',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('swallows no validation error and redacts only secrets and personal echoes', () => {
	const echoes: Echo[] = [];
	for (const [name, value] of [
		['password', ''],
		['name', ''],
		['name', ' '],
		['password', '--..'],
		['api_key', 'api.ccbchurch.com'],
	] as const) {
		collectEcho(value, {}, name, echoes);
	}
	expect(
		scrubText(
			'See https://docs.pushpay.io for help with api.ccbchurch.com or --..',
			echoes,
		),
	).toBe('See https://docs.pushpay.io for help with [REDACTED] or [REDACTED]');
});

it('preserves the documented OAuth reason without reflecting request credentials', async () => {
	fetchMock().mockResolvedValueOnce(
		response(
			{
				error: 'invalid_grant',
				error_description: 'The code is expired, already used, or unknown.',
			},
			401,
		),
	);
	await expect(
		exchangePushpayChmsCode({
			clientId: 'mock-app',
			clientSecret: 'mock-secret',
			code: 'mock-code',
			redirectUri: 'https://example.com/callback',
		}),
	).rejects.toMatchObject({
		status: 401,
		message:
			'PushpayChms HTTP 401: invalid_grant: The code is expired, already used, or unknown.',
		request: { method: 'POST', url: '/oauth/token' },
	});
});

it('exchanges an authorization code on the sandbox with the required OAuth media type', async () => {
	const fetch = fetchMock().mockResolvedValueOnce(
		response({
			access_token: 'mock-access',
			refresh_token: 'mock-refresh',
			expires_in: 7200,
			scope: 'read:individuals read:groups',
		}),
	);
	const input = {
		clientId: 'mock-app',
		clientSecret: 'mock-secret',
		environment: 'sandbox' as const,
		code: 'mock-code',
		redirectUri: 'https://example.com/callback',
	};
	const auth = new URL(
		pushpayChmsAuthorizeUrl({
			...input,
			state: 'mock-state',
			subdomain: 'our-church',
			scopes: ['read:individuals', 'read:groups'],
		}),
	);
	expect(auth.origin + auth.pathname).toBe(
		'https://beta-oauth.ccbchurch.com/oauth/authorize',
	);
	expect(auth.searchParams.get('response_type')).toBe('code');
	expect(auth.searchParams.get('scope')).toBe('read:individuals read:groups');
	await expect(exchangePushpayChmsCode(input)).resolves.toMatchObject({
		expires_in: 7200,
		refresh_token: 'mock-refresh',
	});
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://api-beta.ccbchurch.com/oauth/token');
	expect(new Headers(init?.headers).get('accept')).toBe(accept);
	expect(Object.fromEntries(init?.body as URLSearchParams)).toEqual({
		grant_type: 'authorization_code',
		code: 'mock-code',
		redirect_uri: input.redirectUri,
		client_id: 'mock-app',
		client_secret: 'mock-secret',
	});
});

it('uses stored access tokens and connection settings independently with a database', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'pushpaychms', 'default');
		const corsair = createCorsair({
			plugins: [pushpaychms({ key, environment: 'sandbox' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const fetch = fetchMock()
			.mockResolvedValueOnce(response({ id: 1 }))
			.mockResolvedValueOnce(response({ id: 1 }))
			.mockResolvedValueOnce(response({ id: 1 }));
		await corsair.pushpaychms.api.church.get({});
		const keys = corsair.pushpaychms.keys;
		await keys.issue_new_dek();
		await keys.set_access_token('stored-token');
		await corsair.pushpaychms.api.church.get({});
		await keys.set_environment('production');
		await corsair.pushpaychms.api.church.get({});
		expect(
			fetch.mock.calls.map(([url, init]) => [
				String(url),
				new Headers(init?.headers).get('Authorization'),
			]),
		).toEqual([
			['https://api-beta.ccbchurch.com/church', `Bearer ${key}`],
			['https://api-beta.ccbchurch.com/church', 'Bearer stored-token'],
			['https://api.ccbchurch.com/church', 'Bearer stored-token'],
		]);
	} finally {
		db.cleanup();
	}
});

it('renews a named tenant after a write 401 and saves the rotated token', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'pushpaychms', 'harbor');
		const corsair = createCorsair({
			plugins: [pushpaychms({ key, environment: 'production' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		const app = corsair.keys.pushpaychms;
		await app.issue_new_dek();
		await app.set_client_id('mock-app');
		await app.set_client_secret('mock-secret');
		const account = corsair.withTenant('harbor').pushpaychms;
		await account.keys.issue_new_dek();
		await account.keys.set_environment('sandbox');
		await account.keys.set_access_token('old-access');
		await account.keys.set_refresh_token('old-refresh');
		await account.keys.set_expires_at(
			String(Math.floor(Date.now() / 1000) + 3600),
		);
		const fetch = fetchMock()
			.mockResolvedValueOnce(response({}, 401))
			.mockResolvedValueOnce(
				response({
					access_token: 'new-access',
					refresh_token: 'new-refresh',
					expires_in: 7200,
				}),
			)
			.mockResolvedValueOnce(response({ id: 101 }, 200));
		const endpoint = createPushpayChmsOperation('individuals.update');
		const plugin = pushpaychms();
		const builder = plugin.keyBuilder;
		if (!builder) throw new Error('Pushpay ChMS key builder is missing');
		const keyCtx = { keys: account.keys, tenantId: 'harbor' } as Parameters<
			typeof builder
		>[0];
		const resolved = await builder(keyCtx, 'endpoint');
		await endpoint(
			{ ...keyCtx, key: resolved } as unknown as PushpayChmsContext,
			{ id: 101, first_name: 'Morgan' },
		);
		expect(fetch.mock.calls.map(([url]) => String(url))).toEqual([
			'https://api-beta.ccbchurch.com/individuals/101',
			'https://api-beta.ccbchurch.com/oauth/token',
			'https://api-beta.ccbchurch.com/individuals/101',
		]);
		expect(
			Object.fromEntries(fetch.mock.calls[1]?.[1]?.body as URLSearchParams),
		).toEqual({
			grant_type: 'refresh_token',
			refresh_token: 'old-refresh',
			client_id: 'mock-app',
			client_secret: 'mock-secret',
		});
		expect(await account.keys.get_refresh_token()).toBe('new-refresh');
		expect(await account.keys.get_access_token()).toBe('new-access');
	} finally {
		db.cleanup();
	}
});

it('masks numeric and punctuation-only credentials while retaining unrelated values', () => {
	const echoes: Echo[] = [];
	collectEcho(862451, {}, 'PIN', echoes);
	collectEcho('--..', {}, 'password', echoes);
	expect(
		scrubText('Invalid PIN 862451 and --.. with 130000 remaining', echoes),
	).toBe('Invalid PIN [REDACTED] and [REDACTED] with 130000 remaining');
	expect(maskOutput({ diagnostic: 862451, count: 130000 }, '862451')).toEqual({
		diagnostic: '[REDACTED]',
		count: 130000,
	});
	expect(scrubText('x'.repeat(80_000) + ' private@example.com', echoes)).toBe(
		'[REDACTED]',
	);
});

it.each(['stepIndividuals.complete', 'stepIndividuals.update'] as const)(
	'%s rejects ISO completion timestamps before sending a request',
	async (id) => {
		const fetch = fetchMock();
		await expect(
			createPushpayChmsOperation(id)(ctx, {
				step_individual_id: 98765,
				completed_date: '2026-12-10T17:45:00Z',
			}),
		).rejects.toThrow(/completed_date/);
		expect(fetch).not.toHaveBeenCalled();
	},
);

it('sends the documented compact date for a calendar occurrence', async () => {
	const fetch = fetchMock()
		.mockResolvedValueOnce(response({ id: 4445 }))
		.mockResolvedValueOnce(response({ id: 4445 }));
	await createPushpayChmsOperation('events.get')(ctx, {
		id: 4445,
		occurrence: '20261101',
	});
	await createPushpayChmsOperation('events.update')(ctx, {
		id: 4445,
		occurrence: '20261101',
	});
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://api.ccbchurch.com/events/4445?occurrence=20261101',
	);
	expect(JSON.parse(String(fetch.mock.calls[1]?.[1]?.body))).toMatchObject({
		occurrence: '20261101',
	});
});

it('rejects a nonconforming write response without resending the write', async () => {
	const fetch = fetchMock().mockResolvedValueOnce(response([]));
	await expect(
		createPushpayChmsOperation('events.update')(ctx, { id: 4445 }),
	).rejects.toThrow('Pushpay ChMS events.update response did not match');
	expect(fetch).toHaveBeenCalledTimes(1);
});
