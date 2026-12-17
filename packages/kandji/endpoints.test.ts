import { randomBytes } from 'node:crypto';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { kandji, kandjiEndpointSchemas } from './index';
import { smoke } from './smoke';

const settings = { baseUrl: 'https://demo.api.kandji.io' };
const key = 'fixture';
const credentials = 'fixture\nhttps://demo.api.kandji.io';
const plugin = kandji({ key, ...settings });
const {
	kandji: { api },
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
	return Response.json(value);
}
it('covers every operation', () =>
	expect(cases.map((x) => x.id).sort()).toEqual(
		Object.keys(kandjiEndpointSchemas).sort(),
	));
it.each(cases)('$id checks wire format, risk and output', async (test) => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			test.id === 'devices.lock'
				? Response.json({ PIN: 'hidden' })
				: test.risk === 'destructive'
					? new Response(null, { status: 200 })
					: reply(test.response),
		);
	await expect(invoke(test)).resolves.toEqual(test.response);
	expect(fetcher).toHaveBeenCalledTimes(1);
	const [url, init] = fetcher.mock.calls[0] ?? [];
	expect(url).toBe('https://demo.api.kandji.io' + test.path);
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
		plugin.endpointMeta?.[test.id as keyof typeof kandjiEndpointSchemas]
			?.riskLevel,
	).toBe(test.risk);
});
it.each(cases)(
	'$id rejects malformed and empty successes without replay',
	async (test) => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response(null, { status: test.risk === 'destructive' ? 204 : 200 }),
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
	await smoke('fixture', 'https://demo.api.kandji.io');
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
				await expect(result).resolves.toBe(credentials);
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
						get_base_url: async () => 'https://demo.api.kandji.io',
					},
				} as unknown as Parameters<typeof build>[0],
				'endpoint',
			),
		).resolves.toBe(credentials.replace('fixture', 'stored'));
	},
);
it.each(['7234', '!@!!'])(
	'omits sensitive provider echoes for %s',
	async (value) => {
		const {
			kandji: { api: client },
		} = createCorsair({ plugins: [kandji({ key: value, ...settings })] });
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('a'.repeat(80000) + value, {
				status: 429,
				statusText: value,
				headers: { 'Retry-After': '7' },
			}),
		);
		const error = await client.devices
			.list({ limit: 5 })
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
		await expect(invoke(cases.at(-1)!)).rejects.toThrow(
			/failed|resubmitting|302|503/i,
		);
		expect(fetcher).toHaveBeenCalledTimes(1);
	},
);
it('rejects unknown inputs without sending them', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	await expect(
		invoke({ ...cases[0]!, args: { ...cases[0]!.args, extra: '' } }),
	).rejects.toThrow();
	expect(fetcher.mock.calls).toHaveLength(0);
});
it.each([
	'https://x.api.eu.kandji.io.example.org',
	'http://x.api.kandji.io',
	'https://x@demo.api.kandji.io',
])('blocks untrusted origins %s', async (baseUrl) => {
	const spy = jest.spyOn(globalThis, 'fetch');
	await expect(
		createCorsair({
			plugins: [kandji({ key, baseUrl })],
		}).kandji.api.devices.list({}),
	).rejects.toThrow();
	expect(spy).not.toHaveBeenCalled();
});
it('accepts the EU host and does not expose lock credentials', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ PIN: 'hidden' }));
	await expect(
		createCorsair({
			plugins: [kandji({ key, baseUrl: 'https://tenant.api.eu.kandji.io' })],
		}).kandji.api.devices.lock({
			deviceId: '12345678-1234-4123-8123-123456789012',
		}),
	).resolves.toEqual({ httpStatus: 200 });
	expect(spy.mock.calls[0]?.[0]).toBe(
		'https://tenant.api.eu.kandji.io/api/v1/devices/12345678-1234-4123-8123-123456789012/action/lock',
	);
});
it('never fills missing fields for an explicitly selected account', async () => {
	const build = plugin.keyBuilder!;
	await expect(
		build(
			{
				tenantId: 'default',
				hasExplicitAccount: true,
				keys: { get_api_key: async () => 'saved' },
			} as unknown as Parameters<typeof build>[0],
			'endpoint',
		),
	).rejects.toThrow(AuthMissingError);
});

it('uses the stored API key and fills missing fields from default account options', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'kandji');
		const { kandji: account } = createCorsair({
			plugins: [kandji({ key: 'unused', ...settings })],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(reply(cases[0]!.response));
		await account.api.devices.list({ limit: 5 });
		const [url, init] = fetcher.mock.calls.at(-1)!;
		expect(url).toBe('https://demo.api.kandji.io' + cases[0]!.path);
		expect(init?.headers).toMatchObject({ Authorization: 'Bearer fixture' });
	} finally {
		cleanup();
	}
});

it.each([null, '', '{}'])(
	'acknowledges a lock without a PIN (%p)',
	async (body) => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(body));
		await expect(
			invoke(cases.find((c) => c.id === 'devices.lock')!),
		).resolves.toEqual({ httpStatus: 200 });
		expect(fetcher).toHaveBeenCalledTimes(1);
	},
);
it('sends an optional erase PIN as a string and returns only the receipt', async () => {
	const erase = cases.find((c) => c.id === 'devices.erase')!;
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null));
	await expect(
		invoke({ ...erase, args: { ...erase.args, PIN: '012345' } }),
	).resolves.toEqual({ httpStatus: 200 });
	expect(fetcher.mock.calls[0]?.[1]?.body).toBe(
		JSON.stringify({ PIN: '012345' }),
	);
	await expect(
		invoke({ ...erase, args: { ...erase.args, PIN: '123' } }),
	).rejects.toThrow();
	expect(fetcher).toHaveBeenCalledTimes(1);
});

// Source URLs are recorded with the fixtures. Sensitive values are masked.
// "fields" assembles vendor property examples following the referenced response schema.
// Decode JSON strings, omit documentation ellipses and inline comments, and use the client to handle PINs and bodyless receipts.
const examples: Array<{
	id: keyof typeof kandjiEndpointSchemas;
	kind: 'response' | 'fields';
	status: number;
	// Treat vendor JSON as untrusted until the matching schema validates it.
	body: unknown;
}> = require('./fixtures/responses.json');

it.each(examples)(
	'$id $status $kind example $#',
	async ({ id, body, status }) => {
		const op = cases.find((x) => x.id === id);
		if (!op) throw new Error('Unknown fixture operation');
		if (op.risk === 'destructive') {
			jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(
					body === ''
						? new Response(null, { status })
						: Response.json(body, { status }),
				);
			await expect(invoke(op)).resolves.toEqual({ httpStatus: status });
			return;
		}
		const parsed = kandjiEndpointSchemas[id].output.parse(body);
		expect(parsed).toBeDefined();
		if (id.startsWith('prism.'))
			expect(parsed).toMatchObject({
				data: expect.arrayContaining([
					expect.objectContaining({ device_id: expect.any(String) }),
				]),
			});
		if (
			id.startsWith('threats.') ||
			[
				'findings.detections',
				'findings.list',
				'findings.devices',
				'findings.software',
			].includes(id)
		)
			expect(parsed).toMatchObject({
				results: expect.arrayContaining([expect.any(Object)]),
			});
		if (id === 'blueprints.get')
			expect(parsed).not.toHaveProperty('enrollment_code');
	},
);
