import { AuthMissingError, createCorsair } from 'corsair/core';
import { recharge, rechargeEndpointSchemas } from './index';
import { smoke } from './smoke';

const key = 'fixture';
const plugin = recharge({ key });
const {
	recharge: { api },
} = createCorsair({ plugins: [plugin] });
type Case = {
	empty?: number;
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
		Object.keys(rechargeEndpointSchemas).sort(),
	));
it.each(cases)('$id checks wire format, risk and output', async (test) => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			test.empty
				? new Response(test.empty === 204 ? null : '{}', { status: test.empty })
				: reply(test.response),
		);
	await expect(invoke(test)).resolves.toEqual(test.response);
	expect(fetcher).toHaveBeenCalledTimes(1);
	const [url, init] = fetcher.mock.calls[0] ?? [];
	expect(url).toBe('https://api.rechargeapps.com' + test.path);
	expect(init).toMatchObject({
		method: test.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(init?.headers).toEqual({
		...{ 'X-Recharge-Access-Token': 'fixture', 'X-Recharge-Version': 'v2' },
		...(test.body ? { 'Content-Type': 'application/json' } : {}),
	});
	expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(test.body);
	expect(
		plugin.endpointMeta?.[test.id as keyof typeof rechargeEndpointSchemas]
			?.riskLevel,
	).toBe(test.risk);
});
it.each(cases)(
	'$id rejects malformed and empty successes without replay',
	async (test) => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(test.empty ? 'invalid' : null))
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
		'X-Recharge-Access-Token': 'fixture',
		'X-Recharge-Version': 'v2',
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
			recharge: { api: client },
		} = createCorsair({ plugins: [recharge({ key: value })] });
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('a'.repeat(80000) + value, {
				status: 429,
				statusText: value,
				headers: { 'Retry-After': '7' },
			}),
		);
		const error = await client.store.get({}).catch((e: unknown) => e);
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
	'webhooks.get',
	'webhooks.list',
	'webhooks.create',
	'webhooks.update',
])('%s strips receiver credentials', async (id) => {
	const test = cases.find((entry) => entry.id === id)!;
	function withSecrets(value: unknown): unknown {
		if (Array.isArray(value)) return value.map(withSecrets);
		if (!value || typeof value !== 'object') return value;
		return {
			...Object.fromEntries(
				Object.entries(value).map(([k, v]) => [k, withSecrets(v)]),
			),
			signing_secret: 'private',
			webhook_secret: 'private',
			signingSecret: 'private',
			secret: 'private',
			token: 'private',
			url: 'https://user:private@example.org',
			endpointUrl: 'https://example.org/?token=private',
			headers: { Authorization: 'private' },
			custom_headers: [{ name: 'Authorization', value: 'private' }],
			destination: {
				accessSecret: 'private',
				authentication: { token: 'private' },
			},
		};
	}
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(withSecrets(test.response) as object));
	await expect(invoke(test)).resolves.toEqual(test.response);
});

it.each([
	'products.get',
	'products.create',
	'products.update',
	'products.list',
] as const)('%s accepts absent and null brands', (id) => {
	for (const product of [{ title: 'Example' }, { brand: null }]) {
		const response =
			id === 'products.list' ? { products: [product] } : { product };
		expect(rechargeEndpointSchemas[id].output.parse(response)).toEqual(
			response,
		);
	}
});

it.each([
	['notifications.send', 204, null],
	['notifications.send', 200, null],
	['webhooks.test', 200, 'ok'],
	['batches.terminate', 202, null],
] as const)(
	'accepts a documented %s receipt with HTTP %i',
	async (id, status, body) => {
		const test = cases.find((c) => c.id === id)!;
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(body, { status }));
		await expect(invoke(test)).resolves.toEqual({ status });
		expect(fetcher).toHaveBeenCalledTimes(1);
	},
);

it('rejects a malformed checkout payment before sending the import', async () => {
	const test = cases.find((c) => c.id === 'checkouts.import')!;
	const fetcher = jest.spyOn(globalThis, 'fetch');
	await expect(
		invoke({
			...test,
			args: {
				body: {
					line_items: [
						{ external_variant_id: { ecommerce: '42' }, quantity: 1 },
					],
					payment_data: ['stripe'],
				},
			},
		}),
	).rejects.toThrow('Invalid Recharge input');
	expect(fetcher).not.toHaveBeenCalled();
});
