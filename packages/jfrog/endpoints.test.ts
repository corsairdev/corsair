import { randomBytes } from 'node:crypto';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';

const second = 'https://instance.example.org';

import { AuthMissingError, createCorsair } from 'corsair/core';
import { jfrog, jfrogEndpointSchemas } from './index';
import { smoke } from './smoke';

const key = 'fixture';
const plugin = jfrog({ base_url: second, key });
const {
	jfrog: { api },
} = createCorsair({ plugins: [plugin] });
type Case = {
	id: string;
	path: string;
	method: string;
	args: object;
	body: object | null;
	response: object;
	risk: string;
};
const cases = require('./wire-cases.json') as Case[];
function invoke(test: Case) {
	const [group = '', action = ''] = test.id.split('.');
	const fn = (
		api as unknown as Record<
			string,
			Record<string, (args: object) => Promise<unknown>>
		>
	)[group]?.[action];
	if (!fn) throw new Error('Unknown operation');
	return fn(test.args);
}
function reply(value: object) {
	if (typeof value !== 'object') return Response.json(value);
	if ('httpStatus' in value)
		return new Response(null, { status: Number(value.httpStatus) });
	if ('text' in value && Object.keys(value).length === 1)
		return new Response(String(value.text));
	return Response.json(value);
}
it('covers every operation', () =>
	expect(cases.map((x) => x.id).sort()).toEqual(
		Object.keys(jfrogEndpointSchemas).sort(),
	));
it.each(cases)('$id checks wire format, risk and output', async (test) => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(test.response));
	await expect(invoke(test)).resolves.toEqual(test.response);
	expect(fetcher).toHaveBeenCalledTimes(1);
	const [url, init] = fetcher.mock.calls[0] ?? [];
	expect(url).toBe('https://instance.example.org' + test.path);
	expect(init).toMatchObject({
		method: test.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(init?.headers).toEqual({
		...{ Authorization: 'Bearer fixture' },
		...(test.body
			? {
					'Content-Type':
						typeof test.body === 'string' ? 'text/plain' : 'application/json',
				}
			: {}),
	});
	expect(
		typeof test.body === 'string'
			? init?.body
			: init?.body
				? JSON.parse(String(init.body))
				: null,
	).toEqual(test.body);
	expect(
		plugin.endpointMeta?.[test.id as keyof typeof jfrogEndpointSchemas]
			?.riskLevel,
	).toBe(test.risk);
});
it.each(cases)(
	'$id rejects malformed and empty successes without replay',
	async (test) => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null))
			.mockResolvedValueOnce(Response.json({ error: 'bad' }));
		await expect(invoke(test)).rejects.toThrow();
		await expect(invoke(test)).rejects.toThrow();
		expect(fetcher).toHaveBeenCalledTimes(2);
	},
);
it('exercises the live smoke through storage', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(cases[0]!.response));
	await smoke(key, second);
	expect(fetcher.mock.calls[0]?.[1]?.headers).toEqual({
		Authorization: 'Bearer fixture',
	});
});
for (const storage of [true, false]) {
	it.each([
		['default', true],
		['other', false],
		['default', undefined],
		['default', false],
	] as const)(
		'isolates %s explicit=%s with storage ' + storage,
		async (tenantId, hasExplicitAccount) => {
			const build = plugin.keyBuilder!;
			const ctx = {
				tenantId,
				...(hasExplicitAccount === undefined ? {} : { hasExplicitAccount }),
				keys: storage ? { get_api_key: async () => '' } : undefined,
			};
			const result = build(
				ctx as unknown as Parameters<typeof build>[0],
				'endpoint',
			);
			if (tenantId === 'default' && hasExplicitAccount === false)
				await expect(result).resolves.toBe(second + '\n' + key);
			else await expect(result).rejects.toBeInstanceOf(AuthMissingError);
		},
	);
}
it.each([true, false])(
	'prefers stored credentials with explicit=%s',
	async (hasExplicitAccount) => {
		const build = plugin.keyBuilder!;
		await expect(
			build(
				{
					tenantId: 'default',
					hasExplicitAccount,
					keys: {
						get_base_url: async () => second,
						get_api_key: async () => 'stored',
					},
				} as unknown as Parameters<typeof build>[0],
				'endpoint',
			),
		).resolves.toBe(second + '\nstored');
	},
);
it.each(['7234', '!@!!'])(
	'omits sensitive provider echoes for %s',
	async (value) => {
		const {
			jfrog: { api: client },
		} = createCorsair({ plugins: [jfrog({ base_url: second, key: value })] });
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('a'.repeat(80000) + value, {
				status: 429,
				statusText: value,
				headers: { 'Retry-After': '7' },
			}),
		);
		const error = await client.repositories
			.getRepositoriesByTypeAndProject({ offset: 1, limit: 1 })
			.catch((e: unknown) => e);
		expect(error).toMatchObject({ status: 429, retryAfter: 7000 });
		expect(JSON.stringify(error) + String(error)).not.toContain(value);
		expect(fetcher).toHaveBeenCalledTimes(1);
	},
);
it.each([302, 503, 0])(
	'never follows redirects or retries ambiguous writes (%i)',
	async (status) => {
		const fetcher = jest.spyOn(globalThis, 'fetch');
		if (status)
			fetcher.mockResolvedValueOnce(
				new Response(null, {
					status,
					headers: { Location: 'https://example.org' },
				}),
			);
		else fetcher.mockRejectedValueOnce(new Error('private'));
		await expect(invoke(cases.at(-1)!)).rejects.toThrow(/before resubmitting/);
		expect(fetcher).toHaveBeenCalledTimes(1);
	},
);
it('rejects unknown inputs without sending them', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	await expect(
		invoke({ ...cases[0]!, args: { ...cases[0]!.args, extra: '' } }),
	).rejects.toThrow();
	expect(fetcher).not.toHaveBeenCalled();
});
it.each(['../item', 'a/../b', 'a//b', '/path'])(
	'rejects unsafe artifact paths',
	async (itemPath) => {
		const get = cases.find((c) => c.id.endsWith('.getStorageItem'))!;
		const fetcher = jest.spyOn(globalThis, 'fetch');
		await expect(
			invoke({ ...get, args: { ...get.args, itemPath } }),
		).rejects.toThrow();
		expect(fetcher).not.toHaveBeenCalled();
	},
);

it.each([
	{ get_api_key: async () => 'stored' },
	{ get_base_url: async () => second },
])('isolates partial selected accounts', async (keys) => {
	const build = plugin.keyBuilder!;
	await expect(
		build(
			{
				keys,
				tenantId: 'default',
				hasExplicitAccount: true,
			} as unknown as Parameters<typeof build>[0],
			'endpoint',
		),
	).rejects.toBeInstanceOf(AuthMissingError);
});

it.each([
	'https://user:pw@example.org',
	'http://localhost',
	'https://example.org?x',
	'https://example.org/#secret',
])('blocks invalid endpoints %s', async (base_url) => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	const {
		jfrog: { api: client },
	} = createCorsair({ plugins: [jfrog({ key, base_url })] });
	await expect(
		client.repositories.getRepositoriesByTypeAndProject({
			offset: 1,
			limit: 1,
		}),
	).rejects.toThrow();
	expect(fetcher).not.toHaveBeenCalled();
});

it('keeps a stored key and resolves only missing default account fields from options', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'jfrog');
		const app = createCorsair({
			plugins: [jfrog({ key: 'unused', base_url: second })],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.jfrog.keys.issue_new_dek();
		await app.jfrog.keys.set_api_key('stored');
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(reply(cases[0]!.response));
		await app.jfrog.api.repositories.getRepositoriesByTypeAndProject({
			offset: 1,
			limit: 1,
		});
		expect(fetcher).toHaveBeenCalledWith(
			'https://instance.example.org/artifactory/api/repositories?offset=1&limit=1',
			expect.objectContaining({ headers: { Authorization: 'Bearer stored' } }),
		);
	} finally {
		cleanup();
	}
});

it('requires destructive approval for permanent deletion and background work', () => {
	for (const id of [
		'trashCan.emptyTrashCan',
		'systemOperations.optimizeSystemStorage',
		'metadataCalculation.calculateCargoRepositoryMetadata',
		'metadataCalculation.createDebianSnapshot',
	] as const)
		expect(plugin.endpointMeta?.[id]?.riskLevel).toBe('destructive');
});

it('checks the HTTP receipt status and cancels unused streams', async () => {
	const response = new Response('accepted', { status: 202 });
	const cancel = jest.spyOn(response.body!, 'cancel');
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response)
		.mockResolvedValueOnce(Response.json({ httpStatus: 202 }));
	await expect(api.trashCan.emptyTrashCan({})).resolves.toEqual({
		httpStatus: 202,
	});
	expect(cancel).toHaveBeenCalledTimes(1);
	await expect(api.trashCan.emptyTrashCan({})).rejects.toThrow();
});
it('validates storage modes and preserves statistics', async () => {
	const item = { repoKey: 'libs', itemPath: 'folder/file' };
	const stats = { uri: 'item', downloadCount: 12 };
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(stats));
	await expect(
		api.itemManagementAPIs.getStorageItem({ ...item, stats: true, list: true }),
	).rejects.toThrow();
	await expect(
		api.itemManagementAPIs.getStorageItem({ ...item, deep: 1 }),
	).rejects.toThrow();
	await expect(
		api.itemManagementAPIs.getStorageItem({ ...item, stats: true }),
	).resolves.toEqual(stats);
	expect(fetcher).toHaveBeenCalledTimes(1);
});
it('handles compact signed bundle formats as text on both routes', async () => {
	const text = 'header.payload.signature';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(text))
		.mockResolvedValueOnce(new Response(text));
	await expect(
		api.releaseBundlesV1.getReleaseBundleVersion({
			bundleName: 'bundle',
			bundleVersion: '1',
			format: 'jws',
		}),
	).resolves.toEqual({ text });
	await expect(
		api.releaseBundlesV1.getReleaseBundleV1VersionDetails({
			release_bundle_name: 'bundle',
			release_bundle_version: '1',
			format: 'jose',
		}),
	).resolves.toEqual({ text });
});

it('keeps extension fields while removing nested credentials', async () => {
	const entry = cases.find(
		(row) => row.id === 'repositories.checkIfRepositoryExists',
	)!;
	const extra = {
		region: 'west',
		client_secret: 'private',
		headers: { Authorization: 'private' },
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ ...entry.response, extra }));
	await expect(invoke(entry)).resolves.toEqual({
		...entry.response,
		extra: { region: 'west' },
	});
});
