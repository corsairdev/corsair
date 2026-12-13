import { AuthMissingError, createCorsair } from 'corsair/core';
import type { z } from 'zod';
import type { cartesiaEndpointInputSchemas } from './index';
import {
	cartesia,
	cartesiaEndpointOutputSchemas,
	cartesiaEndpointSchemas,
} from './index';
import { smoke } from './smoke';

const key = 'fixture';
const plugin = cartesia({ key });
const {
	cartesia: { api },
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
	// Fixture IDs select heterogeneous methods at runtime. Each case checks its own result.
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
		Object.keys(cartesiaEndpointSchemas).sort(),
	));
it.each(cases)('$id checks wire format, risk and output', async (test) => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(test.response));
	await expect(invoke(test)).resolves.toEqual(test.response);
	expect(fetcher).toHaveBeenCalledTimes(1);
	const [url, init] = fetcher.mock.calls[0] ?? [];
	expect(url).toBe('https://api.cartesia.ai' + test.path);
	expect(init).toMatchObject({
		method: test.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(init?.headers).toEqual({
		...{ Authorization: 'Bearer fixture', 'Cartesia-Version': '2026-08-14' },
		...(test.body ? { 'Content-Type': 'application/json' } : {}),
	});
	expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(test.body);
	expect(
		plugin.endpointMeta?.[test.id as keyof typeof cartesiaEndpointSchemas]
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
		'Cartesia-Version': '2026-08-14',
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
			// Simulate older contexts where account metadata or storage can be absent.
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
		// This partial context supplies only the stored API key reader used by the endpoint.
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
			cartesia: { api: client },
		} = createCorsair({ plugins: [cartesia({ key: value })] });
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('a'.repeat(80000) + value, {
				status: 429,
				statusText: value,
				headers: { 'Retry-After': '7' },
			}),
		);
		// Rejections can carry any value, so check the error shape before inspecting it.
		const error = await client.models
			.list({ capability: 'tts' })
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

it('sends a voice object with only its ID without adding a mode', async () => {
	const test = cases.find((c) => c.id === 'speech.generate')!;
	const voice = { id: '694f9389-aac1-45b6-b726-9d9369183238' };
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(test.response));
	await expect(
		invoke({ ...test, args: { ...test.args, voice } }),
	).resolves.toEqual(test.response);
	expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body)).voice).toEqual(
		voice,
	);
});

it('reports an API-only account as ready without a signing secret', async () => {
	const { createIntegrationAndAccount, createTestDatabase } =
		require('corsair/tests') as typeof import('corsair/tests');
	const {
		getPluginAuthStatus,
	} = require('../corsair/core/auth/plugin-auth-status');
	const {
		getCorsairInternal,
	} = require('../corsair/core/utils/corsair-instance');
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'cartesia');
		const client = createCorsair({
			plugins: [plugin],
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await client.cartesia.keys.issue_new_dek();
		await client.cartesia.keys.set_api_key('stored');
		await expect(
			getPluginAuthStatus(getCorsairInternal(client), plugin, 'default'),
		).resolves.toMatchObject({
			status: 'ready',
			connected: true,
			missingRequiredFields: [],
		});
	} finally {
		cleanup();
	}
});

it('keeps input and result types specific to each operation', () => {
	type GetVoice = z.input<(typeof cartesiaEndpointInputSchemas)['voices.get']>;
	// @ts-expect-error Getting a voice requires its ID, unlike listing voices.
	const missing: GetVoice = {};
	expect(
		cartesiaEndpointSchemas['voices.get'].input.safeParse(missing).success,
	).toBe(false);
	const models = { data: [{ id: 'sonic-3', capability: 'tts' }] };
	const page = cartesiaEndpointOutputSchemas['models.list'].parse(models);
	expect(page.data[0]?.id).toBe('sonic-3');
	expect(
		cartesiaEndpointSchemas['models.list'].output.parse(models).data,
	).toEqual(models.data);
});

it('accepts SDK alias entries but requires a replacement for each dictionary item', () => {
	const schema = cartesiaEndpointOutputSchemas['dictionaries.get'];
	const dict = {
		id: 'dict_1',
		name: 'Names',
		items: [{ text: 'acme', alias: 'ack me' }],
	};
	expect(schema.parse(dict)).toEqual(dict);
	expect(schema.safeParse({ ...dict, items: [{ text: 'acme' }] }).success).toBe(
		false,
	);
});
