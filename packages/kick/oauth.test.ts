import { setupCorsair } from 'corsair';
import { createCorsair } from 'corsair/core';
import { processManagedOAuthDelivery } from 'corsair/hub';
import { createTestDatabase } from 'corsair/tests';
import { kick } from './index';

const HUB = 'https://hub.test';
const USERS = 'https://api.kick.com/public/v1/users';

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
const bearer = (n: number) =>
	new Headers(calls.mock.calls[n]?.[1]?.headers).get('authorization');
const streamer = { data: [{ user_id: 114, name: 'ada' }], message: 'OK' };

const database = createTestDatabase();
const managed = createCorsair({
	database: database.db,
	multiTenancy: true,
	kek: '0123456789abcdef0123456789abcdef',
	hub: {
		apiUrl: HUB,
		projectApiKey: 'ck_prod_test',
		signingSecret: 'mock-signing-secret',
	},
	plugins: [kick({ authType: 'managed', key: 'inline-token' })],
});
const deliver = (tenantId: string) =>
	processManagedOAuthDelivery(managed, {
		plugin: 'kick',
		tenantId,
		accessToken: `access-${tenantId}`,
		refreshToken: `refresh-${tenantId}`,
		expiresIn: 7200,
	});

beforeAll(async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json({}));
	await setupCorsair(managed, { tenantId: 'default', silent: true });
	await deliver('default');
	await deliver('ada');
	await deliver('grace');
});
afterAll(() => database.cleanup());

describe('sign-in through Hub', () => {
	it.each(['default', 'ada'])(
		"sends %s's own token, never the key from the options",
		async (tenant) => {
			reply(streamer);
			await managed.withTenant(tenant).kick.api.users.list({});
			expect(urls()).toEqual([USERS]);
			expect(bearer(0)).toBe(`Bearer access-${tenant}`);
		},
	);

	it('renews through Hub after a 401 and keeps the rotated refresh token', async () => {
		reply({ message: 'Unauthorized' }, 401);
		reply({ access_token: 'new', refresh_token: 'rotated', expires_in: 7200 });
		reply(streamer);
		const grace = managed.withTenant('grace').kick;
		await grace.api.users.list({});
		expect(urls()).toEqual([USERS, `${HUB}/oauth/refresh`, USERS]);
		expect(bearer(2)).toBe('Bearer new');
		await expect(grace.keys.get_refresh_token()).resolves.toBe('rotated');
	});

	it('never sends a chat message twice after a 401', async () => {
		reply({ message: 'Unauthorized' }, 401);
		await expect(
			managed.withTenant('ada').kick.api.chat.send({
				content: 'Hello',
				type: 'user',
				broadcaster_user_id: 114,
			}),
		).rejects.toMatchObject({ status: 401 });
		expect(urls()).toEqual(['https://api.kick.com/public/v1/chat']);
	});

	it('says why event subscriptions need your own Kick app', async () => {
		await expect(
			managed.withTenant('ada').kick.api.subscriptions.list({}),
		).rejects.toThrow("Corsair's Kick app can't manage event subscriptions");
		expect(calls).not.toHaveBeenCalled();
	});

	it('asks for a connection without a database, whatever the key', async () => {
		const bare = createCorsair({
			plugins: [kick({ authType: 'managed', key: 'inline-token' })],
		});
		await expect(bare.kick.api.users.list({})).rejects.toThrow(
			'auth-missing:kick:managed',
		);
		expect(calls).not.toHaveBeenCalled();
	});
});

it("leaves event subscriptions out of Corsair's app and keeps them for your own", () => {
	const own = kick().oauthConfig?.scopes ?? [];
	const hub = kick({ authType: 'managed', oauthScopes: ['streamkey:read'] })
		.oauthConfig?.scopes;
	expect(own).toHaveLength(12);
	expect(own.filter((scope) => !hub?.includes(scope))).toEqual([
		'events:subscribe',
	]);
	expect(hub).toHaveLength(11);
	expect(kick({ oauthScopes: ['user:read'] }).oauthConfig?.scopes).toEqual([
		'user:read',
	]);
});
