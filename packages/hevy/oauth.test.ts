import { createHmac } from 'node:crypto';
import { processWebhook, setupCorsair } from 'corsair';
import { createCorsair } from 'corsair/core';
import { processManagedOAuthDelivery } from 'corsair/hub';
import { createTestDatabase } from 'corsair/tests';
import { hevy } from './index';
import { resolveHevyTenantLink } from './tenant-link';

const USER = '5c3a9b8e-1f2d-4e6a-9b7c-0d1e2f3a4b5c';
const OTHER_USER = '9c465af3-de7d-42bc-9c7c-f0170396358b';
const CLIENT_SECRET = 'mock-hevy-client-secret';
const HUB = 'https://hub.test';
const USER_INFO = 'https://api.hevyapp.com/v1/user/info';

const calls = jest.fn<ReturnType<typeof fetch>, Parameters<typeof fetch>>();
beforeEach(() => {
	calls.mockReset().mockRejectedValue(new Error('Unexpected request'));
	// Status and link reports run in the background and can land in a later test.
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (url, init) =>
			/hub\.test\/(connections\/report|.*tenant-link)/.test(String(url))
				? Response.json({ ok: true })
				: calls(url, init),
		);
});

const reply = (body: object, status = 200) =>
	calls.mockResolvedValueOnce(Response.json(body, { status }));
const urls = () => calls.mock.calls.map(([url]) => String(url));
const headersOf = (n: number) => new Headers(calls.mock.calls[n]?.[1]?.headers);
const user = (id = USER) => ({
	data: { id, name: 'Jane', url: 'https://hevy.com/user/jane_lifts' },
});

const database = createTestDatabase();
const config = {
	database: database.db,
	multiTenancy: true as const,
	kek: '0123456789abcdef0123456789abcdef',
	hub: {
		apiUrl: HUB,
		projectApiKey: 'ck_prod_test',
		signingSecret: 'mock-signing-secret',
	},
};
const managed = createCorsair({
	...config,
	plugins: [hevy({ authType: 'managed', key: 'personal-key' })],
});
afterAll(() => database.cleanup());

const deliver = (tenantId: string, userId: string) =>
	processManagedOAuthDelivery(managed, {
		plugin: 'hevy',
		tenantId,
		accessToken: `access-${tenantId}`,
		refreshToken: `refresh-${tenantId}`,
		expiresIn: 3600,
		providerData: { user_id: userId, username: tenantId },
	});

beforeAll(async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json({}));
	await setupCorsair(managed, { tenantId: 'default', silent: true });
	await deliver('jane', USER);
	await deliver('john', OTHER_USER);
});

const event = (userId = USER) =>
	JSON.stringify({
		type: 'workout.created',
		workoutId: 'f1085cdb-32b2-4003-967d-53a3af8eaecb',
		userId,
	});
const signed = (raw: string, secret = CLIENT_SECRET) => ({
	'content-type': 'application/json',
	'Hevy-Signature': `sha256=${createHmac('sha256', secret).update(raw).digest('hex')}`,
});

describe('managed sign-in', () => {
	it("sends the account's access token as a bearer token, and no api-key", async () => {
		reply(user());
		await managed.withTenant('jane').hevy.api.user.get({});
		expect(urls()).toEqual([USER_INFO]);
		expect(headersOf(0).get('authorization')).toBe('Bearer access-jane');
		expect(headersOf(0).has('api-key')).toBe(false);
	});

	it('stores the Hevy user id that came with the tokens', async () => {
		await expect(
			managed.withTenant('jane').hevy.keys.get_hevy_user_id(),
		).resolves.toBe(USER);
	});

	it('renews through Hub after a 401 and keeps the rotated refresh token', async () => {
		reply({ message: 'Invalid or expired token' }, 401);
		reply({ access_token: 'new', refresh_token: 'rotated', expires_in: 3600 });
		reply(user(OTHER_USER));
		const john = managed.withTenant('john').hevy;
		await john.api.user.get({});
		expect(urls()).toEqual([USER_INFO, `${HUB}/oauth/refresh`, USER_INFO]);
		expect(headersOf(2).get('authorization')).toBe('Bearer new');
		await expect(john.keys.get_refresh_token()).resolves.toBe('rotated');
	});

	it.each(['managed', 'oauth_2'] as const)(
		'never falls back to a personal key without a database for %s',
		async (authType) => {
			const bare = createCorsair({
				plugins: [hevy({ authType, key: 'personal-key' })],
			});
			await expect(bare.hevy.api.user.get({})).rejects.toThrow(
				`auth-missing:hevy:${authType}`,
			);
			expect(calls).not.toHaveBeenCalled();
		},
	);

	it('hides the access token when Hevy quotes it back in an error', async () => {
		reply({ error: 'bad token access-jane' }, 400);
		const error = await managed
			.withTenant('jane')
			.hevy.api.user.get({})
			.then(
				() => undefined,
				(e: Error) => e,
			);
		expect(error?.message).toContain('Hevy 400');
		expect(JSON.stringify([error, error?.message])).not.toContain(
			'access-jane',
		);
	});
});

it('still sends a personal key in the api-key header', async () => {
	reply(user());
	const personal = createCorsair({ plugins: [hevy({ key: 'personal-key' })] });
	await personal.hevy.api.user.get({});
	expect(headersOf(0).get('api-key')).toBe('personal-key');
	expect(headersOf(0).has('authorization')).toBe(false);
});

it('asks for no scope, since Hevy fixes them on the app', () => {
	expect(hevy({ authType: 'oauth_2' }).oauthConfig).toMatchObject({
		authUrl: 'https://hevy.com/oauth/authorize',
		tokenUrl: 'https://hevy.com/api/token',
		tokenAuthMethod: 'body',
		scopes: [],
	});
});

describe('the Hevy user id', () => {
	it('comes from the token response, else from the profile', async () => {
		const link = { linkType: 'hevy_user_id', externalId: USER };
		await expect(resolveHevyTenantLink({ user_id: USER })).resolves.toEqual(
			link,
		);
		expect(calls).not.toHaveBeenCalled();
		reply(user());
		await expect(resolveHevyTenantLink({ access_token: 'a' })).resolves.toEqual(
			link,
		);
		expect(urls()).toEqual([USER_INFO]);
	});

	it('says what stops working when the profile lookup fails', async () => {
		reply({ message: 'no' }, 403);
		await expect(resolveHevyTenantLink({ access_token: 'a' })).rejects.toThrow(
			'HTTP 403',
		);
	});
});

describe('app webhooks', () => {
	it('takes an event Hub checked, for the connected user only', async () => {
		const hub = { plugin: 'hevy', hubVerified: true };
		await expect(
			processWebhook(managed, {}, event(), { tenantId: 'jane' }, hub),
		).resolves.toMatchObject({
			action: 'workouts.created',
			response: { success: true },
		});
		await expect(
			processWebhook(managed, {}, event(), { tenantId: 'john' }, hub),
		).resolves.toMatchObject({ response: { success: false, statusCode: 200 } });
	});

	it('refuses a managed event Hub did not check, whatever its headers say', async () => {
		const raw = event();
		for (const headers of [
			{},
			signed(raw),
			signed(raw, ''),
			{ authorization: 'Bearer anything' },
		]) {
			await expect(
				processWebhook(managed, headers, raw, { tenantId: 'jane' }),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
		}
	});

	it("checks your own app's signature and routes by the stored user id", async () => {
		const own = createTestDatabase();
		const ran: (string | undefined)[] = [];
		try {
			const client = createCorsair({
				...config,
				database: own.db,
				plugins: [
					hevy({
						authType: 'oauth_2',
						webhookHooks: {
							workouts: {
								created: {
									after: (ctx) => {
										ran.push(ctx.tenantId);
									},
								},
							},
						},
					}),
				],
			});
			await setupCorsair(client, { tenantId: 'default', silent: true });
			await client.keys.hevy.set_client_secret(CLIENT_SECRET);
			for (const [tenantId, id] of [
				['jane', USER],
				['john', OTHER_USER],
			] as const) {
				await setupCorsair(client, { tenantId, silent: true });
				await client.withTenant(tenantId).hevy.keys.set_hevy_user_id(id);
			}
			const raw = event(OTHER_USER);
			// No tenant in the URL: an app has one webhook URL for every user.
			await expect(
				processWebhook(client, signed(raw), raw),
			).resolves.toMatchObject({
				plugin: 'hevy',
				action: 'workouts.created',
				response: { success: true },
			});
			expect(ran).toEqual(['john']);
			await expect(
				processWebhook(client, signed(raw, 'another-app'), raw),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
			await expect(
				processWebhook(client, signed(event()), raw),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
			const stranger = event('0f1e2d3c-4b5a-4968-8776-655443322110');
			await expect(
				processWebhook(client, signed(stranger), stranger),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 200 },
			});
			expect(ran).toEqual(['john']);
		} finally {
			own.cleanup();
		}
	});
});
