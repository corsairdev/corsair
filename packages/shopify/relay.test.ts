import { ReconnectRequiredError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import {
	makeShopifyGraphqlRequest,
	packShopifyManagedKey,
	SHOPIFY_API_VERSION,
	ShopifyAPIError,
	unpackShopifyManagedKey,
} from './client';

const HUB = {
	apiUrl: 'https://auth.corsair.dev/',
	projectApiKey: 'ck_project',
	instanceKey: 'main',
};
const relay = { tenantId: 'personal', hub: HUB };

type Sent = { url: string; init: RequestInit };
let sent: Sent[] = [];
const realFetch = global.fetch;

// unknown: the stub returns only what the relay reads from a Response.
function answer(status: number, payload: unknown): void {
	global.fetch = (async (url: string, init: RequestInit) => {
		sent.push({ url: String(url), init });
		return {
			status,
			text: async () => JSON.stringify(payload),
		};
	}) as unknown as typeof fetch;
}

beforeEach(() => {
	sent = [];
});
afterEach(() => {
	global.fetch = realFetch;
});

const ask = () =>
	makeShopifyGraphqlRequest<{ shop: { name: string } }>({
		shopDomain: 'acme.myshopify.com',
		accessToken: 'shpat_store',
		query: '{ shop { name } }',
		variables: { first: 1 },
		replaySafe: true,
		relay,
	});

describe('one click: calls go through Hub', () => {
	it("sends the call to Hub's relay with the store token, never to Shopify", async () => {
		answer(200, {
			status: 200,
			body: {
				data: { shop: { name: 'Acme' } },
				extensions: { cost: { throttleStatus: { currentlyAvailable: 990 } } },
			},
		});
		const result = await ask();
		expect(result).toEqual({
			data: { shop: { name: 'Acme' } },
			currentlyAvailable: 990,
		});
		expect(sent).toHaveLength(1);
		expect(sent[0]!.url).toBe(
			'https://auth.corsair.dev/managed/shopify/graphql',
		);
		const headers = sent[0]!.init.headers as Record<string, string>;
		expect(headers.authorization).toBe('Bearer ck_project');
		expect(headers['x-corsair-instance-key']).toBe('main');
		expect(headers['x-shopify-access-token']).toBe('shpat_store');
		expect(JSON.parse(String(sent[0]!.init.body))).toEqual({
			tenantId: 'personal',
			shop: 'acme.myshopify.com',
			apiVersion: SHOPIFY_API_VERSION,
			query: '{ shop { name } }',
			variables: { first: 1 },
		});
	});

	it("turns Shopify's HTTP errors into the same ApiError a direct call gives", async () => {
		answer(200, {
			status: 401,
			body: { errors: '[API] Invalid API key or access token' },
		});
		const unauthorized = await ask().catch((e: unknown) => e);
		expect(unauthorized).toBeInstanceOf(ApiError);
		expect((unauthorized as ApiError).status).toBe(401);

		answer(200, { status: 429, body: {}, retryAfter: '2.0' });
		const throttled = await ask().catch((e: unknown) => e);
		expect(throttled).toBeInstanceOf(ApiError);
		expect((throttled as ApiError).status).toBe(429);
		expect((throttled as ApiError).retryAfter).toBe(2000);
	});

	it('still reads GraphQL errors out of a 200 body', async () => {
		answer(200, {
			status: 200,
			body: {
				errors: [{ message: 'Throttled', extensions: { code: 'THROTTLED' } }],
			},
		});
		const error = await ask().catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ShopifyAPIError);
		expect((error as ShopifyAPIError).code).toBe('THROTTLED');
	});

	it('asks to reconnect when Hub says the store is no longer connected', async () => {
		answer(401, {
			error: 'Shopify is not connected for this tenant',
			errorType: 'reconnect_required',
			connectUrl: 'https://hub.corsair.dev/connect/x',
			plugin: 'shopify',
			tenantId: 'personal',
		});
		await expect(ask()).rejects.toBeInstanceOf(ReconnectRequiredError);
	});

	it("reports Hub's own refusals without treating them as a bad store token", async () => {
		answer(401, { error: 'Invalid environment API key' });
		const badKey = await ask().catch((e: unknown) => e);
		expect(badKey).toBeInstanceOf(ShopifyAPIError);
		// Not 401: that status is what triggers a store-token renewal.
		expect((badKey as ShopifyAPIError).status).toBeUndefined();
		expect((badKey as Error).message).toMatch(/Invalid environment API key/);

		answer(403, {
			error: "That store isn't connected for this tenant.",
			code: 'SHOPIFY_SHOP_NOT_CONNECTED',
		});
		const other = await ask().catch((e: unknown) => e);
		expect((other as ShopifyAPIError).status).toBe(403);
		expect((other as ShopifyAPIError).code).toBe('SHOPIFY_SHOP_NOT_CONNECTED');
	});
});

describe('the one-click key', () => {
	it('round-trips the token with where Hub is', () => {
		const key = packShopifyManagedKey({
			token: 'shpat_x',
			tenantId: 't1',
			hub: { ...HUB, instanceKey: '  ' },
		});
		expect(unpackShopifyManagedKey(key)).toEqual({
			kind: 'shopify_managed',
			token: 'shpat_x',
			tenantId: 't1',
			hub: { apiUrl: HUB.apiUrl, projectApiKey: 'ck_project' },
		});
	});

	it('leaves a plain token alone and refuses a key it cannot read', () => {
		expect(unpackShopifyManagedKey('shpat_plain')).toBeNull();
		expect(() => unpackShopifyManagedKey('{"kind":"other"}')).toThrow(
			/Reconnect Shopify/,
		);
	});
});

describe('one click: renewal and Hub errors', () => {
	it('renews a rejected store token and retries through Hub with the new one', async () => {
		const { call } = await import('./endpoints/call');
		const { z } = await import('zod');
		const answers = [
			{
				status: 401,
				body: { errors: '[API] Invalid API key or access token' },
			},
			{ status: 200, body: { data: { shop: { name: 'Acme' } } } },
		];
		global.fetch = (async (url: string, init: RequestInit) => {
			sent.push({ url: String(url), init });
			const next = answers.shift();
			return { status: 200, text: async () => JSON.stringify(next) };
		}) as unknown as typeof fetch;
		const key = (token: string) =>
			packShopifyManagedKey({ token, tenantId: 'personal', hub: HUB });
		// unknown: a partial endpoint context with what call() reads.
		const ctx = {
			key: key('shpat_old'),
			options: { authType: 'managed' },
			keys: { get_shop_domain: async () => 'acme.myshopify.com' },
			_refreshAuth: async () => key('shpat_new'),
		} as unknown as Parameters<typeof call>[0];
		const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
		const result = await call(
			ctx,
			{ event: 'shop.get', input: z.object({}), output: z.unknown() },
			{},
			() => ({ query: '{ shop { name } }', replaySafe: true }),
			{ shape: (raw) => raw },
		);
		warn.mockRestore();
		expect(result).toEqual({ shop: { name: 'Acme' } });
		expect(sent).toHaveLength(2);
		for (const s of sent) {
			expect(s.url).toBe('https://auth.corsair.dev/managed/shopify/graphql');
		}
		const token = (i: number) =>
			(sent[i]!.init.headers as Record<string, string>)[
				'x-shopify-access-token'
			];
		expect(token(0)).toBe('shpat_old');
		expect(token(1)).toBe('shpat_new');
	});

	it("doesn't treat a non-JSON 401 from Hub or a proxy as a bad store token", async () => {
		global.fetch = (async () => ({
			status: 401,
			text: async () => '<html>Unauthorized</html>',
		})) as unknown as typeof fetch;
		const error = await ask().catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ShopifyAPIError);
		expect((error as ShopifyAPIError).status).toBeUndefined();
	});

	it('reads Retry-After as seconds (Shopify sends "2.0") or an HTTP date, in ms', async () => {
		const { retryAfterMs } = await import('./client');
		expect(retryAfterMs('2')).toBe(2000);
		expect(retryAfterMs('2.0')).toBe(2000);
		expect(retryAfterMs('0.5')).toBe(500);
		expect(retryAfterMs(undefined)).toBeUndefined();
		expect(retryAfterMs('soon')).toBeUndefined();
		const inFive = new Date(Date.now() + 5000).toUTCString();
		expect(retryAfterMs(inFive)).toBeGreaterThan(3000);
	});
});
