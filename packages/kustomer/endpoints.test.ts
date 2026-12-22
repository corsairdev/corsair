import { AuthMissingError, createCorsair } from 'corsair/core';
import { kustomer, kustomerEndpointSchemas } from './index';
import { smoke } from './smoke';

const values = { key: 'fixture', organization: 'acme' };
const plugin = kustomer(values);
const {
	kustomer: { api },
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
		Object.keys(kustomerEndpointSchemas).sort(),
	));
it.each(cases)('$id checks wire format, risk and output', async (test) => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(test.response, test));
	await expect(invoke(test)).resolves.toEqual(test.response);
	expect(fetcher).toHaveBeenCalledTimes(1);
	const [url, init] = fetcher.mock.calls[0] ?? [];
	expect(url).toBe('https://acme.api.kustomerapp.com' + test.path);
	expect(init).toMatchObject({
		method: test.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(init?.headers).toEqual({
		...{ Authorization: 'Bearer fixture' },
		...test.headers,
		...(test.encoding === 'form'
			? { 'Content-Type': 'application/x-www-form-urlencoded' }
			: test.body && test.encoding !== 'multipart'
				? {
						'Content-Type':
							test.id === 'conversations.updateConversationAttributes' &&
							Array.isArray(test.body)
								? 'application/json-patch+json'
								: 'application/json',
					}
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
		plugin.endpointMeta?.[test.id as keyof typeof kustomerEndpointSchemas]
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
		'https://acme.api.kustomerapp.com/v1/customers?page=1&pageSize=1',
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
						get_organization: async () => values.organization,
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
			kustomer: { api: client },
		} = createCorsair({ plugins: [kustomer({ ...values, key: value })] });
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('a'.repeat(80000) + value, {
				status: 429,
				statusText: value,
				headers: { 'Retry-After': '7' },
			}),
		);
		const error = await client.customers
			.getCustomers({ query: { page: 1, pageSize: 1 } })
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
				get_organization: async () => null,
			},
		} as unknown as Parameters<typeof build>[0],
		'endpoint',
	);
	expect(JSON.parse(resolved)).toEqual({ ...values, key: 'saved' });
	const spy = jest.spyOn(globalThis, 'fetch');

	spy.mockResolvedValueOnce(reply(cases[0]!.response, cases[0]));
	const send = plugin.endpoints!.customers.getCustomers;
	await send({ key: resolved } as Parameters<typeof send>[0], {
		query: { page: 1, pageSize: 1 },
	});
	expect(spy.mock.calls.at(-1)?.[0]).toBe(
		'https://acme.api.kustomerapp.com/v1/customers?page=1&pageSize=1',
	);
});

it('returns the signing token only on creation and never returns receiver headers', async () => {
	const id = 'hook';
	const hook = {
		id,
		attributes: {
			enabled: true,
			token: 'signing-token',
			headers: { Authorization: 'receiver' },
		},
	};
	const safe = { id, attributes: { enabled: true } };
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: hook }))
		.mockResolvedValueOnce(Response.json({ data: hook }))
		.mockResolvedValueOnce(Response.json({ data: [hook, hook] }))
		.mockResolvedValueOnce(Response.json({ data: hook }));
	const hooks = api.outboundWebHooks;
	await expect(
		hooks.createOutboundWebhook({
			body: {
				name: 'Conversation Sync',
				url: 'https://example.org/hooks',
				events: ['kustomer.conversation.create'],
			},
		}),
	).resolves.toEqual({
		data: { id, attributes: { enabled: true, token: 'signing-token' } },
	});
	await expect(hooks.getOutboundWebhook({ id })).resolves.toEqual({
		data: safe,
	});
	await expect(hooks.listOutboundWebhooks({})).resolves.toEqual({
		data: [safe, safe],
	});
	await expect(
		hooks.updateOutboundWebhook({ id, body: { enabled: true } }),
	).resolves.toEqual({
		data: safe,
	});
});

it('passes requested roles to OAuth', () => {
	expect(
		kustomer({
			authType: 'oauth_2',
			organization: 'acme',
			scopes: ['org.permission.team.read'],
		}).oauthConfig?.scopes,
	).toEqual(['org.permission.team.read']);
});
it('rejects redirect requests before dispatch', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	for (const c of cases.filter(
		(c) =>
			c.id === 'commentsAttachments.getCommentAttachment' ||
			c.id === 'media.getMediaByID',
	))
		await expect(
			invoke({ ...c, args: { ...c.args, query: { redirect: true } } }),
		).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
