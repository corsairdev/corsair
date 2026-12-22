import { ReconnectRequiredError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import {
	DISCORD_MANAGED_REQUEST_PATH,
	DISCORD_MANAGED_TIMEOUT_MS,
	DiscordAPIError,
	discordPath,
	discordRetryAfterMs,
	isGlobalRateLimit,
	makeDiscordRequest,
	packDiscordManagedCredentials,
	unpackDiscordCredentials,
} from './client';
import { errorHandlers } from './error-handlers';
import { discord } from './index';

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	body: unknown;
};

const HUB = {
	apiUrl: 'https://hub.example.test/',
	projectApiKey: 'ck_test_project_key',
	signingSecret: 'unused-signing-secret',
	instanceKey: 'inst-1',
};

const managedKey = packDiscordManagedCredentials({
	hub: HUB,
	tenantId: 'tenant-42',
});

function headersOf(init?: RequestInit): Record<string, string> {
	const out: Record<string, string> = {};
	new Headers(init?.headers).forEach((value, name) => {
		out[name.toLowerCase()] = value;
	});
	return out;
}

function json(status: number, body: unknown, headers?: Record<string, string>) {
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json', ...headers },
	});
}

describe('Discord client', () => {
	const originalFetch = globalThis.fetch;
	let calls: Captured[] = [];
	let replies: Array<() => Response>;

	beforeEach(() => {
		calls = [];
		replies = [];
		globalThis.fetch = (async (url: string | URL, init?: RequestInit) => {
			calls.push({
				url: String(url),
				method: init?.method ?? 'GET',
				headers: headersOf(init),
				body:
					typeof init?.body === 'string' ? JSON.parse(init.body) : undefined,
			});
			const next = replies.shift();
			if (!next) throw new Error('unexpected fetch');
			return next();
		}) as typeof fetch;
	});

	afterEach(() => {
		globalThis.fetch = originalFetch;
	});

	describe('credentials', () => {
		it('packs only what the Hub call needs and reads it back', () => {
			const parsed = JSON.parse(managedKey);
			expect(parsed).toEqual({
				kind: 'discord_managed',
				tenantId: 'tenant-42',
				hub: {
					apiUrl: 'https://hub.example.test/',
					projectApiKey: 'ck_test_project_key',
					instanceKey: 'inst-1',
				},
			});
			expect(parsed.hub.signingSecret).toBeUndefined();
			const unpacked = unpackDiscordCredentials(managedKey);
			expect(unpacked.mode).toBe('managed');
		});

		it('treats anything else as a bot token', () => {
			expect(unpackDiscordCredentials('MTk4.Cl2FDg.abc')).toEqual({
				mode: 'bot',
				token: 'MTk4.Cl2FDg.abc',
			});
		});

		it('refuses unreadable JSON instead of sending it to Discord as a token', async () => {
			await expect(
				makeDiscordRequest('users/@me/guilds', '{"kind":"other"}'),
			).rejects.toMatchObject({ code: 'invalid_credentials' });
			expect(calls).toHaveLength(0);
		});
	});

	describe('discordPath', () => {
		it('encodes values and refuses segments that would climb the path', () => {
			expect(discordPath`channels/${'123'}/messages`).toBe(
				'channels/123/messages',
			);
			expect(discordPath`channels/${'1/../../guilds/9'}/messages`).toBe(
				'channels/1%2F..%2F..%2Fguilds%2F9/messages',
			);
			expect(() => discordPath`channels/${'..'}/messages`).toThrow(
				DiscordAPIError,
			);
			expect(() => discordPath`channels/${''}/messages`).toThrow(
				DiscordAPIError,
			);
		});
	});

	describe('bring your own bot', () => {
		it('calls Discord directly with the bot token', async () => {
			replies.push(() => json(200, [{ id: '1' }]));
			const result = await makeDiscordRequest<unknown[]>(
				'channels/1/messages',
				'bot-token',
				{ query: { limit: 5, before: undefined } },
			);
			expect(result).toEqual([{ id: '1' }]);
			expect(calls[0]?.url).toBe(
				'https://discord.com/api/v10/channels/1/messages?limit=5',
			);
			expect(calls[0]?.headers.authorization).toBe('Bot bot-token');
		});

		it('sends array query values as repeated keys', async () => {
			replies.push(() => json(200, { total_results: 0 }));
			await makeDiscordRequest('guilds/9/messages/search', 'bot-token', {
				query: { channel_id: ['1', '2'], content: 'hi' },
			});
			expect(calls[0]?.url).toBe(
				'https://discord.com/api/v10/guilds/9/messages/search?channel_id=1&channel_id=2&content=hi',
			);
		});

		it('keeps core ApiError with status and the rate limit fields', async () => {
			replies.push(() =>
				json(
					403,
					{ message: 'Missing Permissions', code: 50013 },
					{ 'X-RateLimit-Remaining': '4' },
				),
			);
			const error = await makeDiscordRequest(
				'channels/1/messages',
				'bot-token',
				{ method: 'POST', body: { content: 'x' } },
			).catch((e: unknown) => e);
			expect(error).toBeInstanceOf(ApiError);
			expect((error as ApiError).status).toBe(403);
			expect((error as ApiError).message).toContain('Missing Permissions');
		});

		it('retries a 429 once Discord says how long to wait, and only once per call', async () => {
			replies.push(() =>
				json(
					429,
					{
						message: 'You are being rate limited.',
						retry_after: 0.01,
						global: false,
					},
					{ 'Retry-After': '1', 'X-RateLimit-Scope': 'user' },
				),
			);
			replies.push(() => json(200, { id: 'ok' }));
			const result = await makeDiscordRequest<{ id: string }>(
				'channels/1/messages',
				'bot-token',
				{ method: 'POST', body: { content: 'x' } },
			);
			expect(result.id).toBe('ok');
			expect(calls).toHaveLength(2);
		});

		it('fails at once when Discord asks for a long wait, with retryAfter on the error', async () => {
			replies.push(() =>
				json(
					429,
					{
						message: 'The resource is being rate limited.',
						retry_after: 1336.57,
						global: false,
					},
					{ 'Retry-After': '1337' },
				),
			);
			const error = await makeDiscordRequest(
				'channels/1/messages',
				'bot-token',
				{
					method: 'POST',
					body: { content: 'x' },
				},
			).catch((e: unknown) => e);
			expect(calls).toHaveLength(1);
			expect(error).toBeInstanceOf(ApiError);
			expect(discordRetryAfterMs(error)).toBe(1336570);
		});

		it('sends form data as multipart (no JSON content type) with your own bot', async () => {
			let sentBody: unknown;
			let sentHeaders: Record<string, string> = {};
			globalThis.fetch = (async (_url: string | URL, init?: RequestInit) => {
				sentBody = init?.body;
				sentHeaders = headersOf(init);
				return json(200, { id: 'm1' });
			}) as typeof fetch;
			await makeDiscordRequest('channels/1/messages', 'bot-token', {
				method: 'POST',
				formData: { payload_json: JSON.stringify({ content: 'hi' }) },
			});
			expect(sentBody).toBeInstanceOf(FormData);
			expect(sentHeaders['content-type']).toBeUndefined();
			expect(sentHeaders.authorization).toBe('Bot bot-token');
		});

		it('gives up after 3 retries', async () => {
			for (let i = 0; i < 4; i++) {
				replies.push(() =>
					json(429, { message: 'slow down', retry_after: 0.001, global: true }),
				);
			}
			const error = await makeDiscordRequest(
				'users/@me/guilds',
				'bot-token',
			).catch((e: unknown) => e);
			expect(calls).toHaveLength(4);
			expect(isGlobalRateLimit(error)).toBe(true);
		});
	});

	describe('managed: through Corsair Hub', () => {
		it('posts the call to Hub with the project key and the documented body', async () => {
			replies.push(() =>
				json(200, { status: 200, body: { id: 'm1', content: 'hi' } }),
			);
			const result = await makeDiscordRequest<{ id: string }>(
				'channels/1/messages',
				managedKey,
				{
					method: 'POST',
					body: { content: 'hi', allowed_mentions: { parse: [] } },
					query: { unused: undefined },
				},
			);
			expect(result.id).toBe('m1');
			expect(calls).toHaveLength(1);
			const call = calls[0];
			expect(call?.url).toBe(
				`https://hub.example.test${DISCORD_MANAGED_REQUEST_PATH}`,
			);
			expect(call?.method).toBe('POST');
			expect(call?.headers.authorization).toBe('Bearer ck_test_project_key');
			expect(call?.headers['content-type']).toBe('application/json');
			expect(call?.headers['x-corsair-instance-key']).toBe('inst-1');
			expect(call?.body).toEqual({
				tenantId: 'tenant-42',
				method: 'POST',
				path: 'channels/1/messages',
				body: { content: 'hi', allowed_mentions: { parse: [] } },
			});
			// The project key never goes to Discord and Discord's token never leaves Hub.
			expect(JSON.stringify(call?.body)).not.toContain('ck_test_project_key');
		});

		it('sends GET queries as scalars and no body', async () => {
			replies.push(() => json(200, { status: 200, body: [] }));
			await makeDiscordRequest('guilds/9/members', managedKey, {
				query: { limit: 10, after: '5', with_counts: true },
			});
			expect(calls[0]?.body).toEqual({
				tenantId: 'tenant-42',
				method: 'GET',
				path: 'guilds/9/members',
				query: { limit: 10, after: '5', with_counts: true },
			});
		});

		it('sends a one-item array as a scalar and refuses longer ones', async () => {
			replies.push(() =>
				json(200, { status: 200, body: { total_results: 0 } }),
			);
			await makeDiscordRequest('guilds/9/messages/search', managedKey, {
				query: { channel_id: ['1'] },
			});
			expect((calls[0]?.body as { query: unknown }).query).toEqual({
				channel_id: '1',
			});
			await expect(
				makeDiscordRequest('guilds/9/messages/search', managedKey, {
					query: { channel_id: ['1', '2'] },
				}),
			).rejects.toMatchObject({ code: 'managed_query_array' });
		});

		it('returns undefined for a forwarded 204', async () => {
			replies.push(() => json(200, { status: 204, body: null }));
			await expect(
				makeDiscordRequest('channels/1/messages/pins/2', managedKey, {
					method: 'PUT',
				}),
			).resolves.toBeUndefined();
			expect(calls[0]?.body).toEqual({
				tenantId: 'tenant-42',
				method: 'PUT',
				path: 'channels/1/messages/pins/2',
			});
		});

		it('turns a forwarded Discord error into a core ApiError the handlers match', async () => {
			replies.push(() =>
				json(200, {
					status: 403,
					body: { message: 'Missing Permissions', code: 50013 },
				}),
			);
			const error = await makeDiscordRequest(
				'channels/1/messages',
				managedKey,
				{
					method: 'POST',
					body: { content: 'x' },
				},
			).catch((e: unknown) => e);
			expect(error).toBeInstanceOf(ApiError);
			expect((error as ApiError).status).toBe(403);
			expect((error as ApiError).message).toBe(
				'Forbidden: Missing Permissions',
			);
			expect((error as ApiError).url).toBe(
				'https://discord.com/api/v10/channels/1/messages',
			);
			expect(errorHandlers.PERMISSION_ERROR.match(error as Error)).toBe(true);
		});

		it('retries a forwarded 429 after Hub retryAfter, then succeeds', async () => {
			replies.push(() =>
				json(200, {
					status: 429,
					body: {
						message: 'You are being rate limited.',
						retry_after: 0.01,
						global: false,
					},
					retryAfter: 0.01,
				}),
			);
			replies.push(() => json(200, { status: 200, body: { id: 'ok' } }));
			const result = await makeDiscordRequest<{ id: string }>(
				'channels/1/messages',
				managedKey,
				{ method: 'POST', body: { content: 'x' } },
			);
			expect(result.id).toBe('ok');
			expect(calls).toHaveLength(2);
		});

		it('carries a long forwarded wait on the error and does not sleep through it', async () => {
			replies.push(() =>
				json(200, {
					status: 429,
					body: {
						message: 'The resource is being rate limited.',
						global: false,
					},
					retryAfter: 120,
				}),
			);
			const error = await makeDiscordRequest(
				'channels/1/messages',
				managedKey,
				{
					method: 'POST',
					body: { content: 'x' },
				},
			).catch((e: unknown) => e);
			expect(calls).toHaveLength(1);
			expect(error).toBeInstanceOf(ApiError);
			expect((error as ApiError).retryAfter).toBe(120000);
			expect(errorHandlers.RATE_LIMIT_ERROR.match(error as Error)).toBe(true);
			const strategy = await errorHandlers.RATE_LIMIT_ERROR.handler(
				error as Error,
				{ operation: 'messages.send' } as never,
			);
			expect(strategy).toEqual({ maxRetries: 0, headersRetryAfterMs: 120000 });
		});

		it('raises ReconnectRequiredError from a Hub reconnect body', async () => {
			replies.push(() =>
				json(409, {
					errorType: 'reconnect_required',
					error: 'Add Corsair to your Discord server again',
					connectUrl: 'https://hub.example.test/connect/abc',
					plugin: 'discord',
					tenantId: 'tenant-42',
				}),
			);
			const error = await makeDiscordRequest(
				'users/@me/guilds',
				managedKey,
			).catch((e: unknown) => e);
			expect(error).toBeInstanceOf(ReconnectRequiredError);
			expect((error as ReconnectRequiredError).connectUrl).toBe(
				'https://hub.example.test/connect/abc',
			);
		});

		it('reports a Hub refusal (server not this tenant) with its status', async () => {
			replies.push(() =>
				json(403, {
					error: 'This Discord server is not connected to this tenant',
				}),
			);
			const error = await makeDiscordRequest(
				'guilds/999/channels',
				managedKey,
			).catch((e: unknown) => e);
			expect(error).toBeInstanceOf(DiscordAPIError);
			expect((error as DiscordAPIError).status).toBe(403);
			expect((error as DiscordAPIError).code).toBe('hub_refused');
			expect((error as Error).message).toContain(
				'not connected to this tenant',
			);
			expect((error as Error).message).not.toContain('ck_test_project_key');
		});

		it('reports a Hub 401 (bad project key) without retrying', async () => {
			replies.push(() => json(401, { error: 'Invalid project API key' }));
			const error = await makeDiscordRequest(
				'users/@me/guilds',
				managedKey,
			).catch((e: unknown) => e);
			expect(calls).toHaveLength(1);
			expect((error as DiscordAPIError).status).toBe(401);
		});

		it('refuses an answer that is not the documented envelope', async () => {
			replies.push(() => json(200, { ok: true }));
			await expect(
				makeDiscordRequest('users/@me/guilds', managedKey),
			).rejects.toMatchObject({ code: 'hub_invalid_response' });
		});

		it('prefers the Discord body retry_after over Hub retryAfter on the error', async () => {
			replies.push(() =>
				json(200, {
					status: 429,
					body: { message: 'slow down', retry_after: 64.57, global: false },
					retryAfter: 65,
				}),
			);
			const error = await makeDiscordRequest(
				'channels/1/messages',
				managedKey,
				{
					method: 'POST',
					body: { content: 'x' },
				},
			).catch((e: unknown) => e);
			expect((error as ApiError).retryAfter).toBe(64570);
			expect(discordRetryAfterMs(error)).toBe(64570);
		});

		it('gives Hub-key guidance for a Hub 401 and bot-token guidance for a Discord 401', async () => {
			const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
			replies.push(() => json(401, { error: 'Invalid project API key' }));
			const hubError = await makeDiscordRequest(
				'users/@me/guilds',
				managedKey,
			).catch((e: unknown) => e);
			replies.push(() =>
				json(200, {
					status: 401,
					body: { message: '401: Unauthorized', code: 0 },
				}),
			);
			const discordError = await makeDiscordRequest(
				'users/@me/guilds',
				managedKey,
			).catch((e: unknown) => e);
			const context = { operation: 'guilds.list' } as never;
			expect(errorHandlers.AUTH_ERROR.match(hubError as Error)).toBe(true);
			expect(errorHandlers.AUTH_ERROR.match(discordError as Error)).toBe(true);
			await errorHandlers.AUTH_ERROR.handler(hubError as Error, context);
			await errorHandlers.AUTH_ERROR.handler(discordError as Error, context);
			expect(warn.mock.calls[0]?.[0]).toContain('hub.projectApiKey');
			expect(warn.mock.calls[1]?.[0]).toContain('bot token');
			warn.mockRestore();
		});

		describe('deadline', () => {
			beforeEach(() => jest.useFakeTimers());
			afterEach(() => jest.useRealTimers());

			it('gives up on a Hub that never answers, and does not send a write again', async () => {
				globalThis.fetch = ((_url: string | URL, init?: RequestInit) => {
					calls.push({
						url: String(_url),
						method: 'POST',
						headers: {},
						body: undefined,
					});
					return new Promise<Response>((_resolve, reject) => {
						init?.signal?.addEventListener('abort', () =>
							reject(new DOMException('aborted', 'AbortError')),
						);
					});
				}) as typeof fetch;
				const pending = makeDiscordRequest('channels/1/messages', managedKey, {
					method: 'POST',
					body: { content: 'x' },
				}).catch((e: unknown) => e);
				await jest.advanceTimersByTimeAsync(DISCORD_MANAGED_TIMEOUT_MS + 1);
				const error = await pending;
				expect(error).toMatchObject({ code: 'hub_timeout' });
				expect((error as Error).message).toContain(
					'check before sending it again',
				);
				expect(calls).toHaveLength(1);
			});

			it('also covers a Hub that answers but never finishes the body', async () => {
				let aborted = false;
				globalThis.fetch = (async (_url: string | URL, init?: RequestInit) => {
					init?.signal?.addEventListener('abort', () => {
						aborted = true;
					});
					// Headers arrive; the body never ends.
					return new Response(new ReadableStream({ start() {} }), {
						status: 200,
					});
				}) as typeof fetch;
				const pending = makeDiscordRequest(
					'users/@me/guilds',
					managedKey,
				).catch((e: unknown) => e);
				await jest.advanceTimersByTimeAsync(DISCORD_MANAGED_TIMEOUT_MS + 1);
				const error = await pending;
				expect(error).toMatchObject({ code: 'hub_timeout' });
				expect((error as Error).message).toContain('Try again');
				expect(aborted).toBe(true);
			});
		});

		it('refuses multipart uploads in managed mode', async () => {
			await expect(
				makeDiscordRequest('channels/1/messages', managedKey, {
					method: 'POST',
					formData: { 'files[0]': new Blob(['x']) },
				}),
			).rejects.toMatchObject({ code: 'managed_multipart_unsupported' });
			expect(calls).toHaveLength(0);
		});
	});
});

describe('Discord key builder', () => {
	const plugin = discord({ authType: 'managed' });
	const keyBuilder = plugin.keyBuilder as (
		ctx: unknown,
		source: 'endpoint' | 'webhook',
	) => Promise<string>;

	it('packs Hub config and tenant for managed endpoints, without fetching any token', async () => {
		const keys = {
			get_access_token: jest.fn(),
			get_api_key: jest.fn(),
		};
		const key = await keyBuilder(
			{ authType: 'managed', hub: HUB, tenantId: 'tenant-42', keys },
			'endpoint',
		);
		expect(unpackDiscordCredentials(key)).toEqual({
			mode: 'managed',
			managed: {
				kind: 'discord_managed',
				tenantId: 'tenant-42',
				hub: {
					apiUrl: HUB.apiUrl,
					projectApiKey: HUB.projectApiKey,
					instanceKey: 'inst-1',
				},
			},
		});
		expect(keys.get_access_token).not.toHaveBeenCalled();
		expect(keys.get_api_key).not.toHaveBeenCalled();
	});

	it('asks for Hub config when managed mode has none', async () => {
		await expect(
			keyBuilder(
				{ authType: 'managed', tenantId: 'tenant-42', keys: {} },
				'endpoint',
			),
		).rejects.toThrow('Pass hub');
	});

	it('still reads the bot token for api_key', async () => {
		const byo = discord();
		expect(byo.options?.authType).toBe('api_key');
		const key = await (
			byo.keyBuilder as (ctx: unknown, s: 'endpoint') => Promise<string>
		)(
			{
				authType: 'api_key',
				tenantId: 'default',
				keys: { get_api_key: async () => 'bot-token' },
			},
			'endpoint',
		);
		expect(key).toBe('bot-token');
	});

	it('offers managed next to api_key, guild_id optional on both', () => {
		expect(Object.keys(plugin.authConfig ?? {})).toEqual([
			'api_key',
			'managed',
		]);
	});
});
