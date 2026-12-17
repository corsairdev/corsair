import { randomBytes } from 'node:crypto';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';

const second = 'account';

import { AuthMissingError, createCorsair } from 'corsair/core';
import { descope, descopeEndpointSchemas } from './index';
import { smoke } from './smoke';

const key = 'fixture';
const plugin = descope({ project_id: second, key });
const {
	descope: { api },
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
// Dynamic fixture IDs erase the method signature. Each endpoint validates its fixture.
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
		Object.keys(descopeEndpointSchemas).sort(),
	));
it.each(cases)('$id checks wire format, risk and output', async (test) => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(test.response));
	await expect(invoke(test)).resolves.toEqual(test.response);
	expect(fetcher).toHaveBeenCalledTimes(1);
	const [url, init] = fetcher.mock.calls[0] ?? [];
	expect(url).toBe('https://api.descope.com' + test.path);
	expect(init).toMatchObject({
		method: test.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(init?.headers).toEqual({
		...{ Authorization: 'Bearer account:fixture' },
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
		plugin.endpointMeta?.[test.id as keyof typeof descopeEndpointSchemas]
			?.riskLevel,
	).toBe(test.risk);
});
it.each(cases)(
	'$id rejects malformed and undocumented empty successes without replay',
	async (test) => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response('httpStatus' in test.response ? 'unexpected' : null),
			)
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
		Authorization: 'Bearer account:fixture',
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
			// The credential tests supply only the context fields used by the key builder.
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
		// The credential tests supply only the context fields used by the key builder.
		const build = plugin.keyBuilder!;
		await expect(
			build(
				{
					tenantId: 'default',
					hasExplicitAccount,
					keys: {
						get_project_id: async () => second,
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
			descope: { api: client },
		} = createCorsair({
			plugins: [descope({ project_id: second, key: value })],
		});
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('a'.repeat(80000) + value, {
				status: 429,
				statusText: value,
				headers: { 'Retry-After': '7' },
			}),
		);
		// A rejected request can throw a non-Error value.
		const error = await client.role.loadAllRoles({}).catch((e: unknown) => e);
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
it('omits operations that return newly issued credentials', () => {
	expect(Object.keys(descopeEndpointSchemas)).not.toContain(
		'sso.rotateSSOApplicationSecret',
	);
});
it('strips secret fields from roles and the envelope', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			roles: [
				{
					name: 'reader',
					clientSecret: 'private',
					cleartext: 'private',
					signingKey: 'private',
				},
			],
			apiKey: 'private',
		}),
	);
	await expect(invoke(cases[0]!)).resolves.toEqual({
		roles: [{ name: 'reader' }],
	});
});

it.each([
	{ get_api_key: async () => 'stored' },
	{ get_project_id: async () => second },
])('isolates partial selected accounts', async (keys) => {
	// The credential tests supply only the context fields used by the key builder.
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

it('keeps a stored key and resolves only missing default account fields from options', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'descope');
		const app = createCorsair({
			plugins: [descope({ key: 'unused', project_id: second })],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.descope.keys.issue_new_dek();
		await app.descope.keys.set_api_key('stored');
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(reply(cases[0]!.response));
		await app.descope.api.role.loadAllRoles({});
		expect(fetcher).toHaveBeenCalledWith(
			'https://api.descope.com/v1/mgmt/role/all',
			expect.objectContaining({
				headers: { Authorization: 'Bearer ' + second + ':stored' },
			}),
		);
	} finally {
		cleanup();
	}
});

it.each([
	'company.getCompanyAuditConnector',
	'company.loadAllCompanyAuditConnectors',
	'company.updateCompanyAuditConnector',
	'company.createCompanyAuditConnector',
])('%s omits receiver credentials', async (id) => {
	const fixture = cases.find((v) => v.id === id)!;
	const connector = {
		name: 'audit',
		type: 'webhook',
		status: 'enabled',
		region: 'west',
	};
	const raw = {
		...connector,
		headers: { Authorization: 'private' },
		configuration: {
			headers: { Authorization: 'private', 'X-Custom': 'private' },
			signingSecret: 'private',
		},
	};
	const list = id === 'company.loadAllCompanyAuditConnectors';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(list ? { connectors: [raw] } : raw));
	await expect(invoke(fixture)).resolves.toEqual(
		list ? { connectors: [connector] } : connector,
	);
});

it('excludes password import fields from user creation', () => {
	const input = descopeEndpointSchemas['user.createUser'].input;
	for (const field of [
		{ password: 'fixture' },
		{ hashedPassword: { bcrypt: { hash: 'fixture' } } },
	]) {
		expect(
			input.safeParse({ body: { loginId: 'sample', ...field } }).success,
		).toBe(false);
	}
});

it.each(['user.searchUsers', 'user.updateUser'])(
	'%s sends null attributes and accepts typed attribute values',
	async (id) => {
		const entry = cases.find((row) => row.id === id)!;
		const customAttributes = {
			department: null,
			remote: true,
			level: 3,
			teams: ['support'],
			token2: 'business-field',
		};
		const user = { customAttributes, userTenants: [{ customAttributes }] };
		const response = id === 'user.searchUsers' ? { users: [user] } : { user };
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(response));
		const body = { loginId: 'member', customAttributes };
		await expect(invoke({ ...entry, args: { body } })).resolves.toEqual(
			response,
		);
		expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body))).toEqual(body);
	},
);
it('excludes TOTP migration seeds from batch user creation', () => {
	const input = descopeEndpointSchemas['user.createUsers'].input;
	expect(
		input.safeParse({ body: { users: [{ loginId: 'member' }] } }).success,
	).toBe(true);
	expect(
		input.safeParse({
			body: { users: [{ loginId: 'member', seed: 'private' }] },
		}).success,
	).toBe(false);
});

it('strips proxy, fixed sign-in and migration secrets from project settings', async () => {
	const entry = cases.find((row) => row.id === 'project.getProjectSettings')!;
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			...entry.response,
			trustedProxySecret: 'proxy-secret',
			testUserFixedAuthToken: 'fixed-code',
			sessionMigration: { apiToken: 'migration-token', enabled: true },
		}),
	);
	await expect(invoke(entry)).resolves.toEqual({
		...entry.response,
		sessionMigration: { enabled: true },
	});
});
