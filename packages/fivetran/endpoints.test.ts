import { randomBytes } from 'node:crypto';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';

const second = 'account';

import { AuthMissingError, createCorsair } from 'corsair/core';
import { fivetran, fivetranEndpointSchemas } from './index';
import { smoke } from './smoke';

const key = 'fixture';
const plugin = fivetran({ api_key_id: second, key });
const {
	fivetran: { api },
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
		Object.keys(fivetranEndpointSchemas).sort(),
	));
it.each(cases)('$id checks wire format, risk and output', async (test) => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(test.response));
	await expect(invoke(test)).resolves.toEqual(test.response);
	expect(fetcher).toHaveBeenCalledTimes(1);
	const [url, init] = fetcher.mock.calls[0] ?? [];
	expect(url).toBe('https://api.fivetran.com' + test.path);
	expect(init).toMatchObject({
		method: test.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(init?.headers).toEqual({
		...{ Authorization: 'Basic YWNjb3VudDpmaXh0dXJl' },
		...(test.body ? { 'Content-Type': 'application/json' } : {}),
	});
	expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(test.body);
	expect(
		plugin.endpointMeta?.[test.id as keyof typeof fivetranEndpointSchemas]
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
						get_api_key_id: async () => second,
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
			fivetran: { api: client },
		} = createCorsair({
			plugins: [fivetran({ api_key_id: second, key: value })],
		});
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('a'.repeat(80000) + value, {
				status: 429,
				statusText: value,
				headers: { 'Retry-After': '7' },
			}),
		);
		const error = await client.groups
			.listAllGroups({ limit: 1 })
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

it.each([
	{ get_api_key: async () => 'stored' },
	{ get_api_key_id: async () => second },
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
		await createIntegrationAndAccount(db, 'fivetran');
		const app = createCorsair({
			plugins: [fivetran({ key: 'unused', api_key_id: second })],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.fivetran.keys.issue_new_dek();
		await app.fivetran.keys.set_api_key('stored');
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(reply(cases[0]!.response));
		await app.fivetran.api.groups.listAllGroups({ limit: 1 });
		expect(fetcher).toHaveBeenCalledWith(
			'https://api.fivetran.com/v1/groups?limit=1',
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

it('requires private link configuration and reserves the account log route', () => {
	expect(
		fivetranEndpointSchemas['privateLinks.createPrivateLink'].input.safeParse({
			body: {
				name: 'warehouse',
				region: 'AWS_US_EAST_1',
				service: 'DATABRICKS_AWS',
			},
		}).success,
	).toBe(false);
	expect(
		fivetranEndpointSchemas['externalLogging.deleteLogService'].input.safeParse(
			{ logId: 'account' },
		).success,
	).toBe(false);
});
it('strips receiver credentials from webhook details', async () => {
	const fixture = cases.find((v) => v.id === 'webhooks.webhookDetails')!;
	const response = fixture.response as { data: object };
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			...response,
			data: {
				...response.data,
				secret: 'hidden',
				headers: { Authorization: 'hidden' },
				auth: { bearer: 'hidden' },
			},
		}),
	);
	await expect(invoke(fixture)).resolves.toEqual(response);
});

it('keeps extension fields while removing nested credentials', async () => {
	const entry = cases.find((row) => row.id === 'account.getAccountInfo')!;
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

it.each([
	'transformationProjectDetails',
	'createTransformationProject',
	'modifyTransformationProject',
])('omits dbt environment assignments from %s', async (action) => {
	const entry = cases.find(
		(row) => row.id === `transformationProjects.${action}`,
	)!;
	const response = entry.response as { data: object };
	const project_config = { branch: 'main' };
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			...response,
			data: {
				...response.data,
				project_config: {
					...project_config,
					environment_vars: ['DBT_ENV_SECRET_TOKEN=private==', 'DBT_X=value'],
				},
			},
		}),
	);
	await expect(invoke(entry)).resolves.toEqual({
		...response,
		data: { ...response.data, project_config },
	});
});
