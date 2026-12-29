// Keap-specific behavior from the developer portal (developer.keap.com/docs): a REST hook URL
// carries the tenant's webhook secret and no answer shows it (X60, X65, Y27), 429s with the
// `x-keap-product-*` headers Keap sends (Y64, Y72), and the error bodies of the gateway, the
// REST API and OAuth.
import type { ApiError } from 'corsair/http';
import { keapRetryAfter, keapRetryWaitMs } from './client';
import { createKeapOperation } from './endpoints';
import type { KeapContext } from './index';

const KEY = 'keap-test-key-5d81c0';
const WEBHOOK_SECRET = 'whsec-keap-test-81f2';
const HOOK_URL = 'https://hooks.acme.example/corsair/webhooks?tenantId=acme';

type Sent = { url: URL; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

function context(
	options: { tenantId?: string; stored?: string | null; option?: string } = {},
): KeapContext {
	return {
		key: KEY,
		tenantId: options.tenantId ?? 'default',
		options: {
			webhookUrl: 'https://hooks.acme.example/corsair/webhooks',
			...(options.option ? { webhookSecret: options.option } : {}),
		},
		db: {},
		$getAccountId: async () => '',
		keys: {
			get_api_key: () => Promise.resolve(KEY),
			get_webhook_signature: () =>
				Promise.resolve(
					options.stored === undefined ? WEBHOOK_SECRET : options.stored,
				),
		},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as KeapContext;
}

// `unknown` because each reply is the JSON Keap would send.
type Reply = [status: number, body: unknown, headers?: Record<string, string>];

/** Answers the calls in order with these replies, the last one repeating. */
function respondAll(...replies: Reply[]) {
	let index = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		sent.push({
			url: new URL(String(input)),
			method: String(init?.method ?? 'GET'),
			headers: new Headers(init?.headers),
			body: init?.body,
		});
		const [status, body, headers = {}] = replies[
			Math.min(index++, replies.length - 1)
		] ?? [500, {}];
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json', ...headers },
		});
	});
}

// `unknown` because each reply is the JSON Keap would send.
function respond(status: number, body: unknown) {
	respondAll([status, body]);
}

// `unknown` because the sent body is the JSON text the client wrote.
function sentBody(index = 0): Record<string, unknown> {
	return JSON.parse(String(sent[index]?.body));
}

/** The message of the error a call rejects with. */
async function message(call: Promise<unknown>): Promise<string> {
	const error = await call.then(
		() => undefined,
		(caught: unknown) => caught,
	);
	if (!(error instanceof Error)) throw new Error('the call did not fail');
	return error.message;
}

beforeEach(() => {
	sent = [];
});
afterEach(() => {
	jest.restoreAllMocks();
	jest.useRealTimers();
});

describe('REST hook URLs carry the tenant secret (X60, X65)', () => {
	it("adds the tenant's stored secret to the URL and hides it in the answer", async () => {
		respondAll([
			200,
			{
				key: '4',
				eventKey: 'contact.add',
				hookUrl: `${HOOK_URL}&secret=${WEBHOOK_SECRET}`,
				status: 'Verified',
			},
		]);
		const answer = await createKeapOperation('hooks.create')(
			context({ tenantId: 'acme' }),
			{ eventKey: 'contact.add', hookUrl: HOOK_URL },
		);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url.pathname).toBe('/crm/rest/v1/hooks');
		expect(sentBody()).toEqual({
			eventKey: 'contact.add',
			hookUrl: `${HOOK_URL}&secret=${WEBHOOK_SECRET}`,
		});
		expect(answer).toEqual({
			key: '4',
			eventKey: 'contact.add',
			hookUrl: `${HOOK_URL}&secret=[REDACTED]`,
			status: 'Verified',
		});
		expect(JSON.stringify(answer)).not.toContain(WEBHOOK_SECRET);
	});

	it('replaces a secret the caller put in the URL', async () => {
		respondAll([200, { key: '4', status: 'Verified' }]);
		await createKeapOperation('hooks.update')(context({ tenantId: 'acme' }), {
			key: '4',
			eventKey: 'contact.edit',
			hookUrl: `${HOOK_URL}&secret=chosen-by-agent`,
		});
		expect(sent[0]?.method).toBe('PUT');
		expect(sentBody().hookUrl).toBe(`${HOOK_URL}&secret=${WEBHOOK_SECRET}`);
	});

	it('uses the webhookSecret option for the default tenant only', async () => {
		respondAll([200, { key: '4', status: 'Unverified' }]);
		await createKeapOperation('hooks.create')(
			context({ stored: null, option: 'option-secret' }),
			{ eventKey: 'contact.add', hookUrl: HOOK_URL },
		);
		// The default tenant's URL names no tenant.
		expect(sentBody().hookUrl).toBe(
			'https://hooks.acme.example/corsair/webhooks?secret=option-secret',
		);
		await expect(
			createKeapOperation('hooks.create')(
				context({ tenantId: 'globex', stored: null, option: 'option-secret' }),
				{ eventKey: 'contact.add', hookUrl: HOOK_URL },
			),
		).rejects.toThrow('No Keap webhook secret is set');
		expect(sent).toHaveLength(1);
	});

	it('refuses a hook URL that is not https, and needs both fields', async () => {
		await expect(
			createKeapOperation('hooks.create')(context(), {
				eventKey: 'contact.add',
				hookUrl: 'http://hooks.acme.example/corsair/webhooks',
			}),
		).rejects.toThrow('Keap hookUrl must be an absolute https URL');
		await expect(
			// Safe: the call leaves out a required field on purpose.
			createKeapOperation('hooks.create')(context(), {
				eventKey: 'contact.add',
			} as never),
		).rejects.toThrow(/Invalid input for keap hooks\.create: hookUrl/);
		await expect(
			// Safe: the call leaves out a required field on purpose.
			createKeapOperation('hooks.verifyDelayed')(context(), {
				key: '4',
			} as never),
		).rejects.toThrow(/hook_secret/);
		expect(sent).toHaveLength(0);
	});

	it('hides the secret on every subscription a read answers', async () => {
		respondAll([
			200,
			[
				{
					key: '4',
					eventKey: 'contact.add',
					hookUrl: `${HOOK_URL}&secret=${WEBHOOK_SECRET}`,
					status: 'Verified',
				},
				{
					key: '5',
					eventKey: 'order.add',
					hookUrl: `https://hooks.acme.example/k?secret=${WEBHOOK_SECRET}#top`,
					status: 'Inactive',
				},
			],
		]);
		const answer = await createKeapOperation('hooks.list')(context(), {});
		expect(answer).toEqual([
			expect.objectContaining({ hookUrl: `${HOOK_URL}&secret=[REDACTED]` }),
			expect.objectContaining({
				hookUrl: 'https://hooks.acme.example/k?secret=[REDACTED]#top',
			}),
		]);
		expect(JSON.stringify(answer)).not.toContain(WEBHOOK_SECRET);
	});

	it('sends the delayed check secret as the X-Hook-Secret header', async () => {
		respondAll([200, { key: '4', status: 'Verified' }]);
		await createKeapOperation('hooks.verifyDelayed')(context(), {
			key: '4',
			hook_secret: '6c1f4b9e2d7a4e0f8b3c5a1d9e7f2b4c',
		});
		expect(sent[0]?.url.pathname).toBe('/crm/rest/v1/hooks/4/delayedVerify');
		expect(sent[0]?.headers.get('x-hook-secret')).toBe(
			'6c1f4b9e2d7a4e0f8b3c5a1d9e7f2b4c',
		);
	});
});

describe('429s with the headers Keap sends (docs/resources/rate-limits, Y64, Y72, review 6 #9)', () => {
	const expiry = Date.parse('2026-12-11T00:00:00Z');
	// A throttle is spent; the day's quota is not.
	const throttled = {
		'x-keap-product-throttle-limit': '1500',
		'x-keap-product-throttle-available': '0',
		'x-keap-product-throttle-time-unit': 'minute',
		'x-keap-product-quota-limit': '150000',
		'x-keap-product-quota-available': '149000',
		'x-keap-product-quota-expiry-time': String(expiry),
		'x-keap-tenant-id': 'ab103.infusionsoft.com',
	};
	const fault = {
		fault: {
			faultstring: 'Rate limit quota violation. Quota limit exceeded.',
			detail: { errorcode: 'policies.ratelimit.QuotaViolation' },
		},
	};
	const page = { tags: [], next_page_token: '' };

	it('retries a spent throttle after a second, then at the next whole minute', async () => {
		jest.useFakeTimers({ now: Date.parse('2026-12-10T10:00:30Z') });
		respondAll([429, fault, throttled], [429, fault, throttled], [200, page]);
		const pending = createKeapOperation('tags.list')(context(), {});
		await jest.advanceTimersByTimeAsync(1_000);
		expect(sent).toHaveLength(2);
		// 10:00:31 + 29.25 s: the minute is over.
		await jest.advanceTimersByTimeAsync(29_000);
		expect(sent).toHaveLength(2);
		await jest.advanceTimersByTimeAsync(250);
		await expect(pending).resolves.toMatchObject({ tags: [] });
		expect(sent).toHaveLength(3);
	});

	it("fails at once when the day's quota is spent, with the wait until it expires", async () => {
		jest.useFakeTimers({ now: Date.parse('2026-12-10T21:00:00Z') });
		respondAll([
			429,
			fault,
			{ ...throttled, 'x-keap-product-quota-available': '0' },
		]);
		const error = (await createKeapOperation('tags.list')(context(), {}).catch(
			(caught: unknown) => caught,
		)) as ApiError;
		expect(sent).toHaveLength(1);
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(3 * 3_600_000);
		expect(error.rateLimitReset).toBe(expiry);
		expect(error.rateLimitRemaining).toBe(0);
		expect(error.rateLimitLimit).toBe(150000);
		expect(error.message).toBe(
			'Keap 429: Rate limit quota violation. Quota limit exceeded. (policies.ratelimit.QuotaViolation)',
		);
	});

	it("hands back a spent throttle with the wait to the next minute once that wait would pass the call's minute", async () => {
		jest.useFakeTimers({ now: Date.parse('2026-12-10T10:00:00.100Z') });
		respondAll([429, fault, throttled]);
		const pending = createKeapOperation('tags.list')(context(), {}).catch(
			(caught: unknown) => caught,
		);
		await jest.advanceTimersByTimeAsync(1_000);
		const error = (await pending) as ApiError;
		// After 1 s the next minute is 59.15 s away: 60.15 s in all.
		expect(sent).toHaveLength(2);
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(59_150);
	});

	it('reads an epoch Retry-After as a time, never as a wait of decades', async () => {
		jest.useFakeTimers({ now: Date.parse('2026-12-10T10:00:00Z') });
		const at = String(Date.parse('2026-12-10T10:00:20Z') / 1000);
		// A gateway's 429 without Keap's quota headers.
		respondAll([429, fault, { 'retry-after': at }], [200, page]);
		const pending = createKeapOperation('tags.list')(context(), {});
		await jest.advanceTimersByTimeAsync(19_000);
		expect(sent).toHaveLength(1);
		await jest.advanceTimersByTimeAsync(1_000);
		await expect(pending).resolves.toMatchObject({ tags: [] });
		expect(sent).toHaveLength(2);
	});

	it('hands back the 429 with its reason once the waits of one call would pass a minute in all', async () => {
		jest.useFakeTimers({ now: Date.parse('2026-12-10T10:00:00Z') });
		const wait = { 'retry-after': '25' };
		respondAll([429, fault, wait], [429, fault, wait], [429, fault, wait]);
		const pending = createKeapOperation('tags.list')(context(), {}).catch(
			(caught: unknown) => caught,
		);
		await jest.advanceTimersByTimeAsync(60_000);
		const error = (await pending) as ApiError;
		// 25 + 25 seconds waited; a third 25 would make 75.
		expect(sent).toHaveLength(3);
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(25_000);
		expect(error.message).toBe(
			'Keap 429: Rate limit quota violation. Quota limit exceeded. (policies.ratelimit.QuotaViolation)',
		);
	});

	it('bounds the waits of a call together, and reads epochs at any time', () => {
		const error = { status: 429, retryAfter: undefined } as ApiError;
		expect(keapRetryWaitMs(error, 1)).toBe(1000);
		expect(keapRetryWaitMs(error, 3, 56_000)).toBe(4000);
		expect(keapRetryWaitMs(error, 3, 56_001)).toBeUndefined();
		expect(keapRetryWaitMs(error, 4)).toBeUndefined();
		const now = Date.parse('2026-12-10T10:00:00Z');
		expect(keapRetryAfter(5_000, now)).toBe(5_000);
		expect(keapRetryAfter(now + 30_000, now)).toBe(30_000);
		expect(keapRetryAfter(now - 1_000, now)).toBe(0);
		expect(keapRetryAfter(undefined, now)).toBeUndefined();
	});

	it('waits a second, then for the next minute, while quota is left; never once it is spent', () => {
		const at = Date.parse('2026-12-10T10:00:31Z');
		// Core's `retryAfter` is the quota's expiry here, hours away: it is not the throttle's wait.
		const throttle = {
			status: 429,
			rateLimitRemaining: 149000,
			retryAfter: 14 * 3_600_000,
		} as ApiError;
		expect(keapRetryWaitMs(throttle, 1, 0, at)).toBe(1000);
		expect(keapRetryWaitMs(throttle, 2, 1000, at)).toBe(29_250);
		expect(keapRetryWaitMs(throttle, 2, 31_000, at)).toBeUndefined();
		// A spent quota is never retried, even when no expiry header says how long it lasts.
		const spent = { status: 429, rateLimitRemaining: 0 } as ApiError;
		expect(keapRetryWaitMs(spent, 1, 0, at)).toBeUndefined();
	});
});

describe('a 401 after a refresh elsewhere (Y94)', () => {
	const fault = {
		fault: {
			faultstring: 'Invalid Access Token',
			detail: { errorcode: 'keymanagement.service.invalid_access_token' },
		},
	};

	function oauthContext(refresh: jest.Mock): KeapContext {
		return { ...context(), _refreshAuth: refresh } as unknown as KeapContext;
	}

	it('refreshes once and sends a write again with the new token', async () => {
		const refresh = jest.fn().mockResolvedValue('keap-fresh-token-91c2');
		respondAll([401, fault], [200, { id: '7', name: 'Webinar attendee' }]);
		await expect(
			createKeapOperation('tags.create')(oauthContext(refresh), {
				name: 'Webinar attendee',
			}),
		).resolves.toEqual({ id: '7', name: 'Webinar attendee' });
		expect(refresh).toHaveBeenCalledTimes(1);
		expect(sent.map((call) => call.headers.get('authorization'))).toEqual([
			`Bearer ${KEY}`,
			'Bearer keap-fresh-token-91c2',
		]);
	});

	it('hands back a second 401 without refreshing again', async () => {
		const refresh = jest.fn().mockResolvedValue('keap-fresh-token-91c2');
		respondAll([401, fault]);
		await expect(
			createKeapOperation('tags.create')(oauthContext(refresh), {
				name: 'Webinar attendee',
			}),
		).rejects.toThrow(
			'Keap 401: Invalid Access Token (keymanagement.service.invalid_access_token)',
		);
		expect(refresh).toHaveBeenCalledTimes(1);
		expect(sent).toHaveLength(2);
	});

	it('does not retry a 401 on a key that cannot refresh', async () => {
		respondAll([401, fault]);
		await expect(
			createKeapOperation('tags.create')(context(), {
				name: 'Webinar attendee',
			}),
		).rejects.toThrow('Keap 401');
		expect(sent).toHaveLength(1);
	});
});

describe('bulk deal updates never run on an empty selection (Y92)', () => {
	const base = {
		id: 'p-3',
		bulk_deal_update_type: 'STAGE',
		new_value: 's-proposal',
	};

	it('refuses every-deal-but mode with no filter, before any request', async () => {
		await expect(
			createKeapOperation('pipelines.bulkUpdateDeals')(context(), {
				...base,
				exclude_deal_ids_specified: true,
				deal_ids: ['d-1042'],
				filters: [],
			}),
		).rejects.toThrow(
			'an empty filters list would change every deal in the pipeline',
		);
		expect(sent).toHaveLength(0);
	});

	it('refuses a listed-deals update that lists none', async () => {
		await expect(
			createKeapOperation('pipelines.bulkUpdateDeals')(context(), {
				...base,
				exclude_deal_ids_specified: false,
				deal_ids: [],
				filters: [],
			}),
		).rejects.toThrow('name the deals in deal_ids');
		expect(sent).toHaveLength(0);
	});

	it('sends a filtered update and a listed one', async () => {
		respondAll([200, { stage_move_success: true }]);
		await createKeapOperation('pipelines.bulkUpdateDeals')(context(), {
			...base,
			exclude_deal_ids_specified: true,
			deal_ids: [],
			filters: [{ key: 'status', operator: 'EQUALS', value: 'OPEN' }],
		});
		await createKeapOperation('pipelines.bulkUpdateDeals')(context(), {
			...base,
			exclude_deal_ids_specified: false,
			deal_ids: ['d-1042', 'd-1043'],
			filters: [],
		});
		expect(sent.map((call) => call.url.pathname)).toEqual([
			'/services/v2/pipelines/p-3/bulk',
			'/services/v2/pipelines/p-3/bulk',
		]);
	});
});

describe('error bodies', () => {
	it("reads the gateway's fault, with its code", async () => {
		respond(401, {
			fault: {
				faultstring: 'Invalid Access Token',
				detail: { errorcode: 'keymanagement.service.invalid_access_token' },
			},
		});
		await expect(
			createKeapOperation('contacts.get')(context(), { contact_id: '42' }),
		).rejects.toThrow(
			'Keap 401: Invalid Access Token (keymanagement.service.invalid_access_token)',
		);
	});

	it("reads OAuth's error and error_description together (Y75)", async () => {
		respond(400, {
			error: 'invalid_grant',
			error_description: 'The refresh token has expired',
		});
		await expect(
			createKeapOperation('tags.list')(context(), {}),
		).rejects.toThrow('Keap 400: invalid_grant: The refresh token has expired');
	});

	it('keeps a REST reason whole when a sent value is also a word in it (Y49, Y79)', async () => {
		// `order_by: name` is a field name from the schema and `page_size: 50` is under three
		// characters: both stay. The filter is the caller's own text and goes.
		respond(400, {
			code: 400,
			message:
				'Invalid order_by name for a page of 50: sort by name or create_time; filter name==Webinar attendee is not valid',
			status: 'INVALID_ARGUMENT',
			details: [{ domain: 'tags', resource: 'tag' }],
		});
		await expect(
			createKeapOperation('tags.list')(context(), {
				order_by: 'name',
				page_size: 50,
				filter: 'name==Webinar attendee',
			}),
		).rejects.toThrow(
			'Keap 400: Invalid order_by name for a page of 50: sort by name or create_time; filter [REDACTED] is not valid',
		);
	});

	it('scrubs a password the call sent even where it is an ordinary word (X64, Y78)', async () => {
		respond(400, {
			code: 400,
			message: 'Password status is too short: status',
			status: 'INVALID_ARGUMENT',
		});
		const error = (await createKeapOperation('affiliates.create')(context(), {
			code: 'PARTNER10',
			name: 'Pat Lee',
			contact_id: '42',
			password: 'status',
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error.message).toBe(
			'Keap 400: Password [REDACTED] is too short: [REDACTED]',
		);
	});

	it('keeps short path codes and scrubs path ids like body values (Y81)', async () => {
		respond(404, {
			code: 404,
			message: 'Province CA not found in country US',
			status: 'NOT_FOUND',
		});
		expect(
			await message(
				createKeapOperation('locales.getProvince')(context(), {
					country_code: 'US',
					province_code: 'CA',
				}),
			),
		).toBe('Keap 404: Province CA not found in country US (NOT_FOUND)');
		respond(404, {
			code: 404,
			message: 'Contact 42 not found',
			status: 'NOT_FOUND',
		});
		expect(
			await message(
				createKeapOperation('contacts.get')(context(), { contact_id: '42' }),
			),
		).toBe('Keap 404: Contact [REDACTED] not found (NOT_FOUND)');
	});

	it('scrubs a short id sent as a multipart field (Y81)', async () => {
		respond(400, {
			code: 400,
			message: 'Contact 42 cannot take file q4-price-list.pdf',
			status: 'INVALID_ARGUMENT',
		});
		expect(
			await message(
				createKeapOperation('files.create')(context(), {
					file: {
						base64: 'JVBERi0xLjQK',
						filename: 'q4-price-list.pdf',
						contentType: 'application/pdf',
					},
					file_name: 'q4-price-list.pdf',
					file_association: 'CONTACT',
					contact_id: '42',
				}),
			),
		).toBe(
			'Keap 400: Contact [REDACTED] cannot take file [REDACTED] (INVALID_ARGUMENT)',
		);
	});

	it('scrubs the X-Hook-Secret header value when Keap quotes it (Y81)', async () => {
		respond(400, {
			message:
				'X-Hook-Secret 6c1f4b9e2d7a4e0f8b3c5a1d9e7f2b4c does not match hook 4',
		});
		// The hook key is scrubbed too: a path `key` is read as a credential name.
		expect(
			await message(
				createKeapOperation('hooks.verifyDelayed')(context(), {
					key: '4',
					hook_secret: '6c1f4b9e2d7a4e0f8b3c5a1d9e7f2b4c',
				}),
			),
		).toBe('Keap 400: X-Hook-Secret [REDACTED] does not match hook [REDACTED]');
	});

	it('hands back a landed write whose answer has an unexpected shape (Y90)', async () => {
		// The tag exists once Keap answered 2xx: throwing would invite a second create.
		// `name` comes back as a list, which the documented Tag doesn't allow.
		respond(200, { id: '7', name: ['Webinar attendee'] });
		await expect(
			createKeapOperation('tags.create')(context(), {
				name: 'Webinar attendee',
			}),
		).resolves.toEqual({
			landed: true,
			note: 'Keap accepted tags.create with a 2xx, but its answer is not in the documented shape. It is returned as it came under `answer`; do not send the write again.',
			answer: { id: '7', name: ['Webinar attendee'] },
		});
		respond(200, null);
		await expect(
			createKeapOperation('tags.create')(context(), {
				name: 'Webinar attendee',
			}),
		).resolves.toEqual({ success: true });
	});

	it('still masks the hook secret in a landed answer of any shape (Y84, Y90)', async () => {
		// `status` is outside the documented enum, so the answer is handed back as it came.
		respond(200, {
			status: 'Pending',
			subscription: [
				{
					target: `${HOOK_URL}&secret=${WEBHOOK_SECRET}`,
					note: `registered ${HOOK_URL}&secret=${WEBHOOK_SECRET}#top`,
				},
			],
		});
		const answer = await createKeapOperation('hooks.create')(context(), {
			eventKey: 'contact.add',
			hookUrl: HOOK_URL,
		});
		expect(JSON.stringify(answer)).not.toContain(WEBHOOK_SECRET);
		expect(answer).toEqual({
			status: 'Pending',
			subscription: [
				{
					target: `${HOOK_URL}&secret=[REDACTED]`,
					note: `registered ${HOOK_URL}&secret=[REDACTED]#top`,
				},
			],
		});
	});

	it('refuses a read whose answer has an unexpected shape', async () => {
		respond(200, { id: '7', name: ['Webinar attendee'] });
		await expect(
			createKeapOperation('tags.get')(context(), { tag_id: '7' }),
		).rejects.toThrow(
			'Keap tags.get response did not match its documented schema',
		);
	});

	it('refuses a bare JSON null as an answer', async () => {
		respond(200, null);
		await expect(
			createKeapOperation('contacts.get')(context(), { contact_id: '42' }),
		).rejects.toThrow('Keap contacts.get answered without a valid JSON body');
	});
});
