import { AuthMissingError, createCorsair } from 'corsair/core';
import { xai, xaiEndpointSchemas } from './index';
import { smoke } from './smoke';

const key = 'fixture';
const plugin = xai({ key });
const {
	xai: { api },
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
		Object.keys(xaiEndpointSchemas).sort(),
	));
it.each(cases)('$id checks wire format, risk and output', async (test) => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(test.response));
	await expect(invoke(test)).resolves.toEqual(test.response);
	expect(fetcher).toHaveBeenCalledTimes(1);
	const [url, init] = fetcher.mock.calls[0] ?? [];
	expect(url).toBe('https://api.x.ai' + test.path);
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
		plugin.endpointMeta?.[test.id as keyof typeof xaiEndpointSchemas]
			?.riskLevel,
	).toBe(test.risk);
});
it.each(cases)(
	'$id rejects malformed and empty successes without replay',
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
	await smoke(key);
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
			xai: { api: client },
		} = createCorsair({ plugins: [xai({ key: value })] });
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('a'.repeat(80000) + value, {
				status: 429,
				statusText: value,
				headers: { 'Retry-After': '7' },
			}),
		);
		const error = await client.models.list({}).catch((e: unknown) => e);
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
it('reports pending video without resubmitting', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(api.videos.get({ request_id: 'job' })).resolves.toEqual({
		httpStatus: 202,
	});
	expect(fetcher).toHaveBeenCalledTimes(1);
});
it('accepts a deferred chat receipt and refuses streaming before fetch', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ request_id: 'job' }));
	const args = {
		model: 'grok-4',
		messages: [{ role: 'user' as const, content: 'Hello' }],
	};
	await expect(
		invoke({ ...cases.at(-1)!, args: { body: { ...args, stream: true } } }),
	).rejects.toThrow();
	await expect(
		api.chat.create({ body: { ...args, deferred: true } }),
	).resolves.toEqual({ request_id: 'job' });
	expect(fetcher).toHaveBeenCalledTimes(1);
});
it('removes echoed MCP credentials from stored responses', async () => {
	const c = cases.find((row) => row.id === 'responses.get')!;
	const tool = {
		type: 'mcp',
		server_label: 'tools',
		server_url: 'https://example.org',
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			...c.response,
			tools: [
				{
					...tool,
					headers: { Authorization: 'private' },
					authorization: 'private',
				},
			],
		}),
	);
	await expect(invoke(c)).resolves.toEqual({ ...c.response, tools: [tool] });
});

it.each(['create', 'edit'] as const)(
	'rejects inline image batches before charging for %s',
	async (action) => {
		const fetcher = jest.spyOn(globalThis, 'fetch');
		await expect(
			api.images[action]({
				body: {
					model: 'grok-imagine-image-2.0',
					prompt: 'test',
					n: 4,
					resolution: '2k',
					response_format: 'b64_json',
				},
			}),
		).rejects.toThrow('Invalid xAI input');
		expect(fetcher).not.toHaveBeenCalled();
	},
);
const frame = { url: 'https://example.org/frame.jpg' };
it.each([
	{ image: frame },
	{ last_frame: frame },
	{ keyframes: [{ image: frame, timestamp_s: 3 }] },
	{ reference_images: [frame] },
])('preserves frame-only video input and silent mode', async (input) => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ request_id: 'job' }));
	const body = {
		model: 'grok-imagine-video-1.5',
		...input,
		generate_audio: false,
	};
	await api.videos.create({ body });
	expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body))).toEqual(body);
});
it.each([{ duration: '8' }, { seconds: 8 }, { seconds: '8' }])(
	'normalizes duration before submission',
	async (duration) => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ request_id: 'job' }));
		const body = { model: 'grok-imagine-video', prompt: 'A river' };
		await api.videos.create({ body: { ...body, ...duration } });
		expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body))).toEqual({
			...body,
			duration: 8,
		});
	},
);
it('requires a prompt without frames', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.videos.create({ body: { model: 'grok-imagine-video' } }),
	).rejects.toThrow('Invalid xAI input');
	expect(fetcher).not.toHaveBeenCalled();
});
