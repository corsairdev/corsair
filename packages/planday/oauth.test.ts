import { planday } from './index';

it('signs in at the documented address, for an app without a client secret', () => {
	expect(planday({ authType: 'oauth_2' }).oauthConfig).toMatchObject({
		authUrl: 'https://id.planday.com/connect/authorize',
		tokenUrl: 'https://id.planday.com/connect/token',
		pkce: true,
	});
});

afterEach(() => {
	jest.restoreAllMocks();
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
		const plugin = planday({ authType, key: 'ignored', appId: 'ignored' });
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
		const { endpoints } = planday({ authType: 'oauth_2' });
		// Only what the endpoint reads from its context.
		const ctx = {
			key: JSON.stringify({ token: 'old' }),
			_refreshAuth: renew,
		} as never;
		return id === 'second'
			? endpoints!.employees.invite(ctx, { employeeId: 1 })
			: endpoints!.shifts.delete(ctx, { shiftId: 1 });
	};
	it('is renewed once, and only the refused change is sent again', async () => {
		for (const id of ['first', 'second'] as const) {
			const renew = jest.fn(async () => JSON.stringify({ token: 'new' }));
			mock
				.mockReset()
				.mockResolvedValueOnce(refused())
				.mockResolvedValueOnce(
					Response.json(
						id === 'first' ? { message: 'deleted' } : { message: 'sent' },
					),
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
