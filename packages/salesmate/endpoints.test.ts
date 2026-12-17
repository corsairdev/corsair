import { AuthMissingError, createCorsair } from 'corsair/core';
import { salesmate, salesmateEndpointSchemas } from './index';
import { smoke } from './smoke';

const values = { key: 'fixture', linkName: 'acme', sessionToken: 'session' };
const plugin = salesmate(values);
const {
	salesmate: { api },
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
		Object.keys(salesmateEndpointSchemas).sort(),
	));
it.each(cases)('$id checks wire format, risk and output', async (test) => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(test.response, test));
	await expect(invoke(test)).resolves.toEqual(test.response);
	expect(fetcher).toHaveBeenCalledTimes(1);
	const [url, init] = fetcher.mock.calls[0] ?? [];
	expect(url).toBe('https://acme.salesmate.io' + test.path);
	expect(init).toMatchObject({
		method: test.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(init?.headers).toEqual({
		...{},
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
		plugin.endpointMeta?.[test.id as keyof typeof salesmateEndpointSchemas]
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
		'https://acme.salesmate.io' + cases[0]!.path,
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
						get_link_name: async () => values.linkName,
						get_session_token: async () => values.sessionToken,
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
			salesmate: { api: client },
		} = createCorsair({ plugins: [salesmate({ ...values, key: value })] });
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('a'.repeat(80000) + value, {
				status: 429,
				statusText: value,
				headers: { 'Retry-After': '7' },
			}),
		);
		const error = await client.user
			.getActiveUsers({ query: { status: 'active' } })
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
			invoke(cases.find((c) => c.id === 'products.updateAProduct')!),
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
it('requires a separate session for products', async () => {
	const client = createCorsair({
		plugins: [salesmate({ ...values, sessionToken: undefined })],
	});
	const spy = jest.spyOn(globalThis, 'fetch');
	await expect(
		client.salesmate.api.products.deleteAProduct({ recordId: 1 }),
	).rejects.toThrow();
	expect(spy).not.toHaveBeenCalled();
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
			keys: {
				get_api_key: async () => 'saved',
				get_link_name: async () => null,
			},
		} as unknown as Parameters<typeof build>[0],
		'endpoint',
	);
	expect(JSON.parse(resolved)).toEqual({ ...values, key: 'saved' });
	const spy = jest.spyOn(globalThis, 'fetch');

	spy.mockResolvedValueOnce(reply(cases[0]!.response, cases[0]));
	const send = plugin.endpoints!.user.getActiveUsers;
	await send({ key: resolved } as Parameters<typeof send>[0], {
		query: { status: 'active' },
	});
	expect(spy.mock.calls.at(-1)?.[0]).toBe(
		'https://acme.salesmate.io/apis/core/v4/users?status=active',
	);
});

it.each([
	[42, '42'],
	['file name', 'file%20name'],
] as const)(
	'encodes note attachment ID %s as one path segment',
	async (attachmentId, segment) => {
		const response = {
			Status: 'success',
			Data: { url: 'https://example.com/file' },
		};
		const spy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(response));
		await expect(
			api.notes.getNoteAttachment({
				moduleId: 1,
				objectId: 1498,
				noteId: 245,
				attachmentId,
			}),
		).resolves.toEqual(response);
		expect(spy.mock.calls[0]?.[0]).toBe(
			'https://acme.salesmate.io/apis/module/v4/modules/1/objects/1498/notes/245/attachments/' +
				segment,
		);
	},
);

it.each(['', '.', '..', 'a/b', 'a\\b', 'a?b', 'a#b', '%2F'])(
	'rejects unsafe note attachment ID %j before sending',
	async (attachmentId) => {
		const spy = jest.spyOn(globalThis, 'fetch');
		await expect(
			api.notes.getNoteAttachment({
				moduleId: 1,
				objectId: 1498,
				noteId: 245,
				attachmentId,
			}),
		).rejects.toThrow();
		expect(spy).not.toHaveBeenCalled();
	},
);
