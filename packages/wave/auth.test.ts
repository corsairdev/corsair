import { AuthMissingError } from 'corsair/core';
import { createWaveOperation, wave } from './index';

function account(authType?: 'api_key' | 'managed' | 'oauth_2') {
	const stored = {
		access: 'access',
		refresh: 'previous',
		expiresAt: String(Math.floor(Date.now() / 1000) + 3600),
	};
	return {
		stored,
		authType,
		tenantId: 'default',
		_refreshAuth: undefined as (() => Promise<string>) | undefined,
		hub: {
			apiUrl: 'https://hub.test',
			projectApiKey: 'test-project',
			signingSecret: 'test-secret',
		},
		keys: {
			get_api_key: async () => 'static',
			get_access_token: async () => stored.access,
			get_refresh_token: async () => stored.refresh,
			get_expires_at: async () => stored.expiresAt,
			set_access_token: async (value: string) => {
				stored.access = value;
			},
			set_refresh_token: async (value: string) => {
				stored.refresh = value;
			},
			set_expires_at: async (value: string) => {
				stored.expiresAt = value;
			},
			get_integration_credentials: async () => ({
				client_id: 'example',
				client_secret: 'test-secret',
			}),
		},
	};
}
afterEach(() => jest.restoreAllMocks());

const managed = wave({ authType: 'managed', key: 'manual' });

// Wave answers invalid_scope for the whole sign-in if one name is unknown:
// https://developer.waveapps.com/hc/en-us/articles/360032818132
it('asks only for scopes Wave documents, sending included', () => {
	const scopes = (wave().oauthConfig?.scopes ?? []).join(' ').split(' ');
	const documented =
		/^(?:(?:account|business|customer|estimate|invoice|product|sales_tax|vendor):(?:read|write)|(?:estimate|invoice):send|checkout:read|transaction:write|user:read)$/;
	expect(scopes.filter((scope) => !documented.test(scope))).toEqual([]);
	expect(scopes).toEqual(
		expect.arrayContaining([
			'sales_tax:read',
			'sales_tax:write',
			'invoice:send',
			'estimate:send',
		]),
	);
});

it('uses the managed token and never the Full Access Token', async () => {
	expect(
		await managed.keyBuilder!(account('managed') as never, 'endpoint'),
	).toBe('access');
	const empty = account('managed');
	empty.stored.access = '';
	empty.stored.refresh = '';
	for (const ctx of [{}, empty])
		await expect(
			managed.keyBuilder!(ctx as never, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
});

it('renews an expired managed token through Hub', async () => {
	const ctx = account('managed');
	ctx.stored.expiresAt = '1';
	const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json({
			access_token: 'next',
			refresh_token: 'rotated',
			token_type: 'Bearer',
			expires_in: 3600,
		}),
	);
	expect(await managed.keyBuilder!(ctx as never, 'endpoint')).toBe('next');
	expect(ctx.stored).toMatchObject({ access: 'next', refresh: 'rotated' });
	expect(String(fetchSpy.mock.calls[0]![0])).toBe(
		'https://hub.test/oauth/refresh',
	);
});

const refused = () =>
	Response.json({
		errors: [
			{ message: 'Unauthenticated', extensions: { code: 'UNAUTHENTICATED' } },
		],
	});

it('sends a refused mutation once more with a new token', async () => {
	const refresh = jest.fn<Promise<string>, []>().mockResolvedValue('next');
	const fetchSpy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(refused())
		.mockResolvedValueOnce(
			Response.json({
				data: { customerDelete: { didSucceed: true, inputErrors: null } },
			}),
		);
	await createWaveOperation('customers.delete')(
		{ key: 'ended', _refreshAuth: refresh } as never,
		{ input: { id: 'QnVzaW5lc3M6MTtDdXN0b21lcjox' } },
	);
	expect(refresh).toHaveBeenCalledTimes(1);
	expect(fetchSpy).toHaveBeenCalledTimes(2);
	expect(
		new Headers(fetchSpy.mock.calls[1]![1]?.headers).get('authorization'),
	).toBe('Bearer next');
});

it('leaves a refused read to core', async () => {
	const refresh = jest.fn<Promise<string>, []>();
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(refused());
	await expect(
		createWaveOperation('users.getCurrent')(
			{ key: 'ended', _refreshAuth: refresh } as never,
			{},
		),
	).rejects.toMatchObject({ status: 401 });
	expect(refresh).not.toHaveBeenCalled();
});
