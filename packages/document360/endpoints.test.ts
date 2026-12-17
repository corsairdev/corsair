import { AuthMissingError, createCorsair } from 'corsair/core';
import { document360, document360EndpointSchemas } from './index';
import { smoke } from './smoke';

const values = { key: 'fixture', region: 'global' };
const plugin = document360(values);
const {
	document360: { api },
} = createCorsair({ plugins: [plugin] });
type Case = {
	id: string;
	path: string;
	method: string;
	args: object;
	body: unknown;
	response: unknown;
	encoding?: string;
	headers?: object;
	empty?: number;
	download?: boolean;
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
function reply(value: unknown, test?: Case) {
	if (test?.empty) return new Response(null, { status: test.empty });
	if (test?.download) return new Response('col1,col2');
	return Response.json(value);
}
it('covers every operation', () =>
	expect(cases.map((x) => x.id).sort()).toEqual(
		Object.keys(document360EndpointSchemas).sort(),
	));
it.each(cases)('$id checks wire format, risk and output', async (test) => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(test.response, test));
	await expect(invoke(test)).resolves.toEqual(test.response);
	expect(fetcher).toHaveBeenCalledTimes(1);
	const [url, init] = fetcher.mock.calls[0] ?? [];
	expect(url).toBe('https://apihub.document360.io' + test.path);
	expect(init).toMatchObject({
		method: test.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(init?.headers).toEqual({
		...{ api_token: 'fixture' },
		...test.headers,
		...(test.encoding === 'form'
			? { 'Content-Type': 'application/x-www-form-urlencoded' }
			: test.body && test.encoding !== 'multipart'
				? { 'Content-Type': 'application/json' }
				: {}),
	});
	if (test.encoding === 'multipart') {
		const actual: Record<string, string> = {};
		for (const [n, v] of (init?.body as FormData).entries())
			actual[n] = typeof v === 'string' ? v : await v.text();
		expect(actual).toEqual(test.body);
	} else if (test.encoding === 'form')
		expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual(
			test.body,
		);
	else
		expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(
			test.body,
		);
	expect(
		plugin.endpointMeta?.[test.id as keyof typeof document360EndpointSchemas]
			?.riskLevel,
	).toBe(test.risk);
});
it.each(cases.filter((x) => x.empty !== 200))(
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
		.mockResolvedValueOnce(reply(cases[0]!.response, cases[0]));
	await smoke(values);
	expect(fetcher.mock.calls.at(-1)?.[0]).toBe(
		'https://apihub.document360.io' + cases[0]!.path,
	);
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
				await expect(result).resolves.toBe(JSON.stringify(values));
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
						get_api_key: async () => 'stored',
						get_region: async () => values.region,
					},
				} as unknown as Parameters<typeof build>[0],
				'endpoint',
			),
		).resolves.toBe(JSON.stringify({ ...values, key: 'stored' }));
	},
);
it.each(['7234', '!@!!'])(
	'omits sensitive provider echoes for %s',
	async (value) => {
		const {
			document360: { api: client },
		} = createCorsair({ plugins: [document360({ ...values, key: value })] });
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('a'.repeat(80000) + value, {
				status: 429,
				statusText: value,
				headers: { 'Retry-After': '7' },
			}),
		);
		const error = await client.teams
			.getAllTeamAccounts({ query: { skip: 1, take: 1 } })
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
		await expect(
			invoke(cases.find((c) => c.id === 'articles.createArticle')!),
		).rejects.toThrow(/before resubmitting/);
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

it('fails closed on partial storage', async () => {
	const build = plugin.keyBuilder!;
	await expect(
		build(
			{
				tenantId: 'default',
				hasExplicitAccount: true,
				keys: { get_api_key: async () => 'stored' },
			} as unknown as Parameters<typeof build>[0],
			'endpoint',
		),
	).rejects.toBeInstanceOf(AuthMissingError);
});

it('uses saved credentials and fills missing default fields from options on the wire', async () => {
	const build = plugin.keyBuilder!;
	const resolved = await build(
		{
			tenantId: 'default',
			hasExplicitAccount: false,
			keys: { get_api_key: async () => 'saved', get_region: async () => null },
		} as unknown as Parameters<typeof build>[0],
		'endpoint',
	);
	expect(JSON.parse(resolved)).toEqual({ ...values, key: 'saved' });
	const spy = jest.spyOn(globalThis, 'fetch');

	spy.mockResolvedValueOnce(reply(cases[0]!.response, cases[0]));
	const send = plugin.endpoints!.teams.getAllTeamAccounts;
	await send({ key: resolved } as Parameters<typeof send>[0], {
		query: { skip: 1, take: 1 },
	});
	expect(spy.mock.calls.at(-1)?.[0]).toBe(
		'https://apihub.document360.io/v2/Teams?skip=1&take=1',
	);
});

it.each([
	['eu', 'apihub.document360.io'],
	['us', 'apihub.us.document360.io'],
])('routes %s to %s', async (region, host) => {
	const client = createCorsair({
		plugins: [document360({ ...values, region })],
	});
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(cases[0]!.response));
	await client.document360.api.teams.getAllTeamAccounts({
		query: { skip: 1, take: 1 },
	});
	expect(spy.mock.calls[0]?.[0]).toBe(
		'https://' + host + '/v2/Teams?skip=1&take=1',
	);
});

it.each([
	['readers.updateReader', 'associated_reader_groups'],
	['teams.editUserGroups', 'associated_groups'],
] as const)('allows %s to clear the last group', async (id, field) => {
	const c = cases.find((item) => item.id === id)!;
	const body = { ...(c.args as { body: object }).body, [field]: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(c.response));
	await expect(invoke({ ...c, args: { ...c.args, body } })).resolves.toEqual(
		c.response,
	);
	expect(JSON.parse(String(wire.mock.calls[0]?.[1]?.body))).toEqual(body);
});
it('preserves Drive filenames and accepts unnamed base64 files in the same upload', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ success: true, data: [] }));
	await api.drive.addFiles({
		query: { DriveFolderId: 'folder', UserId: 'user' },
		body: { files: [{ filename: 'report.csv', base64: 'dGVzdA==' }, 'YQ=='] },
	});
	const form = wire.mock.calls[0]?.[1]?.body as FormData;
	const files = form.getAll('files') as File[];
	expect(files.map((file) => file.name)).toEqual(['report.csv', 'file-1']);
	expect(await Promise.all(files.map((file) => file.text()))).toEqual([
		'test',
		'a',
	]);
});
