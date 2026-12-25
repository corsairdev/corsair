import { EventEmitter } from 'node:events';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { ownerrez } from './index';

afterEach(() => {
	jest.restoreAllMocks();
});

it('exchanges a code at the documented address, with the secret in the header', async () => {
	const config = ownerrez({ authType: 'oauth_2' }).oauthConfig!;
	expect(config).toMatchObject({
		authUrl: 'https://app.ownerrez.com/oauth/authorize',
		tokenUrl: 'https://api.ownerrez.com/oauth/access_token',
		requiresRegisteredRedirect: true,
	});
	const write = jest.fn();
	const request = jest.spyOn(
		require('node:https') as typeof import('node:https'),
		'request',
	);
	request.mockImplementation(((
		_options: object,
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
		// Only the parts of a request that core uses are here.
	}) as unknown as typeof import('node:https').request);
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
	});
	// Core gives the request as options.
	const { headers } = request.mock.calls[0]![0] as unknown as {
		headers: Record<string, string>;
	};
	expect(headers.Authorization).toBe(
		`Basic ${Buffer.from('client:private').toString('base64')}`,
	);
});

it('renews a refused token once and saves the new refresh token', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'ownerrez', 'default');
		const app = createCorsair({
			plugins: [ownerrez({ authType: 'oauth_2' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await app.keys.ownerrez.issue_new_dek();
		await app.keys.ownerrez.set_client_id('client');
		await app.keys.ownerrez.set_client_secret('private');
		await app.ownerrez.keys.issue_new_dek();
		await app.ownerrez.keys.set_access_token('old');
		await app.ownerrez.keys.set_refresh_token('first');
		const mock = jest
			.spyOn(globalThis, 'fetch')
			// Nothing else may reach the network.
			.mockRejectedValue(new Error('offline'))
			.mockResolvedValueOnce(new Response(null, { status: 401 }))
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'next',
					refresh_token: 'rotated',
					expires_in: 7200,
				}),
			)
			.mockResolvedValueOnce(
				Response.json({ email_address: 'sam@example.org' }),
			);
		await app.ownerrez.api.account.get({});
		expect(mock).toHaveBeenCalledTimes(3);
		expect(String(mock.mock.calls[1]![0])).toBe(
			'https://api.ownerrez.com/oauth/access_token',
		);
		const headers = new Headers(mock.mock.calls[2]![1]?.headers);
		expect(headers.get('Authorization')).toBe('Bearer next');
		expect(headers.get('User-Agent')).toBe('corsair-ownerrez');
		expect(await app.ownerrez.keys.get_refresh_token()).toBe('rotated');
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
		const plugin = ownerrez({ authType, key: 'ignored', email: 'ignored' });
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
		const { endpoints } = ownerrez({ authType: 'oauth_2' });
		// Only what the endpoint reads from its context.
		const ctx = {
			key: JSON.stringify({ token: 'old' }),
			_refreshAuth: renew,
		} as never;
		return id === 'second'
			? endpoints!.messages.send(ctx, { thread_id: 1, body: 'Hello' })
			: endpoints!.bookings.cancel(ctx, { id: 1 });
	};
	it('is renewed once, and only the refused change is sent again', async () => {
		for (const id of ['first', 'second'] as const) {
			const renew = jest.fn(async () => JSON.stringify({ token: 'new' }));
			mock
				.mockReset()
				.mockResolvedValueOnce(refused())
				.mockResolvedValueOnce(
					Response.json(id === 'first' ? { id: 1 } : { id: 1 }),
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
