import { randomBytes } from 'node:crypto';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';

const second = 'https://app.workato.com';

import { AuthMissingError, createCorsair } from 'corsair/core';
import { workato, workatoEndpointSchemas } from './index';
import { smoke } from './smoke';

const key = 'fixture';
const plugin = workato({ base_url: second, key });
const {
	workato: { api },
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
	return 'audioBase64' in value
		? new Response(Buffer.from(String(value.audioBase64), 'base64'))
		: Response.json(value);
}
it('covers every operation', () =>
	expect(cases.map((x) => x.id).sort()).toEqual(
		Object.keys(workatoEndpointSchemas).sort(),
	));
it.each(cases)('$id checks wire format, risk and output', async (test) => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			test.id === 'tagAssignments.manageTagAssignments'
				? new Response(null)
				: reply(test.response),
		);
	await expect(invoke(test)).resolves.toEqual(test.response);
	expect(fetcher).toHaveBeenCalledTimes(1);
	const [url, init] = fetcher.mock.calls[0] ?? [];
	expect(url).toBe('https://app.workato.com' + test.path);
	expect(init).toMatchObject({
		method: test.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(init?.headers).toEqual({
		...{ Authorization: 'Bearer fixture' },
		...(test.body ? { 'Content-Type': 'application/json' } : {}),
	});
	expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(test.body);
	expect(
		plugin.endpointMeta?.[test.id as keyof typeof workatoEndpointSchemas]
			?.riskLevel,
	).toBe(test.risk);
});
it.each(cases)(
	'$id rejects malformed and undocumented empty successes without replay',
	async (test) => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response(null, {
					status: test.id === 'tagAssignments.manageTagAssignments' ? 202 : 200,
				}),
			)
			.mockResolvedValueOnce(
				Response.json(
					test.id === 'accountProperties.listPropertiesByPrefix'
						? { bad: 1 }
						: { error: 'bad' },
				),
			);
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
			workato: { api: client },
		} = createCorsair({ plugins: [workato({ base_url: second, key: value })] });
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('a'.repeat(80000) + value, {
				status: 429,
				statusText: value,
				headers: { 'Retry-After': '7' },
			}),
		);
		const error = await client.users.getDetails({}).catch((e: unknown) => e);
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
	'https://example.org',
])('blocks invalid endpoints %s', async (base_url) => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	const {
		workato: { api: client },
	} = createCorsair({ plugins: [workato({ key, base_url })] });
	await expect(client.users.getDetails({})).rejects.toThrow();
	expect(fetcher).not.toHaveBeenCalled();
});

it('keeps a stored key and resolves only missing default account fields from options', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'workato');
		const app = createCorsair({
			plugins: [workato({ key: 'unused', base_url: second })],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.workato.keys.issue_new_dek();
		await app.workato.keys.set_api_key('stored');
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(reply(cases[0]!.response));
		await app.workato.api.users.getDetails({});
		expect(fetcher).toHaveBeenCalledWith(
			'https://app.workato.com/api/users/me',
			expect.objectContaining({ headers: { Authorization: 'Bearer stored' } }),
		);
	} finally {
		cleanup();
	}
});

it('accepts a zero-byte tag assignment response stream', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(''));
	await expect(
		api.tagAssignments.manageTagAssignments({
			body: { recipe_ids: [1], add_tags: ['priority'] },
		}),
	).resolves.toEqual({ accepted: true });
});
it('requires nonempty lookup criteria and excludes unsupported transports', () => {
	const input = workatoEndpointSchemas['lookupTables.lookupARow'].input;
	for (const by of [undefined, {}, { '': 'value' }])
		expect(input.safeParse({ lookup_table_id: 1, by }).success).toBe(false);
	expect(
		workatoEndpointSchemas['insights.executeInsightsSQLQuery'].input.safeParse({
			body: { sql: 'SELECT 1', output_format: 'csv' },
		}).success,
	).toBe(false);
	expect(Object.keys(workatoEndpointSchemas)).not.toContain(
		'xchange.importANewPackageFromAZip',
	);
});

it('keeps extension fields while removing nested credentials', async () => {
	const entry = cases.find((row) => row.id === 'users.getDetails')!;
	const extra = {
		region: 'west',
		auth_link: 'https://example.org/auth/private',
		mcp_url: 'https://example.org/?token=private',
		download_url: 'https://example.org/?X-Amz-Signature=private',
		invitation_url: 'https://example.org/invite/private',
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

it('strips JWT and OAuth client secrets from access profiles', async () => {
	const profile = { id: 1, name: 'service', active: true };
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json([
			{
				...profile,
				jwt_secret: 'signing-secret',
				oauth_client_secret: 'oauth-secret',
			},
		]),
	);
	await expect(api.apiPlatform.listAccessProfiles({})).resolves.toEqual([
		profile,
	]);
});
