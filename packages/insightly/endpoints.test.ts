import { AuthMissingError, createCorsair } from 'corsair/core';
import { insightly, insightlyEndpointSchemas } from './index';
import { smoke } from './smoke';

const values = { key: 'fixture', pod: 'na1' };
const plugin = insightly(values);
const {
	insightly: { api },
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
		Object.keys(insightlyEndpointSchemas).sort(),
	));
it.each(cases)('$id checks wire format, risk and output', async (test) => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(test.response, test));
	await expect(invoke(test)).resolves.toEqual(test.response);
	expect(fetcher).toHaveBeenCalledTimes(1);
	const [url, init] = fetcher.mock.calls[0] ?? [];
	expect(url).toBe('https://api.na1.insightly.com' + test.path);
	expect(init).toMatchObject({
		method: test.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(init?.headers).toEqual({
		...{ Authorization: 'Basic Zml4dHVyZTo=' },
		...test.headers,
		...(test.encoding === 'binary'
			? { 'Content-Type': 'application/octet-stream' }
			: test.encoding === 'form'
				? { 'Content-Type': 'application/x-www-form-urlencoded' }
				: test.body && test.encoding !== 'multipart'
					? { 'Content-Type': 'application/json' }
					: {}),
	});
	if (test.encoding === 'binary')
		expect(await (init?.body as Blob).text()).toBe(test.body);
	else if (test.encoding === 'multipart') {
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
		plugin.endpointMeta?.[test.id as keyof typeof insightlyEndpointSchemas]
			?.riskLevel,
	).toBe(test.risk);
});
it.each(cases.filter((x) => x.empty !== 200 && !x.download))(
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
		'https://api.na1.insightly.com' + cases[0]!.path,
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
						get_pod: async () => values.pod,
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
			insightly: { api: client },
		} = createCorsair({ plugins: [insightly({ ...values, key: value })] });
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('a'.repeat(80000) + value, {
				status: 429,
				statusText: value,
				headers: { 'Retry-After': '7' },
			}),
		);
		const error = await client.users.getUserMe({}).catch((e: unknown) => e);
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
			invoke(cases.find((c) => c.id === 'contacts.updateImage')!),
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

it('rejects non-pod values', async () => {
	const build = insightly({ ...values, pod: 'na1.invalid' }).keyBuilder!;
	await expect(
		build(
			{ tenantId: 'default', hasExplicitAccount: false } as Parameters<
				typeof build
			>[0],
			'endpoint',
		),
	).rejects.toThrow();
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
			keys: { get_api_key: async () => 'saved', get_pod: async () => null },
		} as unknown as Parameters<typeof build>[0],
		'endpoint',
	);
	expect(JSON.parse(resolved)).toEqual({ ...values, key: 'saved' });
	const spy = jest.spyOn(globalThis, 'fetch');

	spy.mockResolvedValueOnce(reply(cases[0]!.response, cases[0]));
	const send = plugin.endpoints!.users.getUserMe;
	await send({ key: resolved } as Parameters<typeof send>[0], {});
	expect(spy.mock.calls.at(-1)?.[0]).toBe(
		'https://api.na1.insightly.com/v3.1/Users/Me',
	);
});

it('rejects malformed base64 before dispatch', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.contacts.updateImage({ id: 1, filename: 'photo.png', body: '!!!' }),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it.each(
	cases.filter(
		(c) =>
			c.id.endsWith('.generateMergeDocument') ||
			c.id === 'fileAttachments.getFileAttachment',
	),
)('$id accepts JSON attachment metadata', async (c) => {
	const metadata = {
		FILE_ID: 1,
		FILE_NAME: 'document.pdf',
		CONTENT_TYPE: 'application/pdf',
		FILE_SIZE: 12,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(metadata));
	await expect(
		invoke({ ...c, args: { ...c.args, query: { format: 'JSON' } } }),
	).resolves.toEqual(metadata);
	expect(wire.mock.calls[0]?.[0]).toBe(
		'https://api.na1.insightly.com' + c.path + '?format=JSON',
	);
});

it.each(cases.filter((c) => c.download))(
	'$id rejects an empty download',
	async (c) => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(null));
		await expect(invoke(c)).rejects.toThrow();
	},
);
it.each([
	['application/json', '{"hello":"world"}'],
	['text/html', '<html>file</html>'],
] as const)('preserves %s file bytes', async (type, file) => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(file, { headers: { 'content-type': type } }),
		);
	await expect(
		api.fileAttachments.getFileAttachment({
			id: 1,
			query: { format: 'Binary' },
		}),
	).resolves.toEqual({ base64: Buffer.from(file).toString('base64') });
});
it('rejects unsupported file formats and updates without an ID before dispatch', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const file = cases.find((c) => c.id === 'fileAttachments.getFileAttachment')!;
	await expect(
		invoke({ ...file, args: { id: 1, query: { format: 'typo' } } }),
	).rejects.toThrow();
	const contact = cases.find((c) => c.id === 'contacts.updateEntity')!;
	await expect(
		invoke({ ...contact, args: { body: { FIRST_NAME: 'test' } } }),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
