import { AuthMissingError, createCorsair } from 'corsair/core';
import { runway, runwayEndpointSchemas } from './index';
import { smoke } from './smoke';

const key = 'fixture';
const plugin = runway({ key });
const {
	runway: { api },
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
		Object.keys(runwayEndpointSchemas).sort(),
	));
it.each(cases)('$id checks wire format, risk and output', async (test) => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(test.response));
	await expect(invoke(test)).resolves.toEqual(test.response);
	expect(fetcher).toHaveBeenCalledTimes(1);
	const [url, init] = fetcher.mock.calls[0] ?? [];
	expect(url).toBe('https://api.dev.runwayml.com' + test.path);
	expect(init).toMatchObject({
		method: test.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(init?.headers).toEqual({
		...{ Authorization: 'Bearer fixture', 'X-Runway-Version': '2024-11-06' },
		...(test.body ? { 'Content-Type': 'application/json' } : {}),
	});
	expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(test.body);
	expect(
		plugin.endpointMeta?.[test.id as keyof typeof runwayEndpointSchemas]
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
		'X-Runway-Version': '2024-11-06',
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
			runway: { api: client },
		} = createCorsair({ plugins: [runway({ key: value })] });
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('a'.repeat(80000) + value, {
				status: 429,
				statusText: value,
				headers: { 'Retry-After': '7' },
			}),
		);
		const error = await client.organization
			.balance({})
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
it('keeps private links out of polling and requires successful output', async () => {
	const id = 'd2e3d1f4-1b3c-4b5c-8d46-1c1d7ee86892';
	const task = {
		id,
		status: 'FAILED',
		createdAt: '2026-01-01T00:00:00Z',
		failureCode: 'SERVER_ERROR',
	};
	jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
		Response.json({
			...task,
			output: ['https://example.org/file'],
			failure: 'private',
		}),
	);
	await expect(api.tasks.get({ id })).resolves.toEqual(task);
	await expect(api.tasks.outputLinks({ id })).rejects.toThrow();
});

it.each(['ab', 'x-y', '1ab', 'abcdefghijklmnopq'])(
	'rejects invalid reference tag %s before a paid request',
	async (tag) => {
		const test = cases.find((c) => c.id === 'images.generate')!;
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(reply(test.response));
		const referenceImages = [{ uri: 'https://example.com/image.png', tag }];
		await expect(
			invoke({ ...test, args: { ...test.args, referenceImages } }),
		).rejects.toThrow();
		expect(fetcher).not.toHaveBeenCalled();
	},
);
it('preserves valid and omitted reference tags', async () => {
	const test = cases.find((c) => c.id === 'images.generate')!;
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(test.response));
	const referenceImages = [
		{ uri: 'https://example.com/image.png', tag: 'image_1' },
		{ uri: 'https://example.com/other.png' },
	];
	await expect(
		invoke({ ...test, args: { ...test.args, referenceImages } }),
	).resolves.toEqual(test.response);
	expect(
		JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body)).referenceImages,
	).toEqual(referenceImages);
});
