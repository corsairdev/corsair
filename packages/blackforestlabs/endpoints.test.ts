import { AuthMissingError, createCorsair } from 'corsair/core';
import { blackforestlabs, blackforestlabsEndpointSchemas } from './index';
import { smoke } from './smoke';

const key = 'fixture';
const plugin = blackforestlabs({ key });
const {
	blackforestlabs: { api },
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
		Object.keys(blackforestlabsEndpointSchemas).sort(),
	));
it.each(cases)('$id checks wire format, risk and output', async (test) => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(test.response));
	await expect(invoke(test)).resolves.toEqual(test.response);
	expect(fetcher).toHaveBeenCalledTimes(1);
	const [url, init] = fetcher.mock.calls[0] ?? [];
	expect(url).toBe(
		test.path.startsWith('/') ? 'https://api.bfl.ai' + test.path : test.path,
	);
	expect(init).toMatchObject({
		method: test.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(init?.headers).toEqual({
		...{ 'x-key': 'fixture' },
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
		plugin.endpointMeta?.[
			test.id as keyof typeof blackforestlabsEndpointSchemas
		]?.riskLevel,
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
	await smoke(key);
	expect(fetcher.mock.calls[0]?.[1]?.headers).toEqual({ 'x-key': 'fixture' });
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
				await expect(result).resolves.toBe(key);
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
					keys: { get_api_key: async () => 'stored' },
				} as unknown as Parameters<typeof build>[0],
				'endpoint',
			),
		).resolves.toBe('stored');
	},
);
it.each(['7234', '!@!!'])(
	'omits sensitive provider echoes for %s',
	async (value) => {
		const {
			blackforestlabs: { api: client },
		} = createCorsair({ plugins: [blackforestlabs({ key: value })] });
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('a'.repeat(80000) + value, {
				status: 429,
				statusText: value,
				headers: { 'Retry-After': '7' },
			}),
		);
		const error = await client.account.credits({}).catch((e: unknown) => e);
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
	'http://api.bfl.ai/v1/get_result?id=x',
	'https://api.eu2.bfl.ai.evil.example/v1/get_result?id=x',
	'https://api.bfl.ai@evil.example/v1/get_result?id=x',
	'https://api.bfl.ai/v1/credits?id=x',
	'https://api.bfl.ai/v1/get_result?id=x&other=y',
])(
	'rejects unsafe polling URLs before attaching the key',
	async (polling_url) => {
		const fetcher = jest.spyOn(globalThis, 'fetch');
		await expect(api.jobs.getResult({ polling_url })).rejects.toThrow();
		expect(fetcher).not.toHaveBeenCalled();
	},
);
it('submits once and follows the regional receipt until ready', async () => {
	const polling_url = 'https://api.eu2.bfl.ai/v1/get_result?id=job';
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ id: 'job', polling_url }))
		.mockResolvedValueOnce(Response.json({ id: 'job', status: 'Pending' }))
		.mockResolvedValueOnce(
			Response.json({
				id: 'job',
				status: 'Ready',
				result: { sample: 'https://example.org/output.jpg' },
			}),
		);
	const job = await api.generate.flux2Pro({
		body: { prompt: 'A paper lighthouse' },
	});
	if (!('polling_url' in job) || typeof job.polling_url !== 'string')
		throw new Error('Missing polling URL');
	await expect(
		api.jobs.getResult({ polling_url: job.polling_url }),
	).resolves.toMatchObject({ status: 'Pending' });
	await expect(api.jobs.getResult({ polling_url })).resolves.toMatchObject({
		status: 'Ready',
		result: { sample: 'https://example.org/output.jpg' },
	});
	expect(fetcher.mock.calls.map(([url, init]) => [url, init?.method])).toEqual([
		['https://api.bfl.ai/v1/flux-2-pro', 'POST'],
		[polling_url, 'GET'],
		[polling_url, 'GET'],
	]);
});

it('omits echoed webhook secrets from receipts', async () => {
	const receipt = {
		id: 'job',
		polling_url: 'https://api.bfl.ai/v1/get_result?id=job',
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ ...receipt, webhook_secret: 'private' }),
		);
	await expect(
		api.generate.fluxPro11({
			body: { prompt: 'mountain', webhook_secret: 'private' },
		}),
	).resolves.toEqual(receipt);
});

it('preserves additional credit response fields', async () => {
	const credits = { ...cases[0]!.response, extra: { remaining: 0 } };
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(credits));
	await expect(invoke(cases[0]!)).resolves.toEqual(credits);
});
