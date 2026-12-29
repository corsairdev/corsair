import { createCorsair } from 'corsair/core';
import { botpenguinEndpointsNested } from './endpoints/catalog';
import type { BotpenguinContext } from './index';
import { botpenguin } from './index';
import recipes from './wire-fixtures.json';

const origin = 'https://api.v7.botpenguin.com';
const credentials = {
	key: 'mock-botpenguin-inbox',
	botToken: 'mock-botpenguin-chats',
	leadToken: 'mock-botpenguin-lead',
	whatsappKey: 'mock-whatsapp+/ key',
};
const client = createCorsair({ plugins: [botpenguin(credentials)] });
const key = JSON.stringify(credentials);

function response(
	body: unknown,
	status = 200,
	headers: Record<string, string> = {},
) {
	return new Response(body == null ? null : JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json', ...headers },
	});
}

function endpoint(id: string) {
	let candidate: unknown = botpenguinEndpointsNested;
	for (const part of id.split('.'))
		candidate = (candidate as Record<string, unknown>)[part];
	return candidate as (
		ctx: BotpenguinContext,
		args: unknown,
	) => Promise<unknown>;
}

it.each(recipes)(
	'$id sends the documented request and accepts its response',
	async (entry) => {
		const transport = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response(entry.response));
		const result = await endpoint(entry.id)(
			{ key, options: {} } as BotpenguinContext,
			entry.args,
		);
		expect(result).toMatchObject({ success: true });
		expect(transport).toHaveBeenCalledTimes(1);
		const [input, init] = transport.mock.calls[0] ?? [];
		const url = new URL(String(input));
		expect(url.origin).toBe(origin);
		expect(url.pathname).toBe(entry.route);
		const query = { ...entry.query } as Record<string, unknown>;
		if (entry.auth === 'whatsappKey') query.apiKey = credentials.whatsappKey;
		expect(Object.fromEntries(url.searchParams)).toEqual(query);
		expect(init?.method).toBe(entry.method);
		expect(init?.redirect).toBe('manual');
		const headers = new Headers(init?.headers);
		expect(headers.get('content-type')).toBe('application/json');
		const expectedHeaders = {
			authorization: entry.auth === 'key' ? `Bearer ${credentials.key}` : null,
			authtype:
				entry.auth === 'key' || entry.id === 'whatsapp.sendTemplate'
					? 'Key'
					: null,
			'x-bot-token': entry.auth === 'botToken' ? credentials.botToken : null,
			'x-bp-token': entry.auth === 'leadToken' ? credentials.leadToken : null,
			apikey:
				entry.auth === 'whatsappKey' && entry.id !== 'whatsapp.sendTemplate'
					? credentials.whatsappKey
					: null,
		};
		for (const [header, value] of Object.entries(expectedHeaders))
			expect(headers.get(header)).toBe(value);
		expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(
			entry.body,
		);
	},
);

it('sends a WhatsApp image with an optional caption and passes through the response', async () => {
	const image = {
		userName: 'Example contact',
		wa_id: '12025550123',
		type: 'image' as const,
		message: { source: 'https://example.com/photo.png' },
	};
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response({ success: true, data: { _id: 'message-1' } }),
		);
	await expect(
		client.botpenguin.api.whatsapp.sendMessage(image),
	).resolves.toMatchObject({ data: { _id: 'message-1' } });
	expect(JSON.parse(String(transport.mock.calls[0]?.[1]?.body))).toEqual(image);
});

it.each(['', '---'])(
	'keeps the provider validation reason for a lead named %j',
	async (name) => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			response({
				success: false,
				message: 'Invalid name, use letters or leave it blank.',
				code: 422,
			}),
		);
		await expect(
			client.botpenguin.api.chats.updateLead({
				uuid: 'chat-example',
				botId: 'bot-example',
				customerId: 'customer-example',
				name,
			}),
		).rejects.toMatchObject({
			status: 422,
			message:
				'BotPenguin HTTP 422: Invalid name, use letters or leave it blank.',
		});
	},
);

it('scrubs every credential and encoded API key from provider errors', async () => {
	const encoded = new URLSearchParams({
		apiKey: credentials.whatsappKey,
	}).toString();
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response(
			{
				success: false,
				message: `Invalid WhatsApp key ${encoded} ${credentials.key} for private@example.com`,
				code: 401,
			},
			401,
		),
	);
	await expect(
		client.botpenguin.api.whatsapp.listTemplates({}),
	).rejects.toMatchObject({
		status: 401,
		message:
			'BotPenguin HTTP 401: Invalid WhatsApp key apiKey=[REDACTED] [REDACTED] for [REDACTED]',
	});
});

it('does not retry a send on a rate limit', async () => {
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response(
				{ success: false, code: 429, message: 'Too many requests' },
				429,
				{ 'Retry-After': '0' },
			),
		);
	await expect(
		client.botpenguin.api.whatsapp.sendTemplate({
			userName: 'Example contact',
			wa_id: '12025550123',
			templateId: '123456',
			params: [],
		}),
	).rejects.toMatchObject({ status: 429 });
	expect(transport).toHaveBeenCalledTimes(1);
});

it('prefers stored keys independently for default and connected tenants', async () => {
	const buildKey = botpenguin(credentials).keyBuilder as (
		ctx: unknown,
		source: 'endpoint',
	) => Promise<string>;
	const savedKeys = (account: string) => ({
		get_api_key: async () => account + '-inbox',
		get_bot_token: async () => account + '-chats',
		get_lead_token: async () => account + '-lead',
		get_whatsapp_api_key: async () => account + '-whatsapp',
	});
	for (const tenantId of ['default', 'other']) {
		const context = { tenantId, keys: savedKeys(tenantId) };
		const bundle = await buildKey(context, 'endpoint');
		expect(JSON.parse(bundle)).toEqual({
			key: tenantId + '-inbox',
			botToken: tenantId + '-chats',
			leadToken: tenantId + '-lead',
			whatsappKey: tenantId + '-whatsapp',
		});
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response({ success: true, data: [] }));
		await endpoint('whatsapp.listTemplates')(
			{ key: bundle } as BotpenguinContext,
			{},
		);
		expect(
			new URL(String(fetcher.mock.lastCall?.[0])).searchParams.get('apiKey'),
		).toBe(tenantId + '-whatsapp');
	}
	expect(
		JSON.parse(await buildKey({ tenantId: 'default' }, 'endpoint')),
	).toEqual(credentials);
	const absent = await buildKey({ tenantId: 'other' }, 'endpoint');
	const transport = jest.spyOn(globalThis, 'fetch').mockClear();
	await expect(
		endpoint('whatsapp.listTemplates')(
			{ key: absent } as BotpenguinContext,
			{},
		),
	).rejects.toThrow(/whatsappKey/);
	expect(transport).not.toHaveBeenCalled();
});

it('retries a short inbox rate limit and retains a long retry window', async () => {
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response({ success: false }, 429, { 'Retry-After': '0' }),
		)
		.mockResolvedValueOnce(response({ success: true, data: [] }))
		.mockResolvedValueOnce(
			response({ success: false }, 429, { 'Retry-After': '3600' }),
		);
	await expect(client.botpenguin.api.segments.list({})).resolves.toMatchObject({
		data: [],
	});
	await expect(client.botpenguin.api.segments.list({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 3_600_000,
	});
	expect(transport).toHaveBeenCalledTimes(3);
});

it.each(['792101', '!+*?'])(
	'redacts nonalphabetic credentials from errors and success responses',
	async (secret) => {
		const corsair = createCorsair({ plugins: [botpenguin({ key: secret })] });
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				response(
					{ success: false, message: `Invalid key ${secret}`, code: 401 },
					401,
				),
			)
			.mockResolvedValueOnce(
				response({
					success: true,
					message: `Echo ${secret}`,
					data: [],
					echo: /^\d+$/.test(secret) ? Number(secret) : secret,
				}),
			);
		await expect(corsair.botpenguin.api.segments.list({})).rejects.toThrow(
			'Invalid key [REDACTED]',
		);
		await expect(
			corsair.botpenguin.api.segments.list({}),
		).resolves.toMatchObject({ message: 'Echo [REDACTED]' });
	},
);

it('uses option credentials for the default tenant when a database is configured but nothing is stored', async () => {
	const build = botpenguin(credentials).keyBuilder as (
		ctx: unknown,
		source: 'endpoint',
	) => Promise<string>;
	const emptyKeys = {
		get_api_key: async () => undefined,
		get_bot_token: async () => null,
		get_lead_token: async () => undefined,
		get_whatsapp_api_key: async () => undefined,
	};
	expect(
		JSON.parse(
			await build({ tenantId: 'default', keys: emptyKeys }, 'endpoint'),
		),
	).toEqual(credentials);
	expect(
		JSON.parse(await build({ tenantId: 'other', keys: emptyKeys }, 'endpoint')),
	).toEqual({});
});

it('does not send a default option credential through a partially configured stored account', async () => {
	const build = botpenguin(credentials).keyBuilder as (
		ctx: unknown,
		source: 'endpoint',
	) => Promise<string>;
	const key = await build(
		{
			tenantId: 'default',
			keys: { get_api_key: async () => 'other-inbox-key' },
		},
		'endpoint',
	);
	const transport = jest.spyOn(globalThis, 'fetch');
	expect(JSON.parse(key)).toEqual({ key: 'other-inbox-key' });
	await expect(
		endpoint('whatsapp.listTemplates')({ key } as BotpenguinContext, {}),
	).rejects.toThrow(/whatsappKey/);
	expect(transport).not.toHaveBeenCalled();
});

it('distinguishes empty template success from null or unreadable bodies', async () => {
	const unreadable = response(null);
	jest
		.spyOn(unreadable, 'text')
		.mockRejectedValue(new Error('Synthetic read failure'));
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(null))
		.mockResolvedValueOnce(new Response('null'))
		.mockResolvedValueOnce(unreadable);
	const args = {
		userName: 'Example contact',
		wa_id: '12025550123',
		templateId: '123456',
		params: [],
	};
	await expect(
		client.botpenguin.api.whatsapp.sendTemplate(args),
	).resolves.toMatchObject({ success: true });
	await expect(
		client.botpenguin.api.whatsapp.sendTemplate(args),
	).rejects.toThrow(/documented schema/);
	await expect(
		client.botpenguin.api.whatsapp.sendTemplate(args),
	).rejects.toThrow('response body could not be read');
	expect(transport).toHaveBeenCalledTimes(3);
});
