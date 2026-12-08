import type { KeyObject } from 'node:crypto';
import { createHash, generateKeyPairSync, sign } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import type { KreaContext } from './index';
import { krea } from './index';
import type { KreaJwk } from './webhooks';
import {
	fetchKreaSigningKeys,
	kreaWebhookSchemas,
	kreaWebhooksNested,
	matchKreaWebhook,
	resetKreaSigningKeys,
	verifyKreaWebhookSignature,
} from './webhooks';

// The payload in Krea's webhook docs
// (https://www.krea.ai/docs/developers/webhooks#webhook-payload).
const documented = {
	created_at: '2025-01-15T10:30:00.000Z',
	completed_at: '2025-01-15T10:30:05.000Z',
	job_id: '550e8400-e29b-41d4-a716-446655440000',
	status: 'completed',
	type: 'flux',
	result: { urls: ['https://gen.krea.ai/images/550e8400.png'] },
	progress: null,
};

const URL = 'https://hooks.example.com/krea?tenantId=default';
const pair = generateKeyPairSync('ed25519');
const jwk = pair.publicKey.export({ format: 'jwk' }) as KreaJwk;
const other = generateKeyPairSync('ed25519');
const otherJwk = other.publicKey.export({ format: 'jwk' }) as KreaJwk;

function signed(
	payload: unknown,
	options: {
		key?: KeyObject;
		url?: string;
		metadata?: string;
		timestamp?: number;
	} = {},
) {
	const rawBody = JSON.stringify(payload);
	const timestamp = String(options.timestamp ?? Math.floor(Date.now() / 1000));
	const url = options.url ?? URL;
	const metadata = options.metadata ?? '';
	const digest = createHash('sha256')
		.update(`${timestamp}\n${url}\n${metadata}\n${rawBody}`)
		.digest('hex');
	const signature = sign(
		null,
		Buffer.from(digest),
		options.key ?? pair.privateKey,
	).toString('hex');
	const headers: Record<string, string> = {
		'content-type': 'application/json',
		'X-Krea-Webhook-Timestamp': timestamp,
		'X-Krea-Webhook-Url': url,
		'X-Krea-Webhook-Signature': signature,
	};
	if (options.metadata !== undefined) {
		headers['X-Krea-Webhook-Metadata'] = options.metadata;
	}
	return { rawBody, payload, headers };
}

function jwksResponse(keys: KreaJwk[]) {
	return new Response(JSON.stringify({ keys }), {
		status: 200,
		headers: { 'content-type': 'application/json' },
	});
}

const realFetch = global.fetch;
let fetchMock: jest.Mock;

beforeEach(() => {
	resetKreaSigningKeys();
	fetchMock = jest.fn(async () => jwksResponse([jwk]));
	global.fetch = fetchMock as unknown as typeof fetch;
});

afterEach(() => {
	global.fetch = realFetch;
});

describe('verifyKreaWebhookSignature', () => {
	it('accepts the documented payload signed by a key in the set', async () => {
		await expect(
			verifyKreaWebhookSignature(signed(documented), { jwks: [jwk] }),
		).resolves.toEqual({ valid: true });
	});

	it('accepts a signature from any key in the set', async () => {
		await expect(
			verifyKreaWebhookSignature(
				signed(documented, { key: other.privateKey }),
				{
					jwks: [jwk, otherJwk],
				},
			),
		).resolves.toEqual({ valid: true });
	});

	it('hashes the metadata header when Krea sends one', async () => {
		const request = signed(documented, { metadata: 'reserved' });
		await expect(
			verifyKreaWebhookSignature(request, { jwks: [jwk] }),
		).resolves.toEqual({ valid: true });
		const { 'X-Krea-Webhook-Metadata': _dropped, ...headers } = request.headers;
		await expect(
			verifyKreaWebhookSignature({ ...request, headers }, { jwks: [jwk] }),
		).resolves.toMatchObject({ valid: false });
	});

	it('refuses a changed body', async () => {
		const request = signed(documented);
		await expect(
			verifyKreaWebhookSignature(
				{ ...request, rawBody: request.rawBody.replace('flux', 'sdxl') },
				{ jwks: [jwk] },
			),
		).resolves.toEqual({
			valid: false,
			error: 'Invalid Krea webhook signature',
		});
	});

	it('refuses a key that is not in the set', async () => {
		await expect(
			verifyKreaWebhookSignature(
				signed(documented, { key: other.privateKey }),
				{
					jwks: [jwk],
				},
			),
		).resolves.toMatchObject({ valid: false });
	});

	it('refuses a delivery for another webhook URL when the URL is known', async () => {
		const request = signed(documented, {
			url: 'https://elsewhere.example.com/hook',
		});
		await expect(
			verifyKreaWebhookSignature(request, { jwks: [jwk], webhookUrl: URL }),
		).resolves.toEqual({
			valid: false,
			error: 'Krea webhook was sent for a different webhook URL',
		});
		await expect(
			verifyKreaWebhookSignature(request, { jwks: [jwk] }),
		).resolves.toEqual({ valid: true });
	});

	it('refuses a timestamp more than 5 minutes off', async () => {
		const now = Date.now();
		const request = signed(documented, {
			timestamp: Math.floor(now / 1000) - 301,
		});
		await expect(
			verifyKreaWebhookSignature(request, { jwks: [jwk], now }),
		).resolves.toEqual({
			valid: false,
			error: 'Krea webhook timestamp is outside the 5 minute window',
		});
	});

	it('refuses missing headers, a missing raw body and a non-hex signature', async () => {
		const request = signed(documented);
		await expect(
			verifyKreaWebhookSignature({ ...request, headers: {} }, { jwks: [jwk] }),
		).resolves.toEqual({
			valid: false,
			error: 'Missing Krea webhook signature headers',
		});
		await expect(
			verifyKreaWebhookSignature(
				{ headers: request.headers, rawBody: undefined },
				{ jwks: [jwk] },
			),
		).resolves.toMatchObject({ valid: false });
		await expect(
			verifyKreaWebhookSignature(
				{
					...request,
					headers: { ...request.headers, 'X-Krea-Webhook-Signature': 'zz' },
				},
				{ jwks: [jwk] },
			),
		).resolves.toEqual({
			valid: false,
			error: 'Krea webhook signature is not hex Ed25519',
		});
	});

	it('trusts a delivery the Hub already verified', async () => {
		await expect(
			verifyKreaWebhookSignature({ headers: {}, hubVerified: true }),
		).resolves.toEqual({ valid: true });
	});
});

describe('fetchKreaSigningKeys', () => {
	it("fetches Krea's JWKS once and keeps it for an hour", async () => {
		const now = Date.now();
		await fetchKreaSigningKeys(now);
		await fetchKreaSigningKeys(now + 59 * 60 * 1000);
		expect(fetchMock).toHaveBeenCalledTimes(1);
		expect(fetchMock.mock.calls[0]?.[0]).toBe(
			'https://api.krea.ai/.well-known/jwks.json',
		);
		await fetchKreaSigningKeys(now + 61 * 60 * 1000);
		expect(fetchMock).toHaveBeenCalledTimes(2);
	});

	it('keeps using a set under 24 hours old when a refetch fails', async () => {
		const now = Date.now();
		const [loaded] = await fetchKreaSigningKeys(now);
		fetchMock.mockImplementation(async () => new Response('', { status: 503 }));
		await expect(
			fetchKreaSigningKeys(now + 2 * 60 * 60 * 1000),
		).resolves.toEqual([loaded]);
		await expect(
			fetchKreaSigningKeys(now + 25 * 60 * 60 * 1000),
		).rejects.toThrow('Krea JWKS fetch failed with HTTP 503');
	});

	it('waits a minute after a failed fetch before trying again', async () => {
		const now = Date.now();
		fetchMock.mockImplementation(async () => new Response('', { status: 500 }));
		await expect(fetchKreaSigningKeys(now)).rejects.toThrow('HTTP 500');
		await expect(fetchKreaSigningKeys(now + 30_000)).rejects.toThrow(
			'under a minute ago',
		);
		expect(fetchMock).toHaveBeenCalledTimes(1);
		fetchMock.mockImplementation(async () => jwksResponse([jwk]));
		await expect(fetchKreaSigningKeys(now + 61_000)).resolves.toHaveLength(1);
	});

	it('treats a set without an Ed25519 key as a failed load', async () => {
		fetchMock.mockImplementation(async () =>
			jwksResponse([{ kty: 'OKP', crv: 'X25519', x: jwk.x }]),
		);
		await expect(fetchKreaSigningKeys()).rejects.toThrow(
			'without an Ed25519 key',
		);
	});
});

describe('webhooks', () => {
	const ctx = (options = {}) =>
		({ tenantId: 'default', options }) as unknown as KreaContext;

	it('matches a signed job delivery only', () => {
		const request = signed(documented);
		expect(
			matchKreaWebhook({ headers: request.headers, body: request.rawBody }),
		).toBe(true);
		expect(matchKreaWebhook({ headers: {}, body: request.rawBody })).toBe(
			false,
		);
		expect(
			matchKreaWebhook({
				headers: request.headers,
				body: { ...documented, status: 'processing' },
			}),
		).toBe(false);
	});

	it.each([
		['completed', kreaWebhooksNested.jobs.completed],
		['failed', kreaWebhooksNested.jobs.failed],
		['cancelled', kreaWebhooksNested.jobs.cancelled],
	] as const)('routes a %s job to its own event', (status, event) => {
		const body = { ...documented, status };
		expect(event.match({ headers: {}, body })).toBe(true);
		for (const otherEvent of Object.values(kreaWebhooksNested.jobs)) {
			if (otherEvent !== event) {
				expect(otherEvent.match({ headers: {}, body })).toBe(false);
			}
		}
		expect(
			kreaWebhookSchemas[`jobs.${status}`].payload.safeParse(body).success,
		).toBe(true);
	});

	it('answers a signed delivery with the job', async () => {
		const request = signed(documented);
		await expect(
			kreaWebhooksNested.jobs.completed.handler(ctx(), {
				...request,
				payload: documented,
			} as Parameters<typeof kreaWebhooksNested.jobs.completed.handler>[1]),
		).resolves.toEqual({ success: true, data: documented });
	});

	it("refuses a delivery for another URL than the default tenant's webhookUrl", async () => {
		const request = signed(documented, {
			url: 'https://elsewhere.example.com/',
		});
		await expect(
			kreaWebhooksNested.jobs.completed.handler(ctx({ webhookUrl: URL }), {
				...request,
				payload: documented,
			} as Parameters<typeof kreaWebhooksNested.jobs.completed.handler>[1]),
		).resolves.toEqual({
			success: false,
			statusCode: 401,
			error: 'Krea webhook was sent for a different webhook URL',
		});
	});

	// The signed URL names the tenant it was sent for; another tenant can't replay it.
	it.each([
		['acme', 'https://hooks.example.com/krea?tenantId=acme', true],
		['globex', 'https://hooks.example.com/krea?tenantId=acme', false],
		['default', 'https://hooks.example.com/krea?tenantId=acme', false],
		['acme', 'https://hooks.example.com/krea', false],
		['default', 'https://hooks.example.com/krea', true],
	] as const)(
		'tenant %s, delivery signed for %s: accepted %s',
		async (tenantId, url, accepted) => {
			const request = signed(documented, { url });
			const result = await kreaWebhooksNested.jobs.completed.handler(
				{ tenantId, options: {} } as unknown as KreaContext,
				{
					...request,
					payload: documented,
				} as Parameters<typeof kreaWebhooksNested.jobs.completed.handler>[1],
			);
			expect(result).toEqual(
				accepted
					? { success: true, data: documented }
					: {
							success: false,
							statusCode: 401,
							error: 'Krea webhook was signed for another tenant',
						},
			);
		},
	);

	it('throws when the keys cannot load, so Krea retries', async () => {
		fetchMock.mockImplementation(async () => new Response('', { status: 502 }));
		const request = signed(documented);
		await expect(
			kreaWebhooksNested.jobs.completed.handler(ctx(), {
				...request,
				payload: documented,
			} as Parameters<typeof kreaWebhooksNested.jobs.completed.handler>[1]),
		).rejects.toThrow("Could not load Krea's signing keys");
	});

	it('answers a signed delivery through processWebhook', async () => {
		const corsair = createCorsair({ plugins: [krea({ webhookUrl: URL })] });
		const request = signed(documented);
		const result = await processWebhook(
			corsair,
			request.headers,
			request.rawBody,
		);
		expect(result).toMatchObject({
			plugin: 'krea',
			action: 'jobs.completed',
			response: { success: true },
		});
	});
});

// Rule 21: Hub stores a delivery's headers for retries without those matching this
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER) and names the plugin when it
// replays one, so a retry has to route on the body alone.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

describe('Hub retries', () => {
	it('drops the signature header and keeps the timestamp and URL', () => {
		const retry = Object.fromEntries(
			Object.entries(signed(documented).headers).filter(
				([name]) => !HUB_UNSTORED_HEADER.test(name),
			),
		);
		expect(Object.keys(retry)).toEqual([
			'content-type',
			'X-Krea-Webhook-Timestamp',
			'X-Krea-Webhook-Url',
		]);
	});

	it.each([
		['jobs.completed', 'completed'],
		['jobs.failed', 'failed'],
		['jobs.cancelled', 'cancelled'],
	])(
		'routes a Hub retry of %s that carries no signature header',
		async (action, status) => {
			const fetchSpy = jest.spyOn(globalThis, 'fetch');
			const body = { ...documented, status };
			const retry = Object.fromEntries(
				Object.entries(signed(body).headers).filter(
					([name]) => !HUB_UNSTORED_HEADER.test(name),
				),
			);
			const result = await processWebhook(
				createCorsair({ plugins: [krea({ webhookUrl: URL })] }),
				retry,
				JSON.stringify(body),
				undefined,
				{ plugin: 'krea', hubVerified: true },
			);
			expect(result).toMatchObject({
				plugin: 'krea',
				action,
				response: { success: true },
			});
			// Hub verified the first delivery: no signing keys are fetched for the retry.
			expect(fetchSpy).not.toHaveBeenCalled();
			fetchSpy.mockRestore();
		},
	);
});

