import { z } from 'zod';
import * as rateLimit from '../async-core/rate-limit';
import { buildCorsairClient } from '../core/client';
import type { CorsairPlugin } from '../core/plugins';
import { request } from '../http';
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

	it('runs the read even if a normal before hook would skip it', async () => {
		const { plugin, read } = fixture();
		const before = jest.fn(async () => ({
			ctx: {},
			args: {},
			continue: false as const,
		}));
		const after = jest.fn();
		const check = { ...plugin };
		Object.assign(check, { hooks: { sources: { list: { before, after } } } });
		read.mockRejectedValueOnce(new Error('provider refused'));
		await expect(
			runCredentialCheck(check, {
				credentials: { api_key: 'submitted' },
				op: 'sources.list',
			}),
		).rejects.toThrow('provider refused');
		expect(read).toHaveBeenCalledTimes(1);
		expect(before).not.toHaveBeenCalled();
		expect(after).not.toHaveBeenCalled();
	});

	it('reports an HTTP rate limit immediately while normal requests retain their retry policy', async () => {
		const { plugin, read } = fixture();
		const config = {
			BASE: 'https://example.invalid',
			VERSION: '1',
			WITH_CREDENTIALS: false,
			CREDENTIALS: 'omit' as const,
		};
		const sleep = jest.spyOn(rateLimit, 'sleep').mockResolvedValue(undefined);
		let checks = 0;
		let regular = 0;
		const send = jest.spyOn(global, 'fetch').mockImplementation(async (url) => {
			if (String(url).endsWith('/check')) checks++;
			else if (++regular > 1) return Response.json({ ok: true });
			return Response.json(
				{ message: 'slow down' },
				{ status: 429, headers: { 'Retry-After': '86400' } },
			);
		});
		try {
			read.mockImplementation(async () =>
				request(config, { method: 'GET', url: '/check' }),
			);
			await Promise.all([
				expect(
					runCredentialCheck(plugin, {
						credentials: { api_key: 'submitted' },
						op: 'sources.list',
					}),
				).rejects.toMatchObject({ status: 429, retryAfter: 86400000 }),
				expect(
					Promise.resolve(request(config, { method: 'GET', url: '/regular' })),
				).resolves.toEqual({ ok: true }),
			]);
			expect(checks).toBe(1);
			expect(regular).toBe(2);
			expect(sleep).toHaveBeenCalledTimes(1);
		} finally {
			send.mockRestore();
			sleep.mockRestore();
		}
	});

	it('discards entity upserts only for the isolated check', async () => {
		const { plugin, read } = fixture();
		const configured = {
			...plugin,
			schema: {
				version: '1',
				entities: { projects: z.object({ id: z.string() }) },
			},
		};
		read.mockImplementation(async (ctx) => {
			const entity = await ctx.db.projects.upsertByEntityId('project', {
				id: 'project',
			});
			expect(entity).toMatchObject({
				account_id: await ctx.$getAccountId(),
				entity_id: 'project',
				data: { id: 'project' },
			});
			return ctx.db.projects.findByEntityId('project');
		});
		await expect(
			runCredentialCheck(configured, {
				credentials: { api_key: 'submitted' },
				op: 'sources.list',
			}),
		).resolves.toBeUndefined();
		await expect(read.mock.results[0]!.value).resolves.toBeNull();
		const normal = buildCorsairClient(
			[{ id: plugin.id, schema: configured.schema }],
			{ database: undefined, tenantId: 'default', kek: undefined },
		);
		await expect(
			normal.newsapi.db.projects.upsertByEntityId('project', { id: 'project' }),
		).rejects.toThrow('Database not configured');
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
