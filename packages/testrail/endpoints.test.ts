import { randomBytes } from 'node:crypto';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';

const second = 'https://instance.example.org';

import { AuthMissingError, createCorsair } from 'corsair/core';
import { testrail, testrailEndpointSchemas } from './index';
import { smoke } from './smoke';

const key = 'fixture';
const plugin = testrail({ api_email: 'account', base_url: second, key });
const {
	testrail: { api },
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
	// Dynamic fixture IDs cannot express a single endpoint argument or result type.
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
		Object.keys(testrailEndpointSchemas).sort(),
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
		plugin.endpointMeta?.[test.id as keyof typeof testrailEndpointSchemas]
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
	await smoke(key, second, 'account');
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
			// The mock only provides the account fields read by the builder, not a full context.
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
				await expect(result).resolves.toBe(second + '\n' + key + '\naccount');
			else await expect(result).rejects.toBeInstanceOf(AuthMissingError);
		},
	);
}
it.each([true, false])(
	'prefers stored credentials with explicit=%s',
	async (hasExplicitAccount) => {
		// The mock only provides the account fields read by the builder, not a full context.
		const build = plugin.keyBuilder!;
		await expect(
			build(
				{
					tenantId: 'default',
					hasExplicitAccount,
					keys: {
						get_api_email: async () => 'account',
						get_base_url: async () => second,
						get_api_key: async () => 'stored',
					},
				} as unknown as Parameters<typeof build>[0],
				'endpoint',
			),
		).resolves.toBe(second + '\nstored\naccount');
	},
);
it.each(['7234', '!@!!'])(
	'omits sensitive provider echoes for %s',
	async (value) => {
		const {
			testrail: { api: client },
		} = createCorsair({
			plugins: [
				testrail({ api_email: 'account', base_url: second, key: value }),
			],
		});
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('a'.repeat(80000) + value, {
				status: 429,
				statusText: value,
				headers: { 'Retry-After': '7' },
			}),
		);
		const error = await client.projects
			.getProjects({ limit: 1, offset: 1 })
			// Rejections can be any value. Assert their shape below.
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
	{ get_base_url: async () => second },
])('isolates partial selected accounts', async (keys) => {
	// The mock only provides the account fields read by the builder, not a full context.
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
		testrail: { api: client },
	} = createCorsair({
		plugins: [testrail({ api_email: 'account', key, base_url })],
	});
	await expect(
		client.projects.getProjects({ limit: 1, offset: 1 }),
	).rejects.toThrow();
	expect(fetcher).not.toHaveBeenCalled();
});

it('keeps a stored key and resolves only missing default account fields from options', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'testrail');
		const app = createCorsair({
			plugins: [
				testrail({ key: 'unused', base_url: second, api_email: 'account' }),
			],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.testrail.keys.issue_new_dek();
		await app.testrail.keys.set_api_key('stored');
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(reply(cases[0]!.response));
		await app.testrail.api.projects.getProjects({ limit: 1, offset: 1 });
		expect(fetcher).toHaveBeenCalledWith(
			'https://instance.example.org/index.php?/api/v2/get_projects&limit=1&offset=1',
			expect.objectContaining({
				headers: {
					Authorization:
						'Basic ' + Buffer.from('account:stored').toString('base64'),
				},
			}),
		);
	} finally {
		cleanup();
	}
});

it('rejects invalid status and plan entry identifiers before transport', () => {
	const edit = testrailEndpointSchemas['results.editResult'].input;
	for (const status_id of [true, 1.5])
		expect(edit.safeParse({ result_id: 1, body: { status_id } }).success).toBe(
			false,
		);
	expect(
		testrailEndpointSchemas[
			'attachments.getAttachmentsForPlanEntry'
		].input.safeParse({ plan_id: 1, entry_id: '../other' }).success,
	).toBe(false);
	expect(
		testrailEndpointSchemas['cases.addCases'].input.safeParse({
			section_id: 1,
			body: { cases: [{}] },
		}).success,
	).toBe(false);
});

it.each([
	[
		'cases.getCasesCount',
		{ suite_id: 2, priority_id: [1, 2] },
		'suite_id=2&priority_id=1%2C2',
	],
	['bDDs.getBddsCount', { refs: 'APP-7' }, 'refs=APP-7'],
] as const)(
	'%s forwards filters and accepts zero',
	async (id, filters, query) => {
		const test = cases.find((t) => t.id === id)!;
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ count: 0 }));
		await expect(
			invoke({ ...test, args: { ...test.args, ...filters } }),
		).resolves.toEqual({ count: 0 });
		expect(fetcher.mock.calls[0]?.[0]).toBe(second + test.path + '&' + query);
	},
);
it.each(['cases.getCasesCount', 'bDDs.getBddsCount', 'results.updateResults'])(
	'%s rejects error envelopes with details',
	async (id) => {
		const test = cases.find((t) => t.id === id)!;
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ error: 'failure', detail: 'other' }),
			);
		await expect(invoke(test)).rejects.toThrow('Unexpected TestRail response');
	},
);
