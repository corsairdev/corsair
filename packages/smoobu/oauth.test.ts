import { EventEmitter } from 'node:events';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { smoobu } from './index';

afterEach(() => {
	jest.restoreAllMocks();
});

it('exchanges a code at the documented address, with the secret in the body', async () => {
	const config = smoobu({ authType: 'oauth_2' }).oauthConfig!;
	expect(config).toMatchObject({
		authUrl: 'https://login.smoobu.com/en/oauth/authorize',
		tokenUrl: 'https://login.smoobu.com/oauth/token',
		requiresRegisteredRedirect: true,
	});
	const write = jest.fn();
	// Only the parts of a request that core uses are here.
	const request = jest.fn(
		(
			_options: { headers: Record<string, string> },
			callback: (res: EventEmitter) => void,
		) => {
			const res = Object.assign(new EventEmitter(), { statusCode: 200 });
			callback(res);
			return Object.assign(new EventEmitter(), {
				write,
				end() {
					res.emit('data', JSON.stringify({ access_token: 'issued' }));
					res.emit('end');
				},
			});
		},
	);
	const https: { request: typeof request } = require('node:https');
	jest.spyOn(https, 'request').mockImplementation(request);
	expect(
		await exchangeCodeForTokens(
			'a-code',
			'client',
			'private',
			config,
			'https://example.org/callback',
		),
	).toMatchObject({ access_token: 'issued' });
	const sent = new URLSearchParams(write.mock.calls[0]![0]);
	expect(Object.fromEntries(sent)).toMatchObject({
		grant_type: 'authorization_code',
		code: 'a-code',
		client_id: 'client',
		client_secret: 'private',
	});
});

it('renews a refused token once and keeps the refresh token', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'smoobu', 'default');
		const app = createCorsair({
			plugins: [smoobu({ authType: 'oauth_2' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await app.keys.smoobu.issue_new_dek();
		await app.keys.smoobu.set_client_id('client');
		await app.keys.smoobu.set_client_secret('private');
		await app.smoobu.keys.issue_new_dek();
		await app.smoobu.keys.set_access_token('old');
		await app.smoobu.keys.set_refresh_token('first');
		const mock = jest
			.spyOn(globalThis, 'fetch')
			// Nothing else may reach the network.
			.mockRejectedValue(new Error('offline'))
			.mockResolvedValueOnce(new Response(null, { status: 401 }))
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'next',
					expires_in: 7200,
				}),
			)
			.mockResolvedValueOnce(Response.json({ id: 7 }));
		await app.smoobu.api.account.get({});
		expect(mock).toHaveBeenCalledTimes(3);
		expect(String(mock.mock.calls[1]![0])).toBe(
			'https://login.smoobu.com/oauth/token',
		);
		const headers = new Headers(mock.mock.calls[2]![1]?.headers);
		expect(headers.get('Authorization')).toBe('Bearer next');
		expect(await app.smoobu.keys.get_refresh_token()).toBe('first');
	} finally {
		db.cleanup();
	}
});

const account = {
	tenantId: 'default',
	hasExplicitAccount: false,
	hub: {
		apiUrl: 'https://hub.test',
		projectApiKey: 'fixture',
		signingSecret: 'fixture',
	},
	keys: {
		get_integration_credentials: async () => ({
			client_id: null,
			client_secret: null,
		}),
		get_access_token: async () => 'granted',
		get_refresh_token: async () => null,
		get_expires_at: async () => null,
	},
};

it.each(['managed', 'oauth_2'] as const)(
	'takes the stored token of a %s sign-in, never a key from the options',
	async (authType) => {
		const plugin = smoobu({ authType, key: 'ignored', secret: 'ignored' });
		const build = (ctx: object) =>
			plugin.keyBuilder!({ ...account, authType, ...ctx } as never, 'endpoint');
		expect(JSON.parse(await build({}))).toEqual({ token: 'granted' });
		await expect(build({ keys: undefined })).rejects.toThrow();
		await expect(build({ authType: 'api_key' })).rejects.toThrow();
	},
);

describe('a refused token', () => {
	// Set up anew for each test, because the other tests restore it.
	let mock: jest.SpiedFunction<typeof fetch>;
	const refused = () => new Response(null, { status: 401 });
	beforeEach(() => {
		mock = jest
			.spyOn(globalThis, 'fetch')
			.mockRejectedValue(new Error('offline'));
	});
	const run = (id: 'first' | 'second', renew?: () => Promise<string>) => {
		const { endpoints } = smoobu({ authType: 'oauth_2' });
		// Only what the endpoint reads from its context.
		const ctx = {
			key: JSON.stringify({ token: 'old' }),
			_refreshAuth: renew,
		} as never;
		return id === 'second'
			? endpoints!.messages.sendToGuest(ctx, {
					reservationId: 1,
					messageBody: 'Hello',
				})
			: endpoints!.bookings.cancel(ctx, { reservationId: 1 });
	};
	it('is renewed once, and only the refused change is sent again', async () => {
		for (const id of ['first', 'second'] as const) {
			const renew = jest.fn(async () => JSON.stringify({ token: 'new' }));
			mock
				.mockReset()
				.mockResolvedValueOnce(refused())
				.mockResolvedValueOnce(
					Response.json(id === 'first' ? { success: true } : { status: 201 }),
				);
			await expect(run(id, renew)).resolves.toBeDefined();
			expect(renew).toHaveBeenCalledTimes(1);
			const [first, second] = mock.mock.calls;
			expect(second![0]).toEqual(first![0]);
			expect(second![1]?.body).toBe(first![1]?.body);
			expect(new Headers(second![1]?.headers).get('Authorization')).toBe(
				'Bearer new',
			);
		}
	});
	it('stays refused after one renewal, and other failures are not repeated', async () => {
		const renew = jest.fn(async () => JSON.stringify({ token: 'new' }));
		mock.mockReset().mockImplementation(async () => refused());
		await expect(run('first', renew)).rejects.toMatchObject({ status: 401 });
		expect(mock).toHaveBeenCalledTimes(2);
		expect(renew).toHaveBeenCalledTimes(1);
		for (const status of [403, 422, 503]) {
			mock.mockReset().mockResolvedValue(new Response(null, { status }));
			await expect(run('first', renew)).rejects.toMatchObject({ status });
			expect(mock).toHaveBeenCalledTimes(1);
		}
		expect(renew).toHaveBeenCalledTimes(1);
	});
});
