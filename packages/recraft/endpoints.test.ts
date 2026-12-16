import { getStructuredSchema } from 'corsair';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { recraft, recraftEndpointSchemas } from './index';
import { smoke } from './smoke';

const key = 'fixture';
const plugin = recraft({ key });
const {
	recraft: { api },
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
	// Fixture names select different signatures at runtime. The cases check the wire request and result.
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
		Object.keys(recraftEndpointSchemas).sort(),
	));
it.each(cases)('$id checks wire format, risk and output', async (test) => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(test.response));
	await expect(invoke(test)).resolves.toEqual(test.response);
	expect(fetcher).toHaveBeenCalledTimes(1);
	const [url, init] = fetcher.mock.calls[0] ?? [];
	expect(url).toBe('https://external.api.recraft.ai' + test.path);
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
		plugin.endpointMeta?.[test.id as keyof typeof recraftEndpointSchemas]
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
			// These fixtures deliberately omit SDK state to test missing storage and legacy account selection.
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
			recraft: { api: client },
		} = createCorsair({ plugins: [recraft({ key: value })] });
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('a'.repeat(80000) + value, {
				status: 429,
				statusText: value,
				headers: { 'Retry-After': '7' },
			}),
		);
		const error = await client.account.balance({}).catch((e: unknown) => e);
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
it('preserves numeric credits equal to a credential and drops account identity', async () => {
	const client = createCorsair({ plugins: [recraft({ key: '7234' })] }).recraft;
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			credits: 7234,
			email: 'private',
			name: '',
			token: '7234',
		}),
	);
	await expect(client.api.account.balance({})).resolves.toEqual({
		credits: 7234,
	});
});

it.each([
	['recraftv3', '1024x1024'],
	['recraftv2', '2048x1024'],
	['recraftv4_1', '1280x832'],
	['recraftv4_pro', '2560x1664'],
	['recraftv4_1_flash_v2', '1536x768'],
	['recraftv4_vector', '16:9'],
])('forwards a supported size for %s (%s)', async (model, size) => {
	const job = cases.find((c) => c.id === 'images.generate')!;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(job.response));
	const args = { model, size, prompt: 'A blue sailboat' };
	await expect(invoke({ ...job, args })).resolves.toEqual(job.response);
	expect(JSON.parse(String(wire.mock.calls[0]?.[1]?.body))).toEqual(args);
});
it.each(['recraftv4_styles', 'recraftv4_styles_pro'] as const)(
	'uses the style created for %s',
	async (model) => {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				reply(cases.find((c) => c.id === 'styles.create')!.response),
			)
			.mockResolvedValueOnce(
				reply(cases.find((c) => c.id === 'images.generate')!.response),
			);
		const style = await api.styles.create({
			model,
			image_urls: ['https://example.org/style.png'],
		});
		const size = model === 'recraftv4_styles' ? '1024x1024' : '2048x2048';
		await api.images.generate({
			model,
			style_id: style.id,
			prompt: 'A blue sailboat',
			size,
		});
		expect(JSON.parse(String(wire.mock.calls[1]?.[1]?.body))).toEqual({
			model,
			style_id: style.id,
			prompt: 'A blue sailboat',
			size,
		});
	},
);
it.each([
	['recraftv4_styles', '1:1'],
	['recraftv4_styles_pro', '1:1'],
	['recraftv3_vector', '1024x1024'],
	['recraftv4_1_pro_vector', '2048x2048'],
	['recraftv4_1', '2048x2048'],
	['recraftv4_pro', '1024x1024'],
	['recraftv3', '1280x832'],
	['recraftv3', '999x999'],
])(
	'rejects missing style IDs and incompatible sizes before billing (%s, %s)',
	async (model, size) => {
		const job = cases.find((c) => c.id === 'images.generate')!;
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(reply(job.response));
		await expect(
			invoke({ ...job, args: { model, size, prompt: 'A blue sailboat' } }),
		).rejects.toThrow('Invalid Recraft input');
		expect(wire).not.toHaveBeenCalled();
	},
);

it('exposes generation sizes as a single optional string enum to tool consumers', () => {
	const client = createCorsair({ plugins: [plugin] });
	const input = getStructuredSchema(client, 'recraft.images.generate')?.input;
	if (input?.kind !== 'object') throw new Error('Missing generation input');
	const size = input.fields.size;
	expect(size).toMatchObject({
		kind: 'string',
		optional: true,
		enum: expect.arrayContaining([
			'16:9',
			'1280x832',
			'2560x1664',
			'2048x1024',
			'1024x1024',
		]),
	});
	if (size?.kind !== 'string') throw new Error('Missing size choices');
	expect(size.enum).toHaveLength(55);
	expect(new Set(size.enum).size).toBe(55);
});
