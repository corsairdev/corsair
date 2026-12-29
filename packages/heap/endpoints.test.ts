import { AuthMissingError, createCorsair } from 'corsair/core';
import { heap, heapEndpointSchemas } from './index';
import { smoke } from './smoke';

const values = { key: '12345', region: 'us', deletionKey: 'fixture' };
const plugin = heap(values);
const {
	heap: { api },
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
const grant = () => Response.json({ access_token: 'temporary' });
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
		Object.keys(heapEndpointSchemas).sort(),
	));
it.each(cases)('$id checks wire format, risk and output', async (test) => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	const privacy = test.id.startsWith('privacy.');
	if (privacy) fetcher.mockResolvedValueOnce(grant());
	fetcher.mockResolvedValueOnce(
		test.response === 'OK' ? new Response('OK') : reply(test.response, test),
	);
	await expect(invoke(test)).resolves.toEqual(test.response);
	expect(fetcher).toHaveBeenCalledTimes(privacy ? 2 : 1);
	if (privacy)
		expect(fetcher.mock.calls[0]).toEqual([
			'https://heapanalytics.com/api/public/v0/auth_token',
			expect.objectContaining({
				redirect: 'manual',
				method: 'POST',
				headers: {
					Authorization:
						'Basic ' + Buffer.from('12345:fixture').toString('base64'),
				},
			}),
		]);
	const [url, init] = fetcher.mock.calls.at(-1) ?? [];
	expect(url).toBe('https://heapanalytics.com' + test.path);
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
		plugin.endpointMeta?.[test.id as keyof typeof heapEndpointSchemas]
			?.riskLevel,
	).toBe(test.risk);
});
it.each(cases.filter((x) => x.empty !== 200))(
	'$id rejects malformed and empty successes without replay',
	async (test) => {
		const fetcher = jest.spyOn(globalThis, 'fetch');
		if (test.id.startsWith('privacy.')) fetcher.mockResolvedValueOnce(grant());
		fetcher.mockResolvedValueOnce(new Response(null));
		if (test.id.startsWith('privacy.')) fetcher.mockResolvedValueOnce(grant());
		fetcher.mockResolvedValueOnce(Response.json({ error: 'bad' }));
		await expect(invoke(test)).rejects.toThrow();
		await expect(invoke(test)).rejects.toThrow();
		expect(fetcher).toHaveBeenCalledTimes(
			test.id.startsWith('privacy.') ? 4 : 2,
		);
	},
);
it('exercises the live smoke through storage', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(grant())
		.mockResolvedValueOnce(reply(cases[0]!.response, cases[0]));
	await smoke(values, 'c93fae81-f67a-46d6-acf1-0c3ba1c3e5a6');
	expect(fetcher.mock.calls.at(-1)?.[0]).toBe(
		'https://heapanalytics.com' + cases[0]!.path,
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
						get_api_key: async () => '4444',
						get_region: async () => values.region,
						get_deletion_key: async () => values.deletionKey,
					},
				} as unknown as Parameters<typeof build>[0],
				'endpoint',
			),
		).resolves.toBe(JSON.stringify({ ...values, key: '4444' }));
	},
);
it.each(['7234', '!@!!'])(
	'omits sensitive provider echoes for %s',
	async (value) => {
		const {
			heap: { api: client },
		} = createCorsair({ plugins: [heap({ ...values, deletionKey: value })] });
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('a'.repeat(80000) + value, {
				status: 429,
				statusText: value,
				headers: { 'Retry-After': '7' },
			}),
		);
		const error = await client.privacy
			.status({ id: 'c93fae81-f67a-46d6-acf1-0c3ba1c3e5a6' })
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
		fetcher.mockResolvedValueOnce(grant());
		if (status)
			fetcher.mockResolvedValueOnce(
				new Response(null, {
					status,
					headers: { Location: 'https://example.org' },
				}),
			);
		else fetcher.mockRejectedValueOnce(new Error('private'));
		await expect(invoke(cases.at(-1)!)).rejects.toThrow(/before resubmitting/);
		expect(fetcher).toHaveBeenCalledTimes(2);
	},
);
it('rejects unknown inputs without sending them', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	await expect(
		invoke({ ...cases[0]!, args: { ...cases[0]!.args, extra: '' } }),
	).rejects.toThrow();
	expect(fetcher).not.toHaveBeenCalled();
});

it('uses the EU collector without a deletion key', async () => {
	const client = createCorsair({
		plugins: [heap({ key: '12345', region: 'eu' })],
	});
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}));
	await client.heap.api.events.track({ event: 'Purchase', identity: 'buyer' });
	expect(spy.mock.calls[0]?.[0]).toBe('https://c.eu.heap-api.com/api/track');
	await expect(
		client.heap.api.privacy.deleteUsers({ users: [{ identity: 'buyer' }] }),
	).rejects.toThrow();
	expect(spy).toHaveBeenCalledTimes(1);
});

it('fails closed on partial storage', async () => {
	const build = plugin.keyBuilder!;
	await expect(
		build(
			{
				tenantId: 'default',
				hasExplicitAccount: true,
				keys: { get_api_key: async () => '4444' },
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
			keys: { get_api_key: async () => '456', get_region: async () => null },
		} as unknown as Parameters<typeof build>[0],
		'endpoint',
	);
	expect(JSON.parse(resolved)).toEqual({ ...values, key: '456' });
	const spy = jest.spyOn(globalThis, 'fetch');
	spy.mockResolvedValueOnce(grant());
	spy.mockResolvedValueOnce(reply(cases[0]!.response, cases[0]));
	const send = plugin.endpoints!.privacy.status;
	await send({ key: resolved } as Parameters<typeof send>[0], {
		id: 'c93fae81-f67a-46d6-acf1-0c3ba1c3e5a6',
	});
	expect(spy.mock.calls.at(-1)?.[0]).toBe(
		'https://heapanalytics.com/api/public/v0/deletion_status/c93fae81-f67a-46d6-acf1-0c3ba1c3e5a6',
	);
});

it('uses the shared deletion service for EU authentication, requests and status', async () => {
	const {
		heap: { api: eu },
	} = createCorsair({ plugins: [heap({ ...values, region: 'eu' })] });
	const base = 'https://heapanalytics.com/api/public/v0/';
	const id = 'c93fae81-f67a-46d6-acf1-0c3ba1c3e5a6';
	const status = { deletion_request_id: id, status: 'pending' };
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(grant())
		.mockResolvedValueOnce(
			Response.json({
				...status,
				deletion_request_location: base + 'deletion_status/' + id,
			}),
		)
		.mockResolvedValueOnce(grant())
		.mockResolvedValueOnce(Response.json(status));
	await eu.privacy.deleteUsers({ users: [{ identity: 'buyer' }] });
	await eu.privacy.status({ id });
	expect(spy.mock.calls.map(([url]) => url)).toEqual([
		base + 'auth_token',
		base + 'user_deletion',
		base + 'auth_token',
		base + 'deletion_status/' + id,
	]);
});

it('sends array properties on individual and bulk events', async () => {
	const event = {
		identity: 'buyer',
		event: 'Order',
		properties: { flavors: ['vanilla', 'chocolate'] },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({}));
	await api.events.track(event);
	await api.events.trackBulk({ events: [event] });
	expect(
		wire.mock.calls.map(([, init]) => JSON.parse(String(init?.body))),
	).toEqual([
		{ ...event, app_id: values.key },
		{ events: [event], app_id: values.key },
	]);
});
it('accepts the text acknowledgment shown in the account API reference', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response('OK%'));
	await expect(
		api.accounts.setProperties({
			account_id: 'shop',
			properties: { plan: 'trial' },
		}),
	).resolves.toBe('OK%');
});
