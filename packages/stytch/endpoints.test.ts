import { randomBytes } from 'node:crypto';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';

const second = 'account';

import { AuthMissingError, createCorsair } from 'corsair/core';
import { stytch, stytchEndpointSchemas } from './index';
import { smoke } from './smoke';

const key = 'fixture';
const plugin = stytch({ project_id: second, key });
const {
	stytch: { api },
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
		Object.keys(stytchEndpointSchemas).sort(),
	));
it.each(cases)('$id checks wire format, risk and output', async (test) => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(test.response));
	await expect(invoke(test)).resolves.toEqual(test.response);
	expect(fetcher).toHaveBeenCalledTimes(1);
	const [url, init] = fetcher.mock.calls[0] ?? [];
	expect(url).toBe('https://test.stytch.com' + test.path);
	expect(init).toMatchObject({
		method: test.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(init?.headers).toEqual({
		...{ Authorization: 'Basic YWNjb3VudDpmaXh0dXJl' },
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
		plugin.endpointMeta?.[test.id as keyof typeof stytchEndpointSchemas]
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
		Authorization: 'Basic YWNjb3VudDpmaXh0dXJl',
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
			stytch: { api: client },
		} = createCorsair({
			plugins: [stytch({ project_id: second, key: value })],
		});
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('a'.repeat(80000) + value, {
				status: 429,
				statusText: value,
				headers: { 'Retry-After': '7' },
			}),
		);
		const error = await client.debug.whoami({}).catch((e: unknown) => e);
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
it('drops secret fields and selects the live origin from the stored project prefix', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			...cases[0]!.response,
			client_secret: 'private',
			signing_key: 'private',
			trusted_metadata: { private: 'omit' },
			untrusted_metadata: { private: 'omit' },
			metadata: {
				password: 'private',
				locale: 'en',
				users: [
					{ trusted_metadata: {}, untrusted_metadata: {}, name: 'Example' },
				],
			},
		}),
	);
	const client = createCorsair({
		plugins: [stytch({ key, project_id: 'project-live-example' })],
	});
	await expect(client.stytch.api.debug.whoami({})).resolves.toEqual({
		...cases[0]!.response,
		metadata: { locale: 'en', users: [{ name: 'Example' }] },
	});
	expect(fetcher.mock.calls[0]?.[0]).toBe(
		'https://api.stytch.com/v1/debug/whoami',
	);
});

it.each([
	{ get_api_key: async () => 'stored' },
	{ get_project_id: async () => second },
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

it('keeps a stored key and resolves only missing default account fields from options', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'stytch');
		const app = createCorsair({
			plugins: [stytch({ key: 'unused', project_id: second })],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.stytch.keys.issue_new_dek();
		await app.stytch.keys.set_api_key('stored');
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(reply(cases[0]!.response));
		await app.stytch.api.debug.whoami({});
		expect(fetcher).toHaveBeenCalledWith(
			'https://test.stytch.com/v1/debug/whoami',
			expect.objectContaining({
				headers: {
					Authorization:
						'Basic ' + Buffer.from(second + ':stored').toString('base64'),
				},
			}),
		);
	} finally {
		cleanup();
	}
});

it('requires a member selector and encodes an email lookup', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			reply(cases.find((t) => t.id === 'members.get')!.response),
		);
	await expect(api.members.get({ organization_id: 'org' })).rejects.toThrow(
		'Invalid Stytch input',
	);
	await api.members.get({
		organization_id: 'org',
		email_address: 'user@example.org',
	});
	expect(fetcher).toHaveBeenCalledTimes(1);
	expect(fetcher.mock.calls[0]?.[0]).toBe(
		'https://test.stytch.com/v1/b2b/organizations/org/member?email_address=user%40example.org',
	);
});
