import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { phraseEndpointMeta } from './endpoints/catalog';
import { phraseOutputSchemas } from './endpoints/openapi-schema';
import type { PhraseContext, PhraseKeyBuilderContext } from './index';
import { createPhraseOperation, phrase } from './index';
import {
	matchPhraseTenantWebhook,
	matchPhraseWebhook,
	phraseWebhooks,
	verifyPhraseSignature,
} from './webhooks';
import { projectUpdatePayload } from './webhooks/events';

// Hand-written wire cases with literal URLs, bodies and answers from Phrase's
// Strings API docs (https://developers.phrase.com/en/api/strings/getting-started)
// and the 12-08 live trial account (ids and names replaced).

const TOKEN =
	'3f9c2a7d41e8b05c6a1f9e2d7b4c8a03e5f1d6b9c2a7e4f8b1d3c5a7e9f2b4d6';
const PROJECT_ID = 'b03a7454e684c6f116ca8052fb677016';
const EU = 'https://api.phrase.com/v2';
const US = 'https://api.us.app.phrase.com/v2';

const ctx = (options: PhraseContext['options'] = {}, extra = {}) =>
	({
		key: TOKEN,
		options,
		$getAccountId: async () => 'test-account',
		...extra,
	}) as PhraseContext;

const headersOf = (call: unknown[] | undefined) =>
	new Headers((call?.[1] as RequestInit | undefined)?.headers);

afterEach(() => {
	jest.restoreAllMocks();
	jest.useRealTimers();
});

/** A key as keys.list answered it live (12-08). */
const KEY = {
	id: '3608d6c67b010ac76241333338324f72',
	name: 'checkout.pay_button',
	description: 'Label of the pay button on the checkout page',
	name_hash: '3bf44933a4839a829301bcdba97c320d',
	plural: false,
	use_ordinal_rules: false,
	tags: ['checkout'],
	data_type: 'string',
	created_at: '2026-12-08T19:18:45Z',
	updated_at: '2026-12-08T19:18:45Z',
	max_characters_allowed: 0,
};

it('lists keys with the documented paging and sort values, the token header and a User-Agent', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json([KEY]));
	const result = await createPhraseOperation('keys.list')(ctx(), {
		project_id: PROJECT_ID,
		page: 2,
		per_page: 100,
		sort: 'updated_at',
		order: 'desc',
		q: 'checkout.*',
	});
	expect(result).toEqual([KEY]);
	expect(String(fetch.mock.calls[0]?.[0])).toBe(
		`${EU}/projects/${PROJECT_ID}/keys?page=2&per_page=100&sort=updated_at&order=desc&q=checkout.*`,
	);
	const headers = headersOf(fetch.mock.calls[0]);
	expect(headers.get('authorization')).toBe(`token ${TOKEN}`);
	// Phrase answers 400 without a User-Agent naming the client.
	expect(headers.get('user-agent')).toBe('Corsair (https://corsair.dev)');
});

it('sends US data center accounts to api.us.app.phrase.com', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json([]));
	await createPhraseOperation('projects.list')(ctx({ dataCenter: 'us' }), {});
	expect(String(fetch.mock.calls[0]?.[0])).toBe(`${US}/projects`);
});

it("uses a named tenant's stored data center over the factory option; the option serves the default tenant", async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json([]));
	const keys = { get_data_center: async () => 'US' };
	await createPhraseOperation('projects.list')(
		ctx({ dataCenter: 'eu' }, { tenantId: 'acme', keys }),
		{},
	);
	await createPhraseOperation('projects.list')(
		ctx({ dataCenter: 'eu' }, { tenantId: 'default', keys }),
		{},
	);
	expect(String(fetch.mock.calls[0]?.[0])).toBe(`${US}/projects`);
	expect(String(fetch.mock.calls[1]?.[0])).toBe(`${EU}/projects`);
});

it('refuses an unknown data center before any request', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	const keys = { get_data_center: async () => 'ap' };
	const outcome = await createPhraseOperation('projects.list')(
		ctx({}, { tenantId: 'acme', keys }),
		{},
	).catch((error: unknown) => error);
	expect(outcome).toBeInstanceOf(AuthMissingError);
	expect(fetch).not.toHaveBeenCalled();
});

it('creates a tag with the documented JSON body', async () => {
	const tag = {
		name: 'checkout',
		keys_count: 0,
		created_at: '2026-12-08T19:20:02Z',
		updated_at: '2026-12-08T19:20:02Z',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(tag, { status: 201 }));
	await expect(
		createPhraseOperation('tags.create')(ctx(), {
			project_id: PROJECT_ID,
			name: 'checkout',
		}),
	).resolves.toEqual(tag);
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe(`${EU}/projects/${PROJECT_ID}/tags`);
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'checkout' });
	expect(headersOf(fetch.mock.calls[0]).get('content-type')).toBe(
		'application/json',
	);
});

it('deletes a key on a branch; Phrase answers 204 with no body', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await createPhraseOperation('keys.delete')(ctx(), {
		project_id: PROJECT_ID,
		id: KEY.id,
		branch: 'checkout-flow',
	});
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe(
		`${EU}/projects/${PROJECT_ID}/keys/${KEY.id}?branch=checkout-flow`,
	);
	expect(init?.method).toBe('DELETE');
});

it('deletes keys by query, and refuses a call without one (an empty query matches every key)', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ records_affected: 2 }));
	await expect(
		createPhraseOperation('keys.deleteMany')(ctx(), {
			project_id: PROJECT_ID,
			q: `ids:${KEY.id},2b4d6f8a0c1e3a5b7d9f1a3c5e7b9d1f`,
		}),
	).resolves.toEqual({ records_affected: 2 });
	expect(String(fetch.mock.calls[0]?.[0])).toBe(
		`${EU}/projects/${PROJECT_ID}/keys?q=ids%3A${KEY.id}%2C2b4d6f8a0c1e3a5b7d9f1a3c5e7b9d1f`,
	);
	fetch.mockClear();
	await expect(
		createPhraseOperation('keys.deleteMany')(ctx(), {
			project_id: PROJECT_ID,
		} as never),
	).rejects.toThrow();
	expect(fetch).not.toHaveBeenCalled();
});

it("puts Phrase's field validation errors in the message and leaves the token out", async () => {
	// The live 422 for webhooks.create with an event Phrase does not offer (12-08).
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{
				message: 'Validation failed',
				errors: [
					{
						resource: 'Webhook',
						field: 'events',
						message: 'tags:create is not valid',
					},
				],
			},
			{ status: 422 },
		),
	);
	const outcome = await createPhraseOperation('webhooks.create')(ctx(), {
		project_id: PROJECT_ID,
		callback_url: 'https://hooks.acme-corp.test/phrase',
		events: 'tags:create',
	}).catch((error: unknown) => error);
	expect(outcome).toBeInstanceOf(ApiError);
	expect((outcome as ApiError).status).toBe(422);
	// The field and Phrase's reason stay; the value the caller sent is masked.
	expect((outcome as Error).message).toBe(
		'Phrase Strings 422: Validation failed: events: [REDACTED] is not valid',
	);
	expect(JSON.stringify(outcome)).not.toContain(TOKEN);
});

it('waits for X-Rate-Limit-Reset (a UNIX timestamp) after a 429, not the 1-second fallback, then retries', async () => {
	// 980 ms into a second: the reset two seconds on is 1,020 ms away, so a
	// request that ignored it and waited the 1,000 ms fallback would differ.
	jest.useFakeTimers({ now: 1796741126 * 1000 + 980 });
	const reset = 1796741126 + 2;
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ message: 'Rate limit exceeded' },
				{
					status: 429,
					headers: {
						'X-Rate-Limit-Limit': '1000',
						'X-Rate-Limit-Remaining': '0',
						'X-Rate-Limit-Reset': String(reset),
						'X-Rate-Limit-Reason': 'global-rate',
					},
				},
			),
		)
		.mockResolvedValueOnce(Response.json([]));
	const pending = createPhraseOperation('projects.list')(ctx(), {});
	await jest.advanceTimersByTimeAsync(1_000);
	// Past the fallback's deadline, before the reset: no retry yet.
	expect(fetch).toHaveBeenCalledTimes(1);
	await jest.advanceTimersByTimeAsync(20);
	await expect(pending).resolves.toEqual([]);
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('keeps the HTTP reason phrase out of errors: a fixed label for the status', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response('{}', {
			status: 422,
			statusText: 'Rejected ana@acme-corp.test',
			headers: { 'content-type': 'application/json' },
		}),
	);
	const outcome = await createPhraseOperation('projects.list')(ctx(), {}).catch(
		(error: unknown) => error,
	);
	expect(outcome).toBeInstanceOf(ApiError);
	expect((outcome as Error).message).toBe(
		'Phrase Strings 422: Unprocessable Entity',
	);
	expect((outcome as ApiError).statusText).toBe('Unprocessable Entity');
	expect(JSON.stringify(outcome)).not.toContain('ana@acme-corp.test');
});

it('attaches a Figma attachment to a key: the key ID goes in the body (the route has no {id})', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await createPhraseOperation('figmaAttachments.attachToKey')(ctx(), {
		project_id: PROJECT_ID,
		figma_attachment_id: '5c7e9a1c3e5a7c9e1a3c5e7a9c1e3a5c',
		id: KEY.id,
	});
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe(
		`${EU}/projects/${PROJECT_ID}/figma_attachments/5c7e9a1c3e5a7c9e1a3c5e7a9c1e3a5c/keys`,
	);
	expect((init as RequestInit).method).toBe('POST');
	expect(JSON.parse(String((init as RequestInit).body))).toEqual({
		id: KEY.id,
	});
});

it('reads quality scores as numbers, and an error answer only when it has `error`', () => {
	const schema = phraseOutputSchemas['translations.getQualityScores'];
	expect(
		schema?.safeParse({
			data: {
				translations: [{ id: 'a1b2c3d4', engine: 'phrase-qps', score: 0.92 }],
			},
			errors: [],
		}).success,
	).toBe(true);
	expect(
		schema?.safeParse({
			error: { message: 'Quality scoring is not enabled', code: 'forbidden' },
		}).success,
	).toBe(true);
	expect(
		schema?.safeParse({
			data: { translations: [{ id: 'a1b2c3d4', score: 'high' }] },
		}).success,
	).toBe(false);
});

it('rates jobs.complete destructive: a Repo Sync with the job_completed trigger exports on completion', () => {
	expect(phraseEndpointMeta['jobs.complete'].riskLevel).toBe('destructive');
});

it("accepts only Phrase's project:update event name in the projects.updated payload", () => {
	expect(
		projectUpdatePayload.shape.event.safeParse('project:update').success,
	).toBe(true);
	expect(projectUpdatePayload.shape.event.safeParse(42).success).toBe(false);
});

it('reports whether a comment is read: Phrase answers 204 when read and 404 when unread', async () => {
	const input = {
		project_id: PROJECT_ID,
		key_id: KEY.id,
		id: '3d5f7b9d1f3b5d7f9b1d3f5b7d9f1b3d',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(
			Response.json({ message: 'Not Found' }, { status: 404 }),
		)
		.mockResolvedValueOnce(
			Response.json({ message: 'Forbidden' }, { status: 403 }),
		);
	const checkRead = createPhraseOperation('comments.checkRead');
	await expect(checkRead(ctx(), input)).resolves.toEqual({ read: true });
	await expect(checkRead(ctx(), input)).resolves.toEqual({ read: false });
	// Any other answer stays an error.
	await expect(checkRead(ctx(), input)).rejects.toMatchObject({ status: 403 });
	expect(String(fetch.mock.calls[0]?.[0])).toBe(
		`${EU}/projects/${PROJECT_ID}/keys/${KEY.id}/comments/${input.id}/read`,
	);
});

it("updates and deletes a screenshot marker on the marker's own route (the spec's id-less route answers 404)", async () => {
	const screenshot = '5a7c9e1a3c5e7a9c1e3a5c7e9a1c3e5a';
	const marker = '7b9d1f3b5d7f9b1d3f5b7d9f1b3d5f7b';
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				id: marker,
				presentation: { x: 1, y: 1, w: 2, h: 2 },
				presentation_type: 'default',
				created_at: '2026-12-08T20:10:02Z',
				updated_at: '2026-12-08T20:10:04Z',
			}),
		)
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await createPhraseOperation('screenshotMarkers.update')(ctx(), {
		project_id: PROJECT_ID,
		screenshot_id: screenshot,
		id: marker,
		presentation: '{ "x": 1, "y": 1, "w": 2, "h": 2 }',
	});
	await createPhraseOperation('screenshotMarkers.delete')(ctx(), {
		project_id: PROJECT_ID,
		screenshot_id: screenshot,
		id: marker,
	});
	const route = `${EU}/projects/${PROJECT_ID}/screenshots/${screenshot}/markers/${marker}`;
	expect(String(fetch.mock.calls[0]?.[0])).toBe(route);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('PATCH');
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
		presentation: '{ "x": 1, "y": 1, "w": 2, "h": 2 }',
	});
	expect(String(fetch.mock.calls[1]?.[0])).toBe(route);
	expect(fetch.mock.calls[1]?.[1]?.method).toBe('DELETE');
});

describe('a named tenant', () => {
	it('uses its stored access token over the factory key; the factory key serves the default tenant', async () => {
		jest.spyOn(globalThis, 'fetch');
		const keyBuilder = phrase({ key: 'factory-token' })
			.keyBuilder as unknown as (
			ctx: PhraseKeyBuilderContext,
			source: 'endpoint' | 'webhook',
		) => Promise<string>;
		const keys = { get_api_key: async () => TOKEN };
		await expect(
			keyBuilder(
				{ tenantId: 'acme', keys } as unknown as PhraseKeyBuilderContext,
				'endpoint',
			),
		).resolves.toBe(TOKEN);
		await expect(
			keyBuilder(
				{ tenantId: 'default', keys } as unknown as PhraseKeyBuilderContext,
				'endpoint',
			),
		).resolves.toBe('factory-token');
	});
});

describe('webhooks', () => {
	const SECRET = 'whsec-acme-phrase-test-secret-1';
	const OTHER_SECRET = 'whsec-acme-phrase-test-secret-2';
	const SENT_AT = '2026-12-08T19:18:45Z';
	/** The keys:create delivery from the live check (12-08), ids and names replaced. */
	const BODY = JSON.stringify({
		event: 'keys:create',
		message:
			'Jordan Lee created key checkout.pay_button in project Acme Checkout',
		sent_at: SENT_AT,
		user: {
			id: '4b900420b2372c07e4ec8a65083c9988',
			username: 'jordan-lee',
			name: 'Jordan Lee',
			gravatar_uid: '0b4c20a2b5573aea807781d34d974a7e',
		},
		project: {
			id: PROJECT_ID,
			name: 'Acme Checkout',
			slug: 'acme-checkout',
			main_format: null,
			project_image_url: null,
			created_at: '2026-12-08T18:46:01Z',
			updated_at: SENT_AT,
			point_of_contact: null,
		},
		branch: null,
		key: { ...KEY },
	});
	const sign = (body: string, secret: string) =>
		createHmac('sha256', secret).update(body, 'utf8').digest('base64');
	const request = (body: string, signature: string) => ({
		headers: {
			'content-type': 'application/json',
			'user-agent': 'PhraseApp',
			'x-phraseapp-event': 'keys:create',
			'x-phraseapp-signature': signature,
		},
		body,
		rawBody: body,
		payload: JSON.parse(body),
	});
	const keyCreated = phraseWebhooks.keys.created;
	const handle = (secret: string, body: string, signature: string) =>
		keyCreated.handler(
			{ key: secret } as never,
			request(body, signature) as never,
		);

	beforeEach(() => {
		jest.useFakeTimers({ now: new Date('2026-12-08T19:18:50Z') });
	});

	it('verifies the base64 HMAC-SHA256 of the raw body, as Phrase sends it (live 12-08)', async () => {
		expect(sign(BODY, SECRET)).toMatch(/^[A-Za-z0-9+/]{43}=$/);
		expect(verifyPhraseSignature(BODY, sign(BODY, SECRET), SECRET)).toBe(true);
		// Phrase's header table says "hex digest"; its examples and live deliveries are base64.
		const hex = createHmac('sha256', SECRET).update(BODY).digest('hex');
		expect(verifyPhraseSignature(BODY, hex, SECRET)).toBe(false);
		const outcome = await handle(SECRET, BODY, sign(BODY, SECRET));
		expect(outcome).toMatchObject({
			success: true,
			data: { event: 'keys:create', key: { name: 'checkout.pay_button' } },
		});
	});

	it('refuses a tampered body, another secret, and a missing signature with 401', async () => {
		const signature = sign(BODY, SECRET);
		const tampered = BODY.replace('checkout.pay_button', 'checkout.refund');
		await expect(handle(SECRET, tampered, signature)).resolves.toMatchObject({
			success: false,
			statusCode: 401,
		});
		await expect(handle(OTHER_SECRET, BODY, signature)).resolves.toMatchObject({
			success: false,
			statusCode: 401,
		});
		await expect(handle(SECRET, BODY, '')).resolves.toMatchObject({
			success: false,
			statusCode: 401,
		});
	});

	it('verifies two webhooks created with different secrets when both are stored (X13)', async () => {
		const both = `${SECRET} ${OTHER_SECRET}`;
		await expect(handle(both, BODY, sign(BODY, SECRET))).resolves.toMatchObject(
			{
				success: true,
			},
		);
		await expect(
			handle(both, BODY, sign(BODY, OTHER_SECRET)),
		).resolves.toMatchObject({ success: true });
		await expect(
			handle(both, BODY, sign(BODY, 'a-third-secret')),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	});

	it('refuses a signed delivery replayed more than an hour after its sent_at', async () => {
		jest.setSystemTime(new Date('2026-12-08T20:30:00Z'));
		await expect(
			handle(SECRET, BODY, sign(BODY, SECRET)),
		).resolves.toMatchObject({
			success: false,
			statusCode: 401,
			error: 'Stale Phrase webhook delivery',
		});
	});

	it('matches deliveries by X-PhraseApp-Event and routes by the project in the body', () => {
		const delivery = request(BODY, sign(BODY, SECRET));
		expect(matchPhraseWebhook(delivery)).toBe(true);
		expect(keyCreated.match(delivery)).toBe(true);
		expect(phraseWebhooks.keys.deleted.match(delivery)).toBe(false);
		expect(matchPhraseTenantWebhook(delivery)).toEqual({
			linkType: 'project_id',
			externalId: PROJECT_ID,
		});
		// The test notification names no project: no tenant from it.
		const test = JSON.stringify({
			event: 'test:event',
			message: 'This is a test notification generated by Phrase',
			sent_at: SENT_AT,
		});
		const testDelivery = {
			headers: { 'x-phraseapp-event': 'test:event' },
			body: test,
		};
		expect(phraseWebhooks.webhooks.tested.match(testDelivery)).toBe(true);
		expect(matchPhraseTenantWebhook(testDelivery)).toBeNull();
		expect(matchPhraseWebhook({ headers: {}, body: BODY })).toBe(false);
	});

	it('takes a delivery Hub verified without checking its signature or age; the same delivery unverified is refused', async () => {
		jest.setSystemTime(new Date('2026-12-08T20:30:00Z'));
		const unsigned = request(BODY, '');
		await expect(
			keyCreated.handler(
				{ key: undefined } as never,
				{ ...unsigned, hubVerified: true } as never,
			),
		).resolves.toMatchObject({
			success: true,
			data: { event: 'keys:create', key: { name: 'checkout.pay_button' } },
		});
		await expect(
			keyCreated.handler({ key: SECRET } as never, unsigned as never),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	});

	// Hub stores a delivery's headers for retries without these
	// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER): a retry carries
	// X-PhraseApp-Event but no X-PhraseApp-Signature.
	const HUB_UNSTORED_HEADER =
		/authorization|cookie|signature|secret|token|key/i;
	const TEST_BODY = JSON.stringify({
		event: 'test:event',
		message: 'This is a test notification generated by Phrase',
		sent_at: SENT_AT,
	});

	it.each([
		['keys.created', 'keys:create', BODY],
		['webhooks.tested', 'test:event', TEST_BODY],
	])(
		'routes a Hub retry of %s that carries no signature header',
		async (action, event, body) => {
			const original = {
				'content-type': 'application/json',
				'user-agent': 'PhraseApp',
				'x-phraseapp-event': event,
				'x-phraseapp-signature': sign(body, SECRET),
			};
			const retryHeaders = Object.fromEntries(
				Object.entries(original).filter(
					([name]) => !HUB_UNSTORED_HEADER.test(name),
				),
			);
			expect(retryHeaders).toEqual({
				'content-type': 'application/json',
				'user-agent': 'PhraseApp',
				'x-phraseapp-event': event,
			});
			const result = await processWebhook(
				createCorsair({ plugins: [phrase()] }),
				retryHeaders,
				body,
				undefined,
				{ plugin: 'phrase', hubVerified: true },
			);
			expect(result).toMatchObject({
				plugin: 'phrase',
				action,
				response: { success: true },
			});
		},
	);
});
