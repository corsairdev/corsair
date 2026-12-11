import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { withoutRequestData } from './client';
import { salesmsg } from './index';

afterEach(() => jest.restoreAllMocks());

it('refreshes an expired OAuth token using the tenant account and JSON refresh endpoint', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'salesmsg', 'harbor');
		const corsair = createCorsair({
			plugins: [
				salesmsg({
					authType: 'oauth_2',
					oauthScopes: ['contacts:read', 'messages:read'],
				}),
			],
			kek: Buffer.alloc(32, 55).toString('base64'),
			database: db.db,
			multiTenancy: true,
		});
		const app = corsair.keys.salesmsg;
		const account = corsair.withTenant('harbor').salesmsg;
		await app.issue_new_dek();
		await app.set_client_id('unit-client');
		await app.set_client_secret('unit-secret');
		await account.keys.issue_new_dek();
		await account.keys.set_access_token('unit-expired');
		await account.keys.set_refresh_token('unit-refresh');
		await account.keys.set_expires_at(new Date(0).toISOString());

		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'unit-fresh',
					refresh_token: 'unit-rotated',
					expires_in: 3600,
				}),
			)
			.mockResolvedValueOnce(Response.json({ id: 12, first_name: 'Taylor' }));
		await expect(
			account.api.contacts.get({ contact: 12 }),
		).resolves.toMatchObject({ id: 12 });
		expect(String(fetchMock.mock.calls[0]?.[0])).toBe(
			'https://api.salesmessage.com/pub/v2.3/oauth/token/refresh',
		);
		expect(
			new Headers(fetchMock.mock.calls[0]?.[1]?.headers).get('content-type'),
		).toBe('application/json');
		expect(JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body))).toEqual({
			grant_type: 'refresh_token',
			client_id: 'unit-client',
			client_secret: 'unit-secret',
			refresh_token: 'unit-refresh',
		});
		expect(
			new Headers(fetchMock.mock.calls[1]?.[1]?.headers).get('authorization'),
		).toBe('Bearer unit-fresh');
		expect(await account.keys.get_refresh_token()).toBe('unit-rotated');
	} finally {
		db.cleanup();
	}
});

it('uses a JSON body for sending by conversation and masks an unexpected successful body', async () => {
	const corsair = createCorsair({ plugins: [salesmsg({ key: 'unit-pat' })] });
	const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			receipt: { clientSecret: 'hidden', status: 'queued' },
		}),
	);
	await expect(
		corsair.salesmsg.api.messages.sendByConversation({
			conversation: 9,
			message: 'Your appointment is tomorrow.',
			media_url: [{ url: 'https://example.com/appointment.png' }],
		}),
	).resolves.toEqual({ receipt: { status: 'queued' } });
	expect(String(fetchMock.mock.calls[0]?.[0])).toBe(
		'https://api.salesmessage.com/pub/v2.3/messages/9',
	);
	expect(JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body))).toMatchObject({
		message: 'Your appointment is tomorrow.',
		media_url: [{ url: 'https://example.com/appointment.png' }],
	});
});

it('does not retry a rate-limited SMS send', async () => {
	const corsair = createCorsair({ plugins: [salesmsg({ key: 'unit-pat' })] });
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ message: 'Too many requests' },
				{ status: 429, headers: { 'Retry-After': '1' } },
			),
		);
	await expect(
		corsair.salesmsg.api.messages.sendByNumber({
			number: '+12025550123',
			team_id: 2,
			message: 'Your appointment is tomorrow.',
		}),
	).rejects.toMatchObject({ status: 429 });
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('keeps the vendor reason when both a credential-named field and normal field are empty', () => {
	const error = new ApiError(
		{
			method: 'POST',
			url: '/messages',
			body: { secret: '', message: '' },
		},
		{
			url: 'https://api.salesmessage.com/pub/v2.3/messages',
			ok: false,
			status: 422,
			statusText: 'Unprocessable Entity',
			body: { message: 'Please supply a message.' },
		},
		'request failed',
	);
	expect(withoutRequestData(error, 'unit-pat').message).toBe(
		'Salesmsg 422: Please supply a message.',
	);
});

it('does not retry a Salesmsg GET that initiates a queued call', async () => {
	const corsair = createCorsair({ plugins: [salesmsg({ key: 'unit-pat' })] });
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ message: 'Unavailable' }, { status: 503 }),
		);
	await expect(
		corsair.salesmsg.api.teams.getByTeamQueueByCallSid({
			team: 1,
			callSid: 'CA111',
		}),
	).rejects.toMatchObject({ status: 503 });
	expect(mock).toHaveBeenCalledTimes(1);
});

it('preserves the documented message footer while scrubbing unrelated credentials', async () => {
	const corsair = createCorsair({ plugins: [salesmsg({ key: 'unit-pat' })] });
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json([
			{
				signature: 'Taylor',
				access_token: 'secret',
				nested: { signature: 'hidden' },
			},
		]),
	);
	await expect(
		corsair.salesmsg.api.users.getMessageSignature({}),
	).resolves.toEqual([{ signature: 'Taylor', nested: {} }]);
});

it('masks submitted contact names used as object keys in upstream errors', async () => {
	const corsair = createCorsair({ plugins: [salesmsg({ key: 'unit-pat' })] });
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				message: 'Rejected contact',
				details: { 'Taylor Example': 'invalid' },
			},
			{ status: 422 },
		),
	);
	const error = await corsair.salesmsg.api.contacts
		.create({ number: '+12025550123', first_name: 'Taylor Example' })
		.catch((err: unknown) => err);
	expect(error).toBeInstanceOf(ApiError);
	expect((error as ApiError).message).toBe('Salesmsg 422: Rejected contact');
	expect(JSON.stringify((error as ApiError).body)).not.toContain(
		'Taylor Example',
	);
});

it('uses the inline key for an empty default account and prefers its stored key', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'salesmsg', 'default');
		const corsair = createCorsair({
			plugins: [
				salesmsg({
					key: 'mock-inline',
					baseUrl: 'https://override.example.com',
				}),
			],
			database: db.db,
			kek: Buffer.alloc(32, 51).toString('base64'),
		});
		await corsair.keys.salesmsg.issue_new_dek();
		const account = corsair.salesmsg;
		await account.keys.issue_new_dek();

		expect(await account.keys.get_api_key()).toBeNull();
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () =>
				Response.json({ id: 12, first_name: 'Taylor' }),
			);
		await account.api.contacts.get({ contact: 12 });
		await account.keys.set_api_key('mock-stored');
		await account.api.contacts.get({ contact: 12 });
		expect(
			mock.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('authorization'),
			),
		).toEqual(['Bearer mock-inline', 'Bearer mock-stored']);
		expect(
			mock.mock.calls
				.map(([url]) => new URL(String(url)))
				.map((url) => url.origin),
		).toEqual(['https://override.example.com', 'https://override.example.com']);
	} finally {
		db.cleanup();
	}
});

it('removes linked provider credentials from the integration response', async () => {
	const corsair = createCorsair({
		plugins: [salesmsg({ key: 'mock-api-key' })],
	});
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			activecampaign: [
				{
					id: 12,
					token: 'mock-provider-token',
					user_credential: [{ id: 15, third_token: 'mock-linked-token' }],
				},
			],
		}),
	);
	const integration = await corsair.salesmsg.api.users.getIntegration({});
	expect(integration).toMatchObject({
		activecampaign: [{ id: 12, user_credential: [{ id: 15 }] }],
	});
	expect(JSON.stringify(integration)).not.toMatch(
		/mock-provider-token|mock-linked-token|third_token|"token"/,
	);
});
