import type { CorsairPlugin } from '../core/plugins';
import { runCredentialCheck } from '../hub';

function fixture(authType = 'api_key') {
	const read = jest.fn(async (ctx, args) => {
		const { keys } = ctx;
		const region = await keys.get_region();
		await keys.set_region('changed');
		return { key: ctx.key, region, args, database: ctx.database };
	});
	const write = jest.fn();
	const plugin = {
		id: 'newsapi',
		options: { authType },
		authConfig: { [authType]: { account: ['region', 'client_secret'] } },
		keyBuilder: async ({ keys }) => {
			const getters: Record<string, () => Promise<string | null>> = keys;
			return (
				(await getters['get_' + authType]!()) ??
				(await getters.get_client_secret!()) ??
				''
			);
		},
		endpoints: { sources: { list: read, delete: write, other: write } },
		endpointMeta: {
			'sources.list': { riskLevel: 'read' },
			'sources.delete': { riskLevel: 'write' },
		},
	} satisfies CorsairPlugin;
	return { plugin, read, write };
}

describe('runCredentialCheck', () => {
	it.each(['api_key', 'bot_token', 'client_secret'])(
		'uses %s without a database and discards the provider response',
		async (field) => {
			const { plugin, read } = fixture(
				field === 'bot_token' ? field : 'api_key',
			);
			const credentials = { [field]: '  submitted ', region: ' eu ' };
			const args = { limit: 1 };
			await expect(
				runCredentialCheck(plugin, { credentials, op: 'sources.list', args }),
			).resolves.toBeUndefined();
			expect(read).toHaveBeenCalledTimes(1);
			await expect(read.mock.results[0]!.value).resolves.toEqual({
				key: 'submitted',
				region: 'eu',
				args,
				database: undefined,
			});
			expect(credentials.region).toBe(' eu ');
		},
	);

	it('checks the declared fields of a statically known plugin', async () => {
		const { plugin, read } = fixture();
		const configured = {
			...plugin,
			authConfig: { api_key: { account: ['region'] as const } },
		};
		await expect(
			runCredentialCheck(configured, {
				// @ts-expect-error The field is absent from this plugin's authConfig.
				credentials: { api_key: 'key', regoin: 'eu' },
				op: 'sources.list',
			}),
		).rejects.toThrow(/Unknown credential field/);
		expect(read).not.toHaveBeenCalled();
	});

	it('isolates simultaneous checks and leaves the configured plugin unchanged', async () => {
		const { plugin, read } = fixture();
		const values = ['first', 'second'];
		await Promise.all(
			values.map((api_key) =>
				runCredentialCheck(plugin, {
					credentials: { api_key, region: api_key },
					op: 'sources.list',
				}),
			),
		);
		const seen = await Promise.all(read.mock.results.map((r) => r.value));
		expect(seen).toEqual(
			values.map((key) => ({
				key,
				region: key,
				args: {},
				database: undefined,
			})),
		);
		expect(plugin.options).toEqual({ authType: 'api_key' });
	});

	it('rejects writes, unknown risk, inherited operations and undeclared fields before calling the provider', async () => {
		const { plugin, read, write } = fixture();
		const credentials = { api_key: 'submitted' };
		for (const op of [
			'sources.delete',
			'sources.other',
			'sources.constructor',
			'toString',
		]) {
			await expect(
				runCredentialCheck(plugin, { credentials, op }),
			).rejects.toThrow();
		}
		const invalidFields: Record<string, string>[] = [
			{ unexpected: 'value' },
			{ api_key: ' ' },
			{},
		];
		for (const invalid of invalidFields) {
			await expect(
				runCredentialCheck(plugin, {
					credentials: invalid,
					op: 'sources.list',
				}),
			).rejects.toThrow();
		}
		expect(read).not.toHaveBeenCalled();
		expect(write).not.toHaveBeenCalled();
	});

	it.each(['managed', 'oauth_2', 'managed_pricing'])(
		'refuses %s credentials',
		async (type) => {
			const { plugin, read } = fixture(type);
			await expect(
				runCredentialCheck(plugin, {
					credentials: { api_key: 'submitted' },
					op: 'sources.list',
				}),
			).rejects.toThrow();
			expect(read).not.toHaveBeenCalled();
		},
	);

	it('propagates a refusal without logging or retrying it', async () => {
		const { plugin, read } = fixture();
		const handler = jest.fn(async () => ({ maxRetries: 1 }));
		const error = new Error('provider rejected credentials');
		read.mockRejectedValue(error);
		await expect(
			runCredentialCheck(
				{
					...plugin,
					errorHandlers: { DEFAULT: { match: () => true, handler } },
				},
				{ credentials: { api_key: 'submitted' }, op: 'sources.list' },
			),
		).rejects.toBe(error);
		expect(handler).not.toHaveBeenCalled();
		expect(read).toHaveBeenCalledTimes(1);
	});
});
