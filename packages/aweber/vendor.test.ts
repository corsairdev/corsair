// Literal requests and responses from AWeber's API reference
// (api.aweber.com/swagger.yaml, changelog 1.4.1) and guide: URLs, methods,
// bodies and the documented error bodies, word for word except the example
// email and link domains (example.com). The reference prints one whole 2xx
// example (a beta route this plugin leaves out), so the response bodies below
// are its documented field examples, assembled per schema.
import { ApiError } from 'corsair/http';
import { withoutRequestData } from './client';
import { createAWeberOperation, getAWeberInputSchema } from './endpoints';
import type { AWeberContext } from './index';

const KEY = 'aweber-test-token-7c2f';

type Sent = { url: URL; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

function context(): AWeberContext {
	return {
		key: KEY,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as AWeberContext;
}

/** Answers each call with the next reply (the last one repeats). */
function respond(
	...replies: Array<[number, unknown, Record<string, string>?]>
) {
	let call = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const request = input instanceof Request ? input : undefined;
		sent.push({
			url: new URL(String(request?.url ?? input)),
			method: String(init?.method ?? request?.method ?? 'GET'),
			headers: new Headers(init?.headers ?? request?.headers),
			body: init?.body,
		});
		const [status, body, headers = {}] = replies[
			Math.min(call++, replies.length - 1)
		] ?? [204, undefined];
		return body === undefined
			? new Response(null, { status, headers })
			: new Response(JSON.stringify(body), {
					status,
					headers: { 'content-type': 'application/json', ...headers },
				});
	});
}

beforeEach(() => {
	sent = [];
});

const op = createAWeberOperation;
const BASE = 'https://api.aweber.com/1.0';

// Field examples from the reference's Account, List, Subscriber and Broadcast schemas.
const ACCOUNT = {
	analytics_src: '//analytics.aweber.com/js/awt_analytics.js?id=123',
	company: 'Example Company 1',
	id: 123,
	integrations_collection_link: `${BASE}/accounts/123/integrations`,
	lists_collection_link: `${BASE}/accounts/123/lists`,
	resource_type_link: `${BASE}/#account`,
	self_link: `${BASE}/accounts/123`,
	uuid: 'b619e767-9de6-43b7-a914-9a8d77a08ee5',
};
const SUBSCRIBER = {
	ad_tracking: 'ebook',
	area_code: 555,
	city: 'Chalfont',
	country: 'United States',
	custom_fields: { apple: 'fuji', pear: 'bosc' },
	dma_code: 504,
	email: 'user@example.com',
	id: 789,
	ip_address: '204.194.222.28',
	last_followup_sent_at: '2015-12-17T14:06:26.861089-05:00',
	latitude: 37.751,
	longitude: -97.822,
	misc_notes: 'ebook',
	name: 'John Doe',
	postal_code: '99999-9999',
	region: 'PA',
	self_link: `${BASE}/accounts/123/lists/456/subscribers/789`,
	status: 'subscribed',
	subscribed_at: '2015-10-13T16:19:20-04:00',
	subscription_url: 'https://forms.aweber.com/form/16/123456789.htm',
	tags: ['slow', 'fast', 'lightspeed'],
	verified_at: '2015-10-13T16:19:53',
};
const BROADCAST = {
	body_html: '<html><h1>Title</h1><body>Message body.</body></html>',
	body_text: 'This is the content of my message',
	broadcast_id: 12345,
	created_at: '2015-10-23T16:19:20',
	include_lists: [`${BASE}/accounts/123/lists/456`],
	exclude_lists: [],
	self_link: `${BASE}/accounts/123/lists/456/broadcasts/3456789`,
	status: 'draft',
	subject: 'Weekly Recipes',
	uuid: '123e4567-e89b-12d3-a456-426614174000',
};

// The reference's error bodies (components/responses) and its "API Errors" sample.
const errorBody = (message: string, type?: string, anchor = 'badrequest') => ({
	error: {
		...(type ? { type } : {}),
		message,
		documentation_url: `https://api.aweber.com#${anchor}`,
	},
});
const RATE_LIMIT = errorBody('Rate Limit Error', 'ForbiddenError', 'forbidden');
const WS_SIZE = errorBody(
	'Maximum for "ws.size" parameter is 100.',
	'BadRequestError',
);

describe('reads', () => {
	it('lists the accounts with the bearer token', async () => {
		respond([200, { entries: [ACCOUNT], start: 0, total_size: 1 }]);
		const accounts = await op('accounts.list')(context(), {});
		expect(accounts.entries?.[0]?.uuid).toBe(
			'b619e767-9de6-43b7-a914-9a8d77a08ee5',
		);
		expect(sent[0]?.url.href).toBe(`${BASE}/accounts`);
		expect(sent[0]?.method).toBe('GET');
		expect(sent[0]?.headers.get('authorization')).toBe(`Bearer ${KEY}`);
	});

	it("finds subscribers with ws.op=find, JSON-encoded tag and custom field filters and AWeber's paging names", async () => {
		respond([
			200,
			{
				entries: [SUBSCRIBER],
				start: 0,
				total_size_link: `${BASE}/accounts/123/lists/456/subscribers?ws.op=find&ws.show=total_size&tags=%5B%22slow%22%5D`,
			},
		]);
		const found = await op('subscribers.find')(context(), {
			accountId: 123,
			listId: 456,
			tags: ['slow', 'fast'],
			tags_not_in: ['lightspeed'],
			custom_fields: { apple: 'fuji' },
			status: 'subscribed',
			start: 0,
			size: 50,
		});
		expect(found.entries?.[0]?.email).toBe('user@example.com');
		const url = sent[0]?.url as URL;
		expect(url.pathname).toBe('/1.0/accounts/123/lists/456/subscribers');
		expect(Object.fromEntries(url.searchParams)).toEqual({
			'ws.op': 'find',
			tags: '["slow","fast"]',
			tags_not_in: '["lightspeed"]',
			custom_fields: '{"apple":"fuji"}',
			status: 'subscribed',
			'ws.start': '0',
			'ws.size': '50',
		});
	});

	it('counts matching subscribers with ws.show=total_size, a bare number', async () => {
		respond([200, 250]);
		await expect(
			op('subscribers.count')(context(), {
				accountId: 123,
				listId: 456,
				tags: ['slow'],
			}),
		).resolves.toBe(250);
		expect(Object.fromEntries(sent[0]?.url.searchParams ?? [])).toEqual({
			'ws.op': 'find',
			'ws.show': 'total_size',
			tags: '["slow"]',
		});
	});

	it('finds subscribers across lists on the account with ws.op=findSubscribers', async () => {
		respond([200, { entries: [SUBSCRIBER], start: 0 }]);
		await op('subscribers.findInAccount')(context(), {
			accountId: 123,
			email: 'user@example.com',
		});
		expect(sent[0]?.url.pathname).toBe('/1.0/accounts/123');
		expect(Object.fromEntries(sent[0]?.url.searchParams ?? [])).toEqual({
			'ws.op': 'findSubscribers',
			email: 'user@example.com',
		});
	});

	it('names a campaign by its type letter and id, and broadcast stats under b<id>', async () => {
		respond([200, { id: 789, campaign_type: 'b', subject: 'Weekly Recipes' }]);
		await op('campaigns.get')(context(), {
			accountId: 123,
			listId: 456,
			campaignType: 'b',
			campaignId: 789,
		});
		expect(sent[0]?.url.pathname).toBe(
			'/1.0/accounts/123/lists/456/campaigns/b789',
		);
		respond([200, { entries: [], start: 0 }]);
		await op('broadcasts.listStats')(context(), {
			accountId: 123,
			listId: 456,
			campaignId: 789,
		});
		expect(sent[1]?.url.pathname).toBe(
			'/1.0/accounts/123/lists/456/campaigns/b789/stats',
		);
	});
});

describe('writes', () => {
	it('creates a broadcast as a URL-encoded form, lists as a JSON array (the reference: "JSON encoded list")', async () => {
		respond([200, BROADCAST]);
		const broadcast = await op('broadcasts.create')(context(), {
			accountId: 123,
			listId: 456,
			subject: 'Weekly Recipes',
			body_html: '<html><h1>Title</h1><body>Message body.</body></html>',
			body_text: 'This is the content of my message',
			include_lists: [`${BASE}/accounts/123/lists/456`],
			click_tracking_enabled: true,
		});
		expect(broadcast.self_link).toBe(
			`${BASE}/accounts/123/lists/456/broadcasts/3456789`,
		);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url.href).toBe(`${BASE}/accounts/123/lists/456/broadcasts`);
		expect(sent[0]?.headers.get('content-type')).toBe(
			'application/x-www-form-urlencoded',
		);
		expect(
			Object.fromEntries(new URLSearchParams(String(sent[0]?.body))),
		).toEqual({
			subject: 'Weekly Recipes',
			body_html: '<html><h1>Title</h1><body>Message body.</body></html>',
			body_text: 'This is the content of my message',
			include_lists: `["${BASE}/accounts/123/lists/456"]`,
			click_tracking_enabled: 'true',
		});
	});

	it('schedules a broadcast with scheduled_for in a form body', async () => {
		respond([
			200,
			{ self_link: `${BASE}/accounts/123/lists/456/broadcasts/3456789` },
		]);
		await op('broadcasts.schedule')(context(), {
			accountId: 123,
			listId: 456,
			broadcastId: 3456789,
			scheduled_for: '2017-11-15T10:46:07-05:00',
		});
		expect(sent[0]?.url.pathname).toBe(
			'/1.0/accounts/123/lists/456/broadcasts/3456789/schedule',
		);
		expect(String(sent[0]?.body)).toBe(
			'scheduled_for=2017-11-15T10%3A46%3A07-05%3A00',
		);
	});

	it('creates a custom field with ws.op=create in the JSON body and returns the Location AWeber answers with', async () => {
		respond([
			201,
			undefined,
			{ Location: `${BASE}/accounts/123/lists/456/custom_fields/7` },
		]);
		await expect(
			op('customFields.create')(context(), {
				accountId: 123,
				listId: 456,
				name: 'Favorite color',
			}),
		).resolves.toEqual({
			location: `${BASE}/accounts/123/lists/456/custom_fields/7`,
		});
		expect(sent[0]?.headers.get('content-type')).toBe('application/json');
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			'ws.op': 'create',
			name: 'Favorite color',
		});
	});

	it("adds a subscriber with the reference's example body; 201 + Location", async () => {
		respond([
			201,
			undefined,
			{ Location: `${BASE}/accounts/123/lists/456/subscribers/789` },
		]);
		const example = {
			ad_tracking: 'ebook',
			custom_fields: { apple: 'fuji', pear: 'bosc' },
			email: 'user@example.com',
			ip_address: '204.194.222.28',
			name: 'John Doe',
			tags: ['slow', 'fast', 'lightspeed'],
			update_existing: 'true',
		};
		await expect(
			op('subscribers.create')(context(), {
				accountId: 123,
				listId: 456,
				...example,
			} as never),
		).resolves.toEqual({
			location: `${BASE}/accounts/123/lists/456/subscribers/789`,
		});
		expect(sent[0]?.url.pathname).toBe(
			'/1.0/accounts/123/lists/456/subscribers',
		);
		expect(JSON.parse(String(sent[0]?.body))).toEqual(example);
	});

	it('moves a subscriber with ws.op=move and the target list link', async () => {
		respond([
			201,
			undefined,
			{ Location: `${BASE}/accounts/123/lists/457/subscribers/790` },
		]);
		await expect(
			op('subscribers.move')(context(), {
				accountId: 123,
				listId: 456,
				subscriberId: 789,
				list_link: `${BASE}/accounts/123/lists/457`,
				enforce_custom_field_mapping: true,
			}),
		).resolves.toEqual({
			location: `${BASE}/accounts/123/lists/457/subscribers/790`,
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url.pathname).toBe(
			'/1.0/accounts/123/lists/456/subscribers/789',
		);
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			'ws.op': 'move',
			list_link: `${BASE}/accounts/123/lists/457`,
			enforce_custom_field_mapping: true,
		});
	});

	it('records a purchase: 202 + Location', async () => {
		respond([
			202,
			undefined,
			{ Location: `${BASE}/accounts/123/lists/456/subscribers/789` },
		]);
		await expect(
			op('purchases.create')(context(), {
				accountId: 123,
				listId: 456,
				currency: 'USD',
				email: 'user@example.com',
				event_note: '123456789',
				event_time: '2015-07-31T11:36:34-04:00',
				ip_address: '204.194.222.28',
				product_name: 'Teddy Bear',
				url: 'https://example.com/teddy-bear',
				value: 1,
				vendor: 'Example',
			}),
		).resolves.toEqual({
			location: `${BASE}/accounts/123/lists/456/subscribers/789`,
		});
		expect(sent[0]?.url.pathname).toBe('/1.0/accounts/123/lists/456/purchases');
	});

	it("updates a subscriber with PATCH and reads AWeber's 209 answer", async () => {
		respond([209, { ...SUBSCRIBER, misc_notes: 'Open House 2015' }]);
		const updated = await op('subscribers.update')(context(), {
			accountId: 123,
			listId: 456,
			subscriberId: 789,
			misc_notes: 'Open House 2015',
			tags: { add: ['fast', 'lightspeed'], remove: ['slow'] },
		});
		expect(updated.misc_notes).toBe('Open House 2015');
		expect(sent[0]?.method).toBe('PATCH');
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			misc_notes: 'Open House 2015',
			tags: { add: ['fast', 'lightspeed'], remove: ['slow'] },
		});
	});

	it('deletes a subscriber by email with subscriber_email in the query', async () => {
		respond([200, undefined]);
		await expect(
			op('subscribers.deleteByEmail')(context(), {
				accountId: 123,
				listId: 456,
				subscriber_email: 'user@example.com',
			}),
		).resolves.toEqual({ success: true });
		expect(sent[0]?.method).toBe('DELETE');
		expect(sent[0]?.url.search).toBe('?subscriber_email=user%40example.com');
	});
});

describe('input checks', () => {
	it('refuses an unknown key at the top level and inside a nested object (Y36), before any call', async () => {
		respond([201, undefined]);
		await expect(
			op('customFields.create')(context(), {
				accountId: 123,
				listId: 456,
				name: 'Favorite color',
				colour: 'red',
			} as never),
		).rejects.toThrow(
			/input: 1 unknown field; this operation takes accountId, listId, name/,
		);
		await expect(
			op('subscribers.update')(context(), {
				accountId: 123,
				listId: 456,
				subscriberId: 789,
				tags: { add: ['fast'], drop: ['slow'] },
			} as never),
		).rejects.toThrow(/tags: 1 unknown field/);
		expect(sent).toHaveLength(0);
	});

	it("keeps zod's reason for a value outside the documented list, never the value (Y47)", async () => {
		respond([200, { entries: [] }]);
		const failure = op('broadcasts.list')(context(), {
			accountId: 123,
			listId: 456,
			status: 'archived',
		} as never);
		await expect(failure).rejects.toThrow(
			/^Invalid input for aweber broadcasts\.list: status: Invalid option: expected one of "draft"\|"scheduled"\|"sent"$/,
		);
		await expect(failure).rejects.not.toThrow(/archived/);
		expect(sent).toHaveLength(0);
	});

	it("parses each request example in the reference with the operation's input schema", () => {
		const path = { accountId: 123, listId: 456 };
		const examples: Array<[string, Record<string, unknown>]> = [
			['customFields.create', { name: 'Favorite color' }],
			[
				'customFields.update',
				{
					customFieldId: 7,
					name: 'Favorite color',
					is_subscriber_updateable: true,
				},
			],
			[
				'subscribers.create',
				{
					ad_tracking: 'ebook',
					custom_fields: { apple: 'fuji', pear: 'bosc' },
					email: 'user@example.com',
					ip_address: '204.194.222.28',
					name: 'John Doe',
					tags: ['slow', 'fast', 'lightspeed'],
					update_existing: 'true',
				},
			],
			[
				'subscribers.updateByEmail',
				{
					subscriber_email: 'user@example.com',
					ad_tracking: 'ebook',
					custom_fields: { apple: 'fuji', pear: 'bosc' },
					misc_notes: 'Open House 2015',
					name: 'John Doe',
					tags: { add: ['fast', 'lightspeed'], remove: ['slow'] },
				},
			],
			[
				'subscribers.update',
				{
					subscriberId: 789,
					ad_tracking: 'ebook',
					custom_fields: { apple: 'fuji', pear: 'bosc' },
					misc_notes: 'Open House 2015',
					name: 'John Doe',
					tags: { add: ['fast', 'lightspeed'], remove: ['slow'] },
				},
			],
			[
				'subscribers.move',
				{
					subscriberId: 789,
					list_link: `${BASE}/accounts/123/lists/456`,
					enforce_custom_field_mapping: true,
				},
			],
			[
				'purchases.create',
				{
					ad_tracking: 'ebook',
					currency: 'USD',
					custom_fields: { apple: 'fuji', pear: 'bosc' },
					email: 'user@example.com',
					event_note: '123456789',
					event_time: '2015-07-31T11:36:34-04:00',
					ip_address: '204.194.222.28',
					misc_notes: 'ebook',
					name: 'John Doe',
					product_name: 'Teddy Bear',
					tags: ['slow', 'fast', 'lightspeed'],
					url: 'https://example.com/teddy-bear',
					value: 1,
					vendor: 'Example',
				},
			],
		];
		for (const [id, example] of examples) {
			const parsed = getAWeberInputSchema(id).safeParse({
				...path,
				...example,
			});
			expect([id, parsed.success, parsed.error?.issues]).toEqual([
				id,
				true,
				undefined,
			]);
		}
	});
});

describe('errors', () => {
	afterEach(() => jest.useRealTimers());

	it("retries AWeber's 403 Rate Limit Error after 5, 10 and 20 seconds", async () => {
		jest.useFakeTimers();
		respond([403, RATE_LIMIT], [403, RATE_LIMIT], [403, RATE_LIMIT], [200, 7]);
		const count = op('lists.count')(context(), { accountId: 123 });
		await jest.advanceTimersByTimeAsync(4_999);
		expect(sent).toHaveLength(1);
		await jest.advanceTimersByTimeAsync(1);
		expect(sent).toHaveLength(2);
		await jest.advanceTimersByTimeAsync(10_000);
		expect(sent).toHaveLength(3);
		await jest.advanceTimersByTimeAsync(20_000);
		await expect(count).resolves.toBe(7);
		expect(sent).toHaveLength(4);
	});

	it('gives up after three retries with the reason and type', async () => {
		jest.useFakeTimers();
		respond([403, RATE_LIMIT]);
		const count = op('lists.count')(context(), { accountId: 123 });
		const failed = expect(count).rejects.toThrow(
			'AWeber 403: Rate Limit Error (ForbiddenError)',
		);
		await jest.advanceTimersByTimeAsync(35_000);
		await failed;
		expect(sent).toHaveLength(4);
	});

	it('does not retry any other 403', async () => {
		respond([
			403,
			errorBody(
				'Application not authorized to manage email.',
				'ForbiddenError',
				'forbidden',
			),
		]);
		await expect(
			op('broadcasts.schedule')(context(), {
				accountId: 123,
				listId: 456,
				broadcastId: 3456789,
				scheduled_for: '2017-11-15T10:46:07-05:00',
			}),
		).rejects.toThrow(
			'AWeber 403: Application not authorized to manage email. (ForbiddenError)',
		);
		expect(sent).toHaveLength(1);
	});

	it("keeps the reason of the reference's 400 and 404 bodies, with ids the call sent redacted", async () => {
		respond([400, WS_SIZE]);
		await expect(
			op('broadcasts.list')(context(), {
				accountId: 123,
				listId: 456,
				status: 'sent',
			}),
		).rejects.toThrow(
			'AWeber 400: Maximum for "ws.size" parameter is 100. (BadRequestError)',
		);
		respond([
			404,
			errorBody('List id:456 not found', 'ListNotFoundError', 'notfound'),
		]);
		await expect(
			op('broadcasts.list')(context(), {
				accountId: 123,
				listId: 456,
				status: 'sent',
			}),
		).rejects.toThrow(
			'AWeber 404: List id:[REDACTED] not found (ListNotFoundError)',
		);
	});

	it("reads the guide's 401 sample and OAuth's error_description body", async () => {
		respond([
			401,
			{
				error: {
					status: 401,
					message: 'Consumer key is invalid.',
					type: 'UnauthorizedError',
					documentation_url: 'https://api.aweber.com',
				},
			},
		]);
		await expect(op('accounts.list')(context(), {})).rejects.toThrow(
			'AWeber 401: Consumer key is invalid. (UnauthorizedError)',
		);
		respond([
			401,
			{
				error: 'invalid_client',
				error_description: 'public clients MUST NOT include secrets',
				error_uri: 'https://api.aweber.com',
			},
		]);
		await expect(op('accounts.list')(context(), {})).rejects.toThrow(
			'AWeber 401: public clients MUST NOT include secrets (invalid_client)',
		);
	});

	it('scrubs free text the call sent but keeps enum values and form booleans in the reason (Y49)', async () => {
		respond([
			400,
			errorBody(
				'Subject "Weekly Recipes" rejected: status must be one of draft, scheduled, sent; click_tracking_enabled must be true or false',
				'BadRequestError',
			),
		]);
		const failure = op('broadcasts.create')(context(), {
			accountId: 123,
			listId: 456,
			subject: 'Weekly Recipes',
			body_html: '<p>Hi</p>',
			body_text: 'Hi',
			click_tracking_enabled: true,
			notify_on_send: false,
		});
		await expect(failure).rejects.toThrow(
			'AWeber 400: Subject "[REDACTED]" rejected: status must be one of draft, scheduled, sent; click_tracking_enabled must be true or false (BadRequestError)',
		);
		respond([
			400,
			errorBody('No broadcasts with status draft', 'BadRequestError'),
		]);
		await expect(
			op('broadcasts.list')(context(), {
				accountId: 123,
				listId: 456,
				status: 'draft',
			}),
		).rejects.toThrow(
			'AWeber 400: No broadcasts with status draft (BadRequestError)',
		);
	});

	it('never puts the token or the sent body on the error', async () => {
		respond([400, errorBody('Missing required argument(s)')]);
		const error = await op('subscribers.create')(context(), {
			accountId: 123,
			listId: 456,
			email: 'user@example.com',
			name: 'John Doe',
		}).catch((caught: unknown) => caught);
		// The parts by name: a replacer list would apply to nested objects too and
		// render `request` as `{}` whatever it held.
		const api = error as ApiError;
		const text = JSON.stringify({
			message: api.message,
			body: api.body,
			request: api.request,
			url: api.url,
		});
		expect(api.request.headers).toBeUndefined();
		expect(text).not.toContain(KEY);
		expect(text).not.toContain('user@example.com');
		expect(text).not.toContain('John Doe');
	});

	it('stops when the waits of one call would add up past a minute (Y64)', async () => {
		jest.useFakeTimers();
		const limited = errorBody('Too many requests', 'TooManyRequestsError');
		respond(
			[429, limited, { 'Retry-After': '35' }],
			[429, limited, { 'Retry-After': '35' }],
			[200, 7],
		);
		const count = op('lists.count')(context(), { accountId: 123 }).catch(
			(caught: unknown) => caught,
		);
		await jest.advanceTimersByTimeAsync(35_000);
		expect(await count).toMatchObject({ status: 429 });
		expect(sent).toHaveLength(2);
	});

	it('keeps every word of the reason a sent value collides with, and drops only the id (Y79)', async () => {
		respond([
			400,
			errorBody(
				'The subject of a broadcast on list 456 is longer than spring-banners allows',
				'BadRequestError',
			),
		]);
		await expect(
			op('broadcasts.create')(context(), {
				accountId: 123,
				listId: 456,
				// A word inside another one in the reason, a field name, and a word under 3 characters.
				subject: 'banner',
				body_text: 'subject',
				body_html: 'is',
			}),
		).rejects.toThrow(
			'AWeber 400: The subject of a broadcast on list [REDACTED] is longer than spring-banners allows (BadRequestError)',
		);
	});

	it('scrubs values sent under secret names, and keeps `country_code` and `page_number` ones (Y78)', () => {
		const error = withoutRequestData(
			new ApiError(
				{
					method: 'POST',
					url: '/accounts/123/lists',
					query: { page_number: 2 },
					body: { otp_code: 'ab', webhook_secret: 'draft', country_code: 'PL' },
				},
				{
					url: 'https://api.aweber.com/1.0/accounts/123/lists',
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: errorBody(
						'Page 2 cannot hold draft with otp_code ab in PL',
						'BadRequestError',
					),
				},
				'Bad Request',
			),
			KEY,
			undefined,
			[],
			['draft'],
		);
		expect(error.message).toBe(
			'AWeber 400: Page 2 cannot hold [REDACTED] with otp_code [REDACTED] in PL (BadRequestError)',
		);
	});

	it('keeps the whole reason when a value was sent empty, under a secret or personal name or a plain one (Y91)', () => {
		const reason =
			"email: Invalid email address ''. See docs: https://api.aweber.com/#tag/Subscribers (a-b).";
		const error = withoutRequestData(
			new ApiError(
				{
					method: 'PATCH',
					url: '/accounts/123/lists/456/subscribers/2345',
					path: { accountId: 123, listId: 456, subscriberId: 2345 },
					body: {
						email: '',
						api_secret: '',
						listId: '',
						name: '',
						misc_notes: '',
					},
				},
				{
					url: 'https://api.aweber.com/1.0/accounts/123/lists/456/subscribers/2345',
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: errorBody(reason, 'BadRequestError'),
				},
				'Bad Request',
			),
			KEY,
			undefined,
			[''],
		);
		expect(error.message).toBe(`AWeber 400: ${reason} (BadRequestError)`);
	});

	it('scrubs a short postal code and last name, and a string sent as both a link and a token anywhere (CodeRabbit)', () => {
		const error = withoutRequestData(
			new ApiError(
				{
					method: 'POST',
					url: '/accounts/123/lists/456/subscribers',
					body: {
						zipCode: '02',
						lastName: 'Li',
						countryCode: 'PL',
						dataSourceUrl: 'lexpad-7f3a9c',
						webhook_token: 'lexpad-7f3a9c',
					},
				},
				{
					url: 'https://api.aweber.com/1.0/accounts/123/lists/456/subscribers',
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: errorBody(
						'Invalid ZIP 02 for Li in PL; token lexpad-7f3a9cZ rejected',
						'BadRequestError',
					),
				},
				'Bad Request',
			),
			KEY,
		);
		expect(error.message).toBe(
			'AWeber 400: Invalid ZIP [REDACTED] for [REDACTED] in PL; token [REDACTED]Z rejected (BadRequestError)',
		);
	});
});

describe('review 5', () => {
	afterEach(() => {
		jest.useRealTimers();
	});

	it('keeps a custom field name in the reason and scrubs its value (Y49)', async () => {
		respond([
			400,
			errorBody(
				'Custom field Favorite does not exist (value cobalt-blue)',
				'BadRequestError',
			),
		]);
		await expect(
			op('subscribers.create')(context(), {
				accountId: 123,
				listId: 456,
				email: 'user@example.com',
				custom_fields: { Favorite: 'cobalt-blue' },
			}),
		).rejects.toThrow(
			'AWeber 400: Custom field Favorite does not exist (value [REDACTED]) (BadRequestError)',
		);
	});

	it('refreshes once and replays a write that got a 401: a refresh elsewhere invalidated the token (Y94)', async () => {
		const refresh = jest.fn(async () => 'aweber-fresh-token-9a1b');
		respond(
			[
				401,
				{
					error: 'invalid_token',
					error_description: 'The access token is invalid',
				},
			],
			[
				201,
				undefined,
				{ Location: `${BASE}/accounts/123/lists/456/subscribers/789` },
			],
		);
		await expect(
			op('subscribers.create')(
				{ ...context(), _refreshAuth: refresh } as never,
				{
					accountId: 123,
					listId: 456,
					email: 'user@example.com',
				},
			),
		).resolves.toEqual({
			location: `${BASE}/accounts/123/lists/456/subscribers/789`,
		});
		expect(refresh).toHaveBeenCalledTimes(1);
		expect(sent).toHaveLength(2);
		expect(sent[1]?.method).toBe('POST');
		expect(sent[1]?.headers.get('authorization')).toBe(
			'Bearer aweber-fresh-token-9a1b',
		);
	});

	it('refreshes only once: a second 401 is the error', async () => {
		const refresh = jest.fn(async () => 'aweber-fresh-token-9a1b');
		respond([
			401,
			{
				error: 'invalid_token',
				error_description: 'The access token is invalid',
			},
		]);
		await expect(
			op('broadcasts.schedule')(
				{ ...context(), _refreshAuth: refresh } as never,
				{
					accountId: 123,
					listId: 456,
					broadcastId: 789,
					scheduled_for: '2026-12-18T15:00:00+00:00',
				},
			),
		).rejects.toMatchObject({ status: 401 });
		expect(refresh).toHaveBeenCalledTimes(1);
		expect(sent).toHaveLength(2);
	});

	it('retries a documented "try again later" 403 on a read, and never calls it a sign-in problem', async () => {
		jest.useFakeTimers();
		const later = errorBody(
			'Your request cannot be processed at this time',
			'ForbiddenError',
			'forbidden',
		);
		respond([403, later], [200, 7]);
		const count = op('lists.count')(context(), { accountId: 123 });
		await jest.advanceTimersByTimeAsync(5_000);
		await expect(count).resolves.toBe(7);
		expect(sent).toHaveLength(2);
	});

	it('reports a "try again later" 403 on a write once, as temporary, not as auth', async () => {
		const { errorHandlers } = await import('./error-handlers');
		respond([
			403,
			errorBody(
				'The email address provided cannot be accepted at this time',
				'ForbiddenError',
				'forbidden',
			),
		]);
		const error = (await op('subscribers.create')(context(), {
			accountId: 123,
			listId: 456,
			email: 'user@example.com',
		}).catch((caught: unknown) => caught)) as Error;
		expect(sent).toHaveLength(1);
		expect(error.message).toBe(
			"AWeber 403: The email address provided cannot be accepted at this time (ForbiddenError) AWeber asks to try again later with backoff; reconnecting won't help.",
		);
		expect(errorHandlers.TEMPORARY_REFUSAL.match(error)).toBe(true);
		expect(errorHandlers.AUTH_ERROR.match(error)).toBe(true);
		// Handlers are tried in order: the temporary refusal comes before auth.
		expect(
			Object.keys(errorHandlers).indexOf('TEMPORARY_REFUSAL'),
		).toBeLessThan(Object.keys(errorHandlers).indexOf('AUTH_ERROR'));
	});

	it("reports an account-state 403 as the account's state, before auth", async () => {
		const { errorHandlers } = await import('./error-handlers');
		respond([
			403,
			errorBody('Account Temporarily Suspended', 'ForbiddenError', 'forbidden'),
		]);
		const error = (await op('lists.list')(context(), { accountId: 123 }).catch(
			(caught: unknown) => caught,
		)) as Error;
		expect(errorHandlers.PERMISSION_ERROR.match(error)).toBe(true);
		expect(errorHandlers.TEMPORARY_REFUSAL.match(error)).toBe(false);
		expect(Object.keys(errorHandlers).indexOf('PERMISSION_ERROR')).toBeLessThan(
			Object.keys(errorHandlers).indexOf('AUTH_ERROR'),
		);
	});

	it('returns a create AWeber accepted without a Location as done, never as an error (Y90)', async () => {
		respond([201, undefined]);
		const result = (await op('customFields.create')(context(), {
			accountId: 123,
			listId: 456,
			name: 'Favorite color',
		})) as unknown as { done: boolean; note: string };
		expect(result).toMatchObject({ done: true });
		expect(result.note).toContain("It has happened: don't send it again.");
		expect(sent).toHaveLength(1);
	});

	it('returns a write AWeber answered 2xx with an HTML page as done, but refuses that on a read (Y90)', async () => {
		jest.spyOn(globalThis, 'fetch').mockImplementation(
			async () =>
				new Response('<html><body>Moved</body></html>', {
					status: 200,
					headers: { 'content-type': 'text/html' },
				}),
		);
		await expect(
			op('broadcasts.cancel')(context(), {
				accountId: 123,
				listId: 456,
				broadcastId: 789,
			}),
		).resolves.toMatchObject({ done: true });
		await expect(
			op('lists.list')(context(), { accountId: 123 }),
		).rejects.toThrow(
			'AWeber lists.list: it answered with an HTML page, not JSON',
		);
	});

	it("refuses an empty update email and a subject over the reference's 120 characters", async () => {
		await expect(
			op('subscribers.update')(context(), {
				accountId: 123,
				listId: 456,
				subscriberId: 2345,
				email: '',
			}),
		).rejects.toThrow('Invalid input for aweber subscribers.update');
		await expect(
			op('broadcasts.create')(context(), {
				accountId: 123,
				listId: 456,
				subject: 'x'.repeat(121),
				body_html: '<p>Hi</p>',
				body_text: 'Hi',
			}),
		).rejects.toThrow('Invalid input for aweber broadcasts.create');
		expect(sent).toHaveLength(0);
	});

	it('keeps an enum path value (the campaign type) and the whole reason (Y81)', async () => {
		respond([
			404,
			errorBody(
				'No campaign of type b with id 789 on this list',
				'NotFoundError',
				'notfound',
			),
		]);
		await expect(
			op('campaigns.get')(context(), {
				accountId: 123,
				listId: 456,
				campaignType: 'b',
				campaignId: 789,
			}),
		).rejects.toThrow(
			'AWeber 404: No campaign of type b with id [REDACTED] on this list (NotFoundError)',
		);
	});

	it("keeps AWeber's own support address when a sent value is inside it (Y97), and an amount (Y98)", async () => {
		respond([
			400,
			errorBody(
				'Purchase of 19.99 for aweber-club refused: contact help@aweber.com or see https://help.aweber.com',
				'BadRequestError',
			),
		]);
		await expect(
			op('purchases.create')(context(), {
				accountId: 123,
				listId: 456,
				email: 'user@example.com',
				ip_address: '204.194.222.28',
				vendor: 'aweber',
				product_name: 'aweber-club',
				event_note: 'help',
				currency: 'USD',
				value: 19.99,
				event_time: '2026-12-01T11:36:34-04:00',
				url: 'https://example.com/orders/1001',
			}),
		).rejects.toThrow(
			'AWeber 400: Purchase of 19.99 for [REDACTED] refused: contact help@aweber.com or see https://help.aweber.com (BadRequestError)',
		);
	});
});

describe('CodeRabbit round 1 (#3300)', () => {
	afterEach(() => {
		jest.useRealTimers();
		jest.restoreAllMocks();
	});

	it('reads an activity whose id is its type (no reasonable identifier)', async () => {
		respond([
			200,
			{
				entries: [
					{
						event_time: '2015-07-31T11:36:34-04:00',
						id: 'subscribed',
						resource_type_link: `${BASE}/#subscriber_activity`,
						self_link: null,
						subscriber_link: `${BASE}/accounts/123/lists/456/subscribers/789`,
						type: 'subscribed',
					},
				],
				start: 0,
			},
		]);
		await expect(
			op('subscribers.listActivity')(context(), {
				accountId: 123,
				listId: 456,
				subscriberId: 789,
			}),
		).resolves.toMatchObject({ entries: [{ id: 'subscribed' }] });
	});

	it('reads a list_stat (hourly_opens) as a list of objects', async () => {
		respond([
			200,
			{
				description: 'opens per hour',
				id: 'hourly_opens',
				resource_type_link: `${BASE}/#list_stat`,
				self_link: `${BASE}/accounts/123/lists/456/campaigns/b789/stats/hourly_opens`,
				value: [{ timestamp: '2017-07-18T16:00:00-04:00', opens: 3 }],
			},
		]);
		await expect(
			op('broadcasts.getStat')(context(), {
				accountId: 123,
				listId: 456,
				campaignId: 789,
				statsId: 'hourly_opens',
			}),
		).resolves.toMatchObject({ value: [{ opens: 3 }] });
	});

	it('creates a broadcast with one body, and refuses one with none', async () => {
		respond([201, BROADCAST]);
		await op('broadcasts.create')(context(), {
			accountId: 123,
			listId: 456,
			subject: 'Weekly Recipes',
			body_text: 'This is the content of my message',
		});
		expect(new URLSearchParams(String(sent[0]?.body)).has('body_html')).toBe(
			false,
		);
		sent = [];
		await expect(
			op('broadcasts.create')(context(), {
				accountId: 123,
				listId: 456,
				subject: 'Weekly Recipes',
			}),
		).rejects.toThrow('send `body_html`, `body_text` or both');
		expect(sent).toHaveLength(0);
	});

	it('refuses `before` with `after` ("Cannot be combined") before sending', async () => {
		respond([200, { entries: [] }]);
		for (const id of [
			'broadcasts.listOpens',
			'broadcasts.listClicks',
		] as const) {
			await expect(
				op(id)(context(), {
					accountId: 123,
					listId: 456,
					broadcastId: 789,
					before: 'a1',
					after: 'b2',
				}),
			).rejects.toThrow('send `before` or `after`, not both');
		}
		expect(sent).toHaveLength(0);
	});

	it('scrubs each value of a JSON-encoded find filter from the reason', async () => {
		respond([
			400,
			errorBody(
				'Custom field value Fuji Apple is not allowed',
				'BadRequestError',
			),
		]);
		await expect(
			op('subscribers.find')(context(), {
				accountId: 123,
				listId: 456,
				custom_fields: { apple: 'Fuji Apple' },
			}),
		).rejects.toThrow(
			'AWeber 400: Custom field value [REDACTED] is not allowed (BadRequestError)',
		);
	});

	it("scrubs a subscriber's short name (Y100)", async () => {
		respond([
			400,
			errorBody('Subscriber Jo is a duplicate', 'BadRequestError'),
		]);
		await expect(
			op('subscribers.create')(context(), {
				accountId: 123,
				listId: 456,
				email: 'user@example.com',
				name: 'Jo',
			}),
		).rejects.toThrow(
			'AWeber 400: Subscriber [REDACTED] is a duplicate (BadRequestError)',
		);
	});

	it('keeps a vendor address only when a sent value lies inside it, never a secret around it', () => {
		const error = withoutRequestData(
			new ApiError(
				{
					method: 'POST',
					url: '/accounts/1/lists/2/subscribers',
					body: { misc_notes: 'help', ad_tracking: 'ref help@aweber.com 42' },
				},
				{
					url: `${BASE}/accounts/1/lists/2/subscribers`,
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: errorBody(
						'Write to help@aweber.com; tracking ref help@aweber.com 42 is too long',
						'BadRequestError',
					),
				},
				'Bad Request',
			),
			KEY,
		);
		expect(error.message).toBe(
			'AWeber 400: Write to help@aweber.com; tracking [REDACTED] is too long (BadRequestError)',
		);
	});

	it('scans a long reason for vendor addresses in linear time', () => {
		const long = 'x_'.repeat(40_000);
		const started = Date.now();
		withoutRequestData(
			new ApiError(
				{ method: 'GET', url: '/accounts', body: undefined },
				{
					url: `${BASE}/accounts`,
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: errorBody(long, 'BadRequestError'),
				},
				'Bad Request',
			),
			KEY,
		);
		expect(Date.now() - started).toBeLessThan(1_000);
	});

	it('still classifies a rate-limit 403 when a sent value is one of its words', async () => {
		jest.useFakeTimers();
		const { errorHandlers } = await import('./error-handlers');
		respond([403, RATE_LIMIT]);
		const call = op('subscribers.create')(context(), {
			accountId: 123,
			listId: 456,
			email: 'user@example.com',
			name: 'Rate Limit Error',
		}).catch((caught: unknown) => caught);
		await jest.advanceTimersByTimeAsync(35_000);
		const error = (await call) as ApiError;
		expect(error.message).toContain('Rate Limit Error');
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
	});

	it('gives a 401 replay no backoff slot: three 429s after it still get three retries', async () => {
		jest.useFakeTimers();
		const refresh = jest.fn(async () => 'aweber-fresh-token-9a1b');
		const limited = errorBody('Too many requests', 'TooManyRequestsError');
		respond(
			[
				401,
				{
					error: 'invalid_token',
					error_description: 'The access token is invalid',
				},
			],
			[429, limited, { 'retry-after': '1' }],
			[429, limited, { 'retry-after': '1' }],
			[429, limited, { 'retry-after': '1' }],
			[200, 7],
		);
		const count = op('lists.count')(
			{ ...context(), _refreshAuth: refresh } as never,
			{ accountId: 123 },
		);
		await jest.advanceTimersByTimeAsync(3_000);
		await expect(count).resolves.toBe(7);
		expect(sent).toHaveLength(5);
	});

	it('waits for Retry-After even when a reset header is also sent', async () => {
		jest.useFakeTimers();
		const limited = errorBody('Too many requests', 'TooManyRequestsError');
		const reset = String(Math.floor(Date.now() / 1000) + 10);
		respond(
			[429, limited, { 'retry-after': '120', 'x-ratelimit-reset': reset }],
			[200, 7],
		);
		// 120 seconds is past the one-minute cap: reported at once, not retried
		// after the reset's 10.
		await expect(
			op('lists.count')(context(), { accountId: 123 }),
		).rejects.toMatchObject({
			status: 429,
		});
		expect(sent).toHaveLength(1);
	});

	it('retries a read 5xx in the client with the refreshed token, and never a write', async () => {
		jest.useFakeTimers();
		const refresh = jest.fn(async () => 'aweber-fresh-token-9a1b');
		respond(
			[
				401,
				{
					error: 'invalid_token',
					error_description: 'The access token is invalid',
				},
			],
			[503, errorBody('Service Unavailable', 'ServiceUnavailableError')],
			[200, 7],
		);
		const count = op('lists.count')(
			{ ...context(), _refreshAuth: refresh } as never,
			{ accountId: 123 },
		);
		await jest.advanceTimersByTimeAsync(1_000);
		await expect(count).resolves.toBe(7);
		expect(refresh).toHaveBeenCalledTimes(1);
		expect(sent.map((call) => call.headers.get('authorization'))).toEqual([
			`Bearer ${KEY}`,
			'Bearer aweber-fresh-token-9a1b',
			'Bearer aweber-fresh-token-9a1b',
		]);
		jest.restoreAllMocks();
		sent = [];
		respond([503, errorBody('Service Unavailable', 'ServiceUnavailableError')]);
		await expect(
			op('subscribers.create')(context(), {
				accountId: 123,
				listId: 456,
				email: 'user@example.com',
			}),
		).rejects.toMatchObject({ status: 503 });
		expect(sent).toHaveLength(1);
	});

	it('never takes a body for the Location header', async () => {
		respond([201, `${BASE}/accounts/123/lists/456/subscribers/999`]);
		await expect(
			op('subscribers.create')(context(), {
				accountId: 123,
				listId: 456,
				email: 'user@example.com',
			}),
		).resolves.toMatchObject({
			done: true,
			note: expect.stringContaining(
				'it sent no `Location` header naming the record',
			),
		});
	});

	it('keeps `success: true` on a bodiless write that answered with a body', async () => {
		respond([200, { unexpected: true }]);
		await expect(
			op('subscribers.deleteByEmail')(context(), {
				accountId: 123,
				listId: 456,
				subscriber_email: 'user@example.com',
			}),
		).resolves.toMatchObject({ success: true, done: true });
	});
});

describe('review 6 rules (Y106, Y117)', () => {
	afterEach(() => jest.restoreAllMocks());

	it("keeps the whole reason when a value with no letter or digit was sent under an identifier and a person's name (Y106)", async () => {
		// An identifier: the email is checked as an address before it is sent
		// (Y103), so a blank id goes under the split test component id, the
		// one free-text id in the reference.
		const missing = "Component ' ' not found - check ' ' and '-'";
		respond([404, errorBody(missing, 'NotFoundError')]);
		await expect(
			op('webFormSplitTests.getComponent')(context(), {
				accountId: 123,
				listId: 456,
				splitTestId: 789,
				splitTestComponentId: ' ',
			}),
		).rejects.toThrow(`AWeber 404: ${missing} (NotFoundError)`);
		// A person's name.
		const reason = "Subscriber not found - check name ' ' and ad_tracking '-'";
		respond([400, errorBody(reason, 'BadRequestError')]);
		await expect(
			op('subscribers.updateByEmail')(context(), {
				accountId: 123,
				listId: 456,
				subscriber_email: 'user@example.com',
				name: ' ',
				ad_tracking: '-',
			}),
		).rejects.toThrow(`AWeber 400: ${reason} (BadRequestError)`);
	});

	it("never exempts a caller's value that holds an AWeber address or host, nor a lookalike (Y117)", () => {
		const sent = {
			misc_notes: 'Private Client support@aweber.com',
			ad_tracking: 'Northwind.aweber.com.evil.net',
		};
		const error = withoutRequestData(
			new ApiError(
				{ method: 'POST', url: '/accounts/1/lists/2/subscribers', body: sent },
				{
					url: `${BASE}/accounts/1/lists/2/subscribers`,
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: errorBody(
						'Notes Private Client support@aweber.com and tracking Northwind.aweber.com.evil.net refused for bob@notaweber.com; see help.aweber.com',
						'BadRequestError',
					),
				},
				'Bad Request',
			),
			KEY,
		);
		// A value that reaches past an AWeber address goes whole, the address
		// with it: a secret that holds one never shows in part.
		expect(error.message).toBe(
			'AWeber 400: Notes [REDACTED] and tracking [REDACTED] refused for [email]; see help.aweber.com (BadRequestError)',
		);
	});
});

describe('rules Y103, Y105, Y115 (12-10)', () => {
	afterEach(() => jest.restoreAllMocks());

	it('answers `{ success: true }` to an empty 2xx, on a write and a read (Y105)', async () => {
		respond([200, undefined]);
		await expect(
			op('customFields.update')(context(), {
				accountId: 123,
				listId: 456,
				customFieldId: 7,
				name: 'Favorite color',
			}),
		).resolves.toEqual({ success: true });
		jest.restoreAllMocks();
		respond([204, undefined]);
		await expect(
			op('lists.get')(context(), { accountId: 123, listId: 456 }),
		).resolves.toEqual({ success: true });
		expect(sent.map((request) => request.method)).toEqual(['PATCH', 'GET']);
	});

	it("refuses an input that breaks the spec's format before sending it (Y103)", async () => {
		respond([200, { entries: [], start: 0, total_size: 0 }]);
		await expect(
			op('subscribers.find')(context(), {
				accountId: 123,
				listId: 456,
				subscribed_after: 'yesterday',
			}),
		).rejects.toThrow('Invalid date: expected YYYY-MM-DD');
		await expect(
			op('subscribers.find')(context(), {
				accountId: 123,
				listId: 456,
				subscribed_before: '2026-02-30',
			}),
		).rejects.toThrow('Invalid date: expected YYYY-MM-DD');
		await expect(
			op('broadcasts.schedule')(context(), {
				accountId: 123,
				listId: 456,
				broadcastId: 789,
				scheduled_for: 'tomorrow 9am',
			}),
		).rejects.toThrow('Invalid date-time');
		await expect(
			op('landingPages.get')(context(), {
				accountId: 123,
				listId: 456,
				landingPageId: '12345',
			}),
		).rejects.toThrow('Invalid UUID');
		await expect(
			op('subscribers.create')(context(), {
				accountId: 123,
				listId: 456,
				email: 'pat',
			}),
		).rejects.toThrow('Invalid email address');
		await expect(
			op('subscribers.move')(context(), {
				accountId: 123,
				listId: 456,
				subscriberId: 789,
				list_link: 'lists/457',
			}),
		).rejects.toThrow('Invalid URL: expected an absolute URL');
		expect(sent).toHaveLength(0);
		// The documented forms are sent, the reference's spaced date-time too.
		await op('subscribers.find')(context(), {
			accountId: 123,
			listId: 456,
			subscribed_after: '2026-12-01',
		});
		expect(sent[0]?.url.searchParams.get('subscribed_after')).toBe(
			'2026-12-01',
		);
		jest.restoreAllMocks();
		respond([
			200,
			{ self_link: `${BASE}/accounts/123/lists/456/broadcasts/789` },
		]);
		await op('broadcasts.schedule')(context(), {
			accountId: 123,
			listId: 456,
			broadcastId: 789,
			scheduled_for: '2017-07-18 16:53:02-04:00',
		});
		expect(String(sent[1]?.body)).toBe(
			'scheduled_for=2017-07-18+16%3A53%3A02-04%3A00',
		);
	});

	it('scrubs a key on a sent link on its own when AWeber echoes it apart from the link, as sent or encoded (Y115)', () => {
		const error = withoutRequestData(
			new ApiError(
				{
					method: 'POST',
					url: '/accounts/1/lists/2/subscribers',
					body: {
						email: 'user@example.com',
						misc_notes:
							'https://hooks.contoso.com/in?campaign=spring&secret=my%20long%20passphrase',
					},
				},
				{
					url: `${BASE}/accounts/1/lists/2/subscribers`,
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: errorBody(
						'Notes parameter secret=my long passphrase (my%20long%20passphrase) is not allowed for campaign spring',
						'BadRequestError',
					),
				},
				'Bad Request',
			),
			KEY,
		);
		expect(error.message).toBe(
			'AWeber 400: Notes parameter secret=[REDACTED] ([REDACTED]) is not allowed for campaign spring (BadRequestError)',
		);
	});
});

describe('CodeRabbit round 3 (12-10, ship mode)', () => {
	function rejected(body: unknown, message: string, plain: string[] = []) {
		return withoutRequestData(
			new ApiError(
				{ method: 'POST', url: '/accounts/1/lists/2/subscribers', body },
				{
					url: `${BASE}/accounts/1/lists/2/subscribers`,
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: errorBody(message, 'BadRequestError'),
				},
				'Bad Request',
			),
			KEY,
			BASE,
			[],
			plain,
		);
	}

	it('scrubs a link key in the spelling it was sent (`+` for a space)', () => {
		const error = rejected(
			{
				misc_notes:
					'https://hooks.contoso.com/in?campaign=spring&secret=my+long+passphrase',
			},
			'Notes parameter secret my+long+passphrase is not allowed for campaign spring',
		);
		expect(error.message).toBe(
			'AWeber 400: Notes parameter secret [REDACTED] is not allowed for campaign spring (BadRequestError)',
		);
		expect(JSON.stringify(error.body)).not.toContain('passphrase');
	});

	it('scrubs a link key even when it equals a field name AWeber uses', () => {
		const error = rejected(
			{
				email: 'user@example.com',
				misc_notes: 'https://hooks.contoso.com/in?secret=email',
			},
			'Notes parameter secret email is not allowed',
			// The operation's own field names, which stay in a reason (Y79).
			['email', 'misc_notes'],
		);
		expect(error.message).toBe(
			'AWeber 400: Notes parameter secret [REDACTED] is not allowed (BadRequestError)',
		);
	});
});
