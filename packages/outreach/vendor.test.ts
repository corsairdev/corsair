// Literal requests and answers from Outreach's API v2 guides (developers.outreach.io/api/):
// making-requests (JSON:API documents, filters, cursor pages, errors), getting-started (scopes,
// rate limits), bulk-api (batch actions) and webhooks.
import { ApiError } from 'corsair/http';
import { createOutreachOperation } from './endpoints';
import { outreachEndpointMeta } from './endpoints/catalog';
import type { OutreachContext } from './index';

const KEY = 'outreach-test-token-5d81c0';
const WEBHOOK_SECRET = 'whsec-outreach-test-81f2';
const JSON_API = 'application/vnd.api+json';

type Sent = { url: URL; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

function context(
	options: { tenantId?: string; webhookSecret?: string | null } = {},
): OutreachContext {
	return {
		key: KEY,
		tenantId: options.tenantId ?? 'default',
		options: {},
		db: {},
		$getAccountId: async () => '',
		keys: {
			get_access_token: () => Promise.resolve(KEY),
			get_webhook_signature: () =>
				Promise.resolve(
					options.webhookSecret === undefined
						? WEBHOOK_SECRET
						: options.webhookSecret,
				),
		},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as OutreachContext;
}

function respond(
	...replies: Array<[number, unknown, Record<string, string>?]>
) {
	let call = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		sent.push({
			url: new URL(String(input)),
			method: String(init?.method ?? 'GET'),
			headers: new Headers(init?.headers),
			body: init?.body,
		});
		const [status, body, headers = {}] = replies[
			Math.min(call++, replies.length - 1)
		] ?? [204, undefined];
		return body === undefined
			? new Response(null, { status, headers })
			: new Response(JSON.stringify(body), {
					status,
					headers: { 'content-type': JSON_API, ...headers },
				});
	});
}

// `unknown` because the sent body is the JSON text the client wrote.
function sentDocument(index = 0): unknown {
	return JSON.parse(String(sent[index]?.body));
}

beforeEach(() => {
	sent = [];
});
afterEach(() => {
	jest.useRealTimers();
	jest.restoreAllMocks();
});

const prospect = {
	type: 'prospect',
	id: 1,
	attributes: {
		firstName: 'Sally',
		lastName: 'Ng',
		createdAt: '2017-01-01T00:00:00.000Z',
	},
	relationships: { account: { data: { type: 'account', id: 1 } } },
	links: { self: 'https://api.outreach.io/api/v2/prospects/1' },
};

describe('Outreach API v2, literal docs examples', () => {
	it('sends the OAuth token as a Bearer token and reads the JSON:API answer as JSON', async () => {
		respond([200, { data: prospect }]);
		const result = await createOutreachOperation('prospects.get')(context(), {
			id: 1,
		});
		expect(sent).toHaveLength(1);
		expect(sent[0]?.method).toBe('GET');
		expect(sent[0]?.url.href).toBe(
			'https://api.outreach.io/api/v2/prospects/1',
		);
		expect(sent[0]?.headers.get('authorization')).toBe(`Bearer ${KEY}`);
		expect(sent[0]?.headers.get('accept')).toBe(JSON_API);
		expect(result).toMatchObject({
			data: { type: 'prospect', id: 1, attributes: { firstName: 'Sally' } },
		});
	});

	it('follows the page[after] cursor of links.next to the next page', async () => {
		const after =
			'eyJjbiI6IkFwaVYyOjpQcm9zcGVjdHNDb250cm9sbGVyIiwic3AiOm51bGwsInN2IjpbXSwiaWQiOjIyNSwidiI6MX0';
		respond(
			[
				200,
				{
					data: [prospect],
					links: {
						first: 'https://api.outreach.io/api/v2/prospects?page[size]=50',
						next: `https://api.outreach.io/api/v2/prospects?page[size]=50&page[after]=${after}`,
					},
				},
			],
			[200, { data: [{ ...prospect, id: 2 }], links: {} }],
		);
		const list = createOutreachOperation('prospects.list');
		const first = await list(context(), {
			filter: { firstName: 'Sally' },
			sort: '-updatedAt',
			pageSize: 50,
		});
		const next = new URL(String(first.links?.next));
		const second = await list(context(), {
			filter: { firstName: 'Sally' },
			sort: '-updatedAt',
			pageSize: 50,
			pageAfter: next.searchParams.get('page[after]') ?? undefined,
		});
		expect(sent).toHaveLength(2);
		expect(sent[0]?.url.pathname).toBe('/api/v2/prospects');
		expect(sent[0]?.url.searchParams.get('filter[firstName]')).toBe('Sally');
		expect(sent[0]?.url.searchParams.get('sort')).toBe('-updatedAt');
		expect(sent[0]?.url.searchParams.get('page[size]')).toBe('50');
		expect(sent[0]?.url.searchParams.has('page[after]')).toBe(false);
		// A plain filter keeps the classic syntax.
		expect(sent[0]?.url.searchParams.has('newFilterSyntax')).toBe(false);
		expect(sent[1]?.url.searchParams.get('page[after]')).toBe(after);
		expect(second.data?.map((item) => item.id)).toEqual([2]);
	});

	it('writes a list or range filter in the new filter syntax', async () => {
		respond([200, { data: [] }]);
		await createOutreachOperation('prospects.list')(context(), {
			filter: {
				id: [1, 2, 3],
				updatedAt: { gte: '2026-01-01T00:00:00Z' },
				account: { id: 7 },
			},
		});
		const query = sent[0]?.url.searchParams;
		expect(query?.getAll('filter[id][]')).toEqual(['1', '2', '3']);
		expect(query?.get('filter[updatedAt][gte]')).toBe('2026-01-01T00:00:00Z');
		expect(query?.get('filter[account][id]')).toBe('7');
		expect(query?.get('newFilterSyntax')).toBe('true');
	});

	it('creates a prospect with the documented JSON:API document', async () => {
		respond([
			201,
			{ data: { ...prospect, attributes: { firstName: 'John' } } },
		]);
		await createOutreachOperation('prospects.create')(context(), {
			attributes: { firstName: 'John' },
			relationships: { account: { data: { type: 'account', id: 1 } } },
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url.href).toBe('https://api.outreach.io/api/v2/prospects');
		expect(sent[0]?.headers.get('content-type')).toBe(JSON_API);
		expect(sentDocument()).toEqual({
			data: {
				type: 'prospect',
				attributes: { firstName: 'John' },
				relationships: { account: { data: { type: 'account', id: 1 } } },
			},
		});
	});

	it('updates with the id in the document and clears a relationship with null', async () => {
		respond([200, { data: prospect }]);
		await createOutreachOperation('prospects.update')(context(), {
			id: 1,
			attributes: { firstName: 'Sal' },
			relationships: { account: { data: null } },
		});
		expect(sent[0]?.method).toBe('PATCH');
		expect(sent[0]?.url.pathname).toBe('/api/v2/prospects/1');
		expect(sentDocument()).toEqual({
			data: {
				type: 'prospect',
				id: 1,
				attributes: { firstName: 'Sal' },
				relationships: { account: { data: null } },
			},
		});
	});

	it('keeps the org settings UUID as a string id', async () => {
		const id = '0f6c2b1e-8d43-4c7a-9b6e-3a2d5e7f9c10';
		respond([200, { data: { type: 'orgSetting', id: 1, attributes: {} } }]);
		await createOutreachOperation('orgSettings.update')(context(), {
			id,
			attributes: { sendExclusions: 'ceo@acme.example' },
		});
		expect(sent[0]?.url.pathname).toBe(`/api/v2/orgSettings/${id}`);
		expect(sentDocument()).toEqual({
			data: {
				type: 'orgSetting',
				id,
				attributes: { sendExclusions: 'ceo@acme.example' },
			},
		});
	});

	it('deletes a prospect and reads the empty 204 as success', async () => {
		respond([204, undefined]);
		const result = await createOutreachOperation('prospects.delete')(
			context(),
			{ id: 1 },
		);
		expect(sent[0]?.method).toBe('DELETE');
		expect(sent[0]?.url.pathname).toBe('/api/v2/prospects/1');
		expect(result).toEqual({ success: true });
	});

	it('runs a bulk modify on the records actionParams[filter] matches (api/bulk-api)', async () => {
		respond([
			200,
			{
				data: {
					type: 'batch',
					id: 1156,
					attributes: {
						action: 'bulk_modify',
						confirmCount: 2,
						state: 'pending',
					},
				},
			},
		]);
		const batch = await createOutreachOperation('batches.modifyAccounts')(
			context(),
			{
				actionParams: { filter: { id: [1, 2, 3], owner: { id: 123 } } },
				attributes: {
					companyType: 'Public Company',
					custom1: 'edit from bulk',
				},
			},
		);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url.pathname).toBe(
			'/api/v2/batches/actions/accountsBulkModify',
		);
		expect(
			sent[0]?.url.searchParams.getAll('actionParams[filter][id][]'),
		).toEqual(['1', '2', '3']);
		expect(
			sent[0]?.url.searchParams.get('actionParams[filter][owner][id]'),
		).toBe('123');
		// Bulk actions send only the attributes, no resource type.
		expect(sentDocument()).toEqual({
			data: {
				attributes: {
					companyType: 'Public Company',
					custom1: 'edit from bulk',
				},
			},
		});
		expect(batch).toMatchObject({
			data: { id: 1156, attributes: { state: 'pending' } },
		});
	});

	it('refuses a bulk filter with no condition instead of acting on all records', async () => {
		respond([200, { data: { type: 'batch', id: 1 } }]);
		// An empty list is already refused by the input schema.
		const filters: Array<Record<string, Record<string, string>>> = [
			{},
			{ owner: {} },
		];
		for (const filter of filters) {
			await expect(
				createOutreachOperation('batches.modifyAccounts')(context(), {
					actionParams: { filter, skipConfirmation: true },
					attributes: { custom1: 'edit from bulk' },
				}),
			).rejects.toThrow(
				'outreach batches.modifyAccounts: actionParams.filter has no condition',
			);
		}
		expect(sent).toHaveLength(0);
	});

	it('refuses a bulk action with neither a filter nor ids unless allRecords is true (Y92)', async () => {
		respond([200, { data: { type: 'batch', id: 1 } }]);
		// Outreach: "In the absence of any filter the action would trigger on ALL the records".
		await expect(
			createOutreachOperation('batches.modifyAccounts')(context(), {
				attributes: { custom1: 'edit from bulk' },
			}),
		).rejects.toThrow(
			'outreach batches.modifyAccounts refused: without actionParams.filter or attributes.ids the action runs on ALL records it applies to. Name the records, or pass allRecords: true to act on all of them.',
		);
		expect(sent).toHaveLength(0);
		await createOutreachOperation('batches.modifyAccounts')(context(), {
			attributes: { custom1: 'edit from bulk' },
			allRecords: true,
		});
		expect(sent).toHaveLength(1);
		const keys = [...(sent[0]?.url.searchParams.keys() ?? [])];
		// The flag is the plugin's own; Outreach never sees it.
		expect(keys.some((key) => key.startsWith('actionParams[filter]'))).toBe(
			false,
		);
		expect(keys).not.toContain('allRecords');
	});

	it('acts on the ids named in attributes.ids without a filter (Y92)', async () => {
		respond([200, { data: { type: 'batch', id: 1 } }]);
		await createOutreachOperation('batches.deleteProspects')(context(), {
			attributes: { ids: [1, 2] },
		});
		expect(sent).toHaveLength(1);
	});

	it('refuses a bulk filter key the list filter does not have (Y92)', async () => {
		respond([200, { data: { type: 'batch', id: 1 } }]);
		// Outreach ignores a filter name it doesn't know, so `ownr` would match every account.
		await expect(
			createOutreachOperation('batches.modifyAccounts')(context(), {
				// @ts-expect-error: the input type refuses the misspelled key too.
				actionParams: { filter: { ownr: { id: 7 } } },
				attributes: { custom1: 'edit from bulk' },
			}),
		).rejects.toThrow(
			'Invalid input for outreach batches.modifyAccounts: actionParams.filter: 1 unknown field',
		);
		expect(sent).toHaveLength(0);
	});

	it('confirms a pending batch with actionParams[confirmedCount]', async () => {
		respond([200, { data: { type: 'batch', id: 1156, attributes: {} } }]);
		await createOutreachOperation('batches.confirm')(context(), {
			id: 1156,
			actionParams: { confirmedCount: 2 },
		});
		expect(sent[0]?.url.pathname).toBe('/api/v2/batches/1156/actions/confirm');
		expect(sent[0]?.url.searchParams.get('actionParams[confirmedCount]')).toBe(
			'2',
		);
	});

	it("fills a webhook's secret from the tenant and never hands back secret or cleanupToken", async () => {
		respond([
			201,
			{
				data: {
					type: 'webhook',
					id: 1,
					attributes: {
						action: 'completed',
						active: true,
						cleanupToken: 'eyJh.cleanup.token',
						resource: 'task',
						secret: WEBHOOK_SECRET,
						url: 'https://foo.bar/outreach?tenantId=acme',
					},
				},
			},
		]);
		const result = await createOutreachOperation('webhooks.create')(
			context({ tenantId: 'acme' }),
			{
				attributes: {
					action: 'completed',
					resource: 'task',
					url: 'https://foo.bar/outreach?tenantId=acme',
				},
			},
		);
		expect(sentDocument()).toEqual({
			data: {
				type: 'webhook',
				attributes: {
					action: 'completed',
					resource: 'task',
					url: 'https://foo.bar/outreach?tenantId=acme',
					secret: WEBHOOK_SECRET,
				},
			},
		});
		expect(JSON.stringify(result)).not.toContain(WEBHOOK_SECRET);
		expect(JSON.stringify(result)).not.toContain('cleanup');
		expect(result).toMatchObject({
			data: {
				attributes: {
					action: 'completed',
					active: true,
					url: 'https://foo.bar/[REDACTED]',
				},
			},
		});
	});

	// developers.outreach.io/api/webhooks: "attributes that should not be visible to anyone like
	// the `secret` used for payload signing, the `cleanupToken` or sensitive parts of the URL".
	it('keeps only the origin of a webhook URL on every read (Y27/Y44)', async () => {
		const webhook = (id: number, url: string) => ({
			type: 'webhook',
			id,
			attributes: { action: '*', active: true, resource: '*', url },
		});
		respond(
			[
				200,
				{
					data: [
						webhook(
							1,
							'https://hooks.zapier.com/hooks/catch/123/abc/?token=s3cr3t-tok',
						),
						webhook(2, 'https://user:pa55@foo.bar/'),
						webhook(3, 'https://foo.bar'),
						webhook(4, 'not a url'),
					],
				},
			],
			[
				200,
				{ data: webhook(1, 'https://hooks.slack.com/services/T000/B000/XXXX') },
			],
		);
		const list = await createOutreachOperation('webhooks.list')(context(), {});
		expect(JSON.stringify(list)).not.toContain('s3cr3t-tok');
		expect(JSON.stringify(list)).not.toContain('pa55');
		expect(
			(list as { data: Array<{ attributes: { url: string } }> }).data.map(
				(item) => item.attributes.url,
			),
		).toEqual([
			'https://hooks.zapier.com/[REDACTED]',
			'https://foo.bar/[REDACTED]',
			'https://foo.bar/',
			'[REDACTED]',
		]);
		const one = await createOutreachOperation('webhooks.get')(context(), {
			id: 1,
		});
		expect(one).toMatchObject({
			data: { attributes: { url: 'https://hooks.slack.com/[REDACTED]' } },
		});
	});

	it("drops a mailbox's SendGrid endpoint, kept in included resources too", async () => {
		const mailbox = {
			type: 'mailbox',
			id: 3,
			attributes: {
				email: 'rep@acme.example',
				sendgridWebhookUrl: 'https://api.outreach.io/sendgrid/hooks/abc123',
			},
		};
		respond([200, { data: [mailbox], included: [mailbox] }]);
		const result = await createOutreachOperation('mailboxes.list')(
			context(),
			{},
		);
		expect(JSON.stringify(result)).not.toContain('sendgrid/hooks');
		expect(result).toMatchObject({
			data: [{ attributes: { email: 'rep@acme.example' } }],
		});
	});

	it('refuses to create a webhook Corsair could never verify', async () => {
		respond([201, { data: { type: 'webhook', id: 1 } }]);
		await expect(
			createOutreachOperation('webhooks.create')(
				context({ tenantId: 'acme', webhookSecret: null }),
				{ attributes: { url: 'https://foo.bar/outreach' } },
			),
		).rejects.toThrow('No Outreach webhook secret is set');
		expect(sent).toHaveLength(0);
	});

	it('turns a webhook off without a stored secret, and asks for one for any other change', async () => {
		respond([
			200,
			{ data: { type: 'webhook', id: 1, attributes: { active: false } } },
		]);
		const off = await createOutreachOperation('webhooks.update')(
			context({ tenantId: 'acme', webhookSecret: null }),
			{ id: 1, attributes: { active: false } },
		);
		expect(sent[0]?.method).toBe('PATCH');
		expect(sentDocument()).toEqual({
			data: { type: 'webhook', id: 1, attributes: { active: false } },
		});
		expect(off).toMatchObject({ data: { attributes: { active: false } } });
		await expect(
			createOutreachOperation('webhooks.update')(
				context({ tenantId: 'acme', webhookSecret: null }),
				{ id: 1, attributes: { active: true } },
			),
		).rejects.toThrow('No Outreach webhook secret is set');
		await expect(
			createOutreachOperation('webhooks.update')(
				context({ tenantId: 'acme', webhookSecret: null }),
				{
					id: 1,
					attributes: { active: false, url: 'https://foo.bar/other' },
				},
			),
		).rejects.toThrow('No Outreach webhook secret is set');
		expect(sent).toHaveLength(1);
	});

	it('reads a custom object whose name matches an Object.prototype member', async () => {
		const record = {
			type: 'constructor',
			id: 7,
			attributes: { name: 'kept' },
		};
		respond([200, { data: [record] }]);
		const result = await createOutreachOperation('customObjects.list')(
			context(),
			{ objectName: 'constructor' },
		);
		expect(sent[0]?.url.pathname).toBe('/api/v2/customObjects/constructor');
		expect(result).toMatchObject({ data: [{ attributes: { name: 'kept' } }] });
	});

	it('keeps the documented not-found error id and detail', async () => {
		respond([
			404,
			{
				errors: [
					{
						id: 'resourceNotFound',
						title: 'Resource Not Found',
						detail: "Could not find 'prospect' with ID '1'.",
					},
				],
			},
		]);
		const error = await createOutreachOperation('prospects.get')(context(), {
			id: 1,
		}).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(404);
		expect((error as ApiError).message).toContain('resourceNotFound');
		expect((error as ApiError).message).toContain("Could not find 'prospect'");
	});

	it('names the attribute of a documented validation error', async () => {
		respond([
			422,
			{
				errors: [
					{
						id: 'validationError',
						title: 'Validation Error',
						detail: "Name can't be blank.",
						source: { pointer: '/data/attributes/name' },
					},
				],
			},
		]);
		const error = await createOutreachOperation('accounts.create')(context(), {
			attributes: { domain: 'acme.example' },
		}).catch((caught: unknown) => caught);
		expect((error as ApiError).status).toBe(422);
		expect((error as ApiError).message).toContain(
			"validationError: /data/attributes/name: Name can't be blank.",
		);
	});

	it('keeps the missing scope of a 403', async () => {
		respond([
			403,
			{
				errors: [
					{
						id: 'unauthorizedOauthScope',
						title: 'Unauthorized OAuth Scope',
						detail:
							"Your authorization does not include the required scope 'prospects.read'.",
					},
				],
			},
		]);
		const error = await createOutreachOperation('prospects.list')(
			context(),
			{},
		).catch((caught: unknown) => caught);
		expect((error as ApiError).status).toBe(403);
		expect((error as ApiError).message).toContain('prospects.read');
	});

	it('drops an email the call sent when Outreach quotes it back', async () => {
		respond([
			422,
			{
				errors: [
					{
						id: 'validationError',
						title: 'Validation Error',
						detail: 'jane.doe@acme.example has already been taken.',
						source: { pointer: '/data/attributes/emails' },
					},
				],
			},
		]);
		const error = await createOutreachOperation('prospects.create')(context(), {
			attributes: { emails: ['jane.doe@acme.example'] },
		}).catch((caught: unknown) => caught);
		expect((error as ApiError).status).toBe(422);
		expect(JSON.stringify(error)).not.toContain('jane.doe@acme.example');
		expect((error as ApiError).message).not.toContain('jane.doe@acme.example');
		expect((error as ApiError).message).toContain('has already been taken');
	});

	// developers.outreach.io/api/getting-started, Rate Limiting: 10,000 requests per user per
	// hour; the 429 names the time to try again.
	const rateLimited = (at: string) => ({
		errors: [
			{
				id: 'rateLimitExceeded',
				title: 'Rate Limit Exceeded',
				detail: `You have exceeded your permitted rate limit of 10,000; please try again at ${at}.`,
			},
		],
	});

	// "All responses include three rate-limiting headers ... the `X-RateLimit-Reset` header (alias
	// as the `Retry-After` header) indicates when the rate limit counter will reset": a Unix time.
	const limitHeaders = (resetAt: string) => {
		const epoch = String(Date.parse(`${resetAt}Z`) / 1000);
		return {
			'x-ratelimit-limit': '10000',
			'x-ratelimit-remaining': '0',
			'x-ratelimit-reset': epoch,
			'retry-after': epoch,
		};
	};

	it('waits until the reset a 429 names when it is within a minute, then retries', async () => {
		jest.useFakeTimers({ now: Date.parse('2026-12-09T10:00:00Z') });
		respond(
			[
				429,
				rateLimited('2026-12-09T10:00:05'),
				limitHeaders('2026-12-09T10:00:05'),
			],
			[200, { data: [] }],
		);
		const pending = createOutreachOperation('prospects.list')(context(), {});
		await jest.advanceTimersByTimeAsync(4_999);
		expect(sent).toHaveLength(1);
		await jest.advanceTimersByTimeAsync(1);
		await expect(pending).resolves.toMatchObject({ data: [] });
		expect(sent).toHaveLength(2);
	});

	it('fails at once when the hourly limit resets later than a minute from now', async () => {
		jest.useFakeTimers({ now: Date.parse('2026-12-09T10:00:00Z') });
		respond([
			429,
			rateLimited('2026-12-09T10:41:00'),
			limitHeaders('2026-12-09T10:41:00'),
		]);
		const error = await createOutreachOperation('prospects.list')(
			context(),
			{},
		).catch((caught: unknown) => caught);
		expect(sent).toHaveLength(1);
		expect((error as ApiError).status).toBe(429);
		// The reset 41 minutes away, not the Unix time read as seconds (Y72).
		expect((error as ApiError).retryAfter).toBe(41 * 60 * 1000);
		expect((error as ApiError).rateLimitReset).toBe(
			Date.parse('2026-12-09T10:41:00Z'),
		);
		expect((error as ApiError).rateLimitRemaining).toBe(0);
		expect((error as ApiError).rateLimitLimit).toBe(10000);
		expect((error as ApiError).message).toContain('please try again at');
	});

	it('stops retrying once the waits of one call would pass a minute in all (Y64)', async () => {
		jest.useFakeTimers({ now: Date.parse('2026-12-09T10:00:00Z') });
		respond(
			[
				429,
				rateLimited('2026-12-09T10:00:25'),
				limitHeaders('2026-12-09T10:00:25'),
			],
			[
				429,
				rateLimited('2026-12-09T10:00:50'),
				limitHeaders('2026-12-09T10:00:50'),
			],
			[
				429,
				rateLimited('2026-12-09T10:01:15'),
				limitHeaders('2026-12-09T10:01:15'),
			],
			[200, { data: [] }],
		);
		const pending = createOutreachOperation('prospects.list')(
			context(),
			{},
		).catch((caught: unknown) => caught);
		await jest.advanceTimersByTimeAsync(50_000);
		const error = await pending;
		expect(sent).toHaveLength(3);
		expect((error as ApiError).status).toBe(429);
		expect((error as ApiError).retryAfter).toBe(25_000);
	});

	// getting-started, Maintenance: a 503 with "a ISO-8601-formatted timestamp in its `Retry-After`
	// header" and the same time in the error.
	it('gives a maintenance 503 the wait until the time it names', async () => {
		jest.useFakeTimers({ now: Date.parse('2026-12-09T10:00:00Z') });
		respond([
			503,
			{
				errors: [
					{
						id: 'scheduledServerMaintenance',
						title: 'Scheduled Server Maintenance',
						detail:
							'Scheduled server maintenance is under way; please try again at 2026-12-09T10:30:00',
					},
				],
			},
			{ 'retry-after': '2026-12-09T10:30:00' },
		]);
		const error = await createOutreachOperation('prospects.create')(context(), {
			attributes: { firstName: 'Sally' },
		}).catch((caught: unknown) => caught);
		expect((error as ApiError).status).toBe(503);
		expect((error as ApiError).retryAfter).toBe(30 * 60 * 1000);
		expect((error as ApiError).message).toContain('scheduledServerMaintenance');
	});
});

describe('risk levels', () => {
	const risk = (id: string) =>
		outreachEndpointMeta[id as keyof typeof outreachEndpointMeta]?.riskLevel;

	it('asks approval for anything that emails people, enrolls them or changes access', () => {
		for (const id of [
			'mailings.create',
			'sequenceStates.create',
			'sequences.activate',
			'tasks.deliver',
			'webhooks.create',
			'users.create',
			'orgSettings.update',
			'batches.addProspectsToSequence',
			'batches.modifyAccounts',
			'imports.bulkUpsert',
			'imports.generateUploadLink',
			'mailboxes.unlinkEwsMasterAccount',
		]) {
			expect([id, risk(id)]).toEqual([id, 'destructive']);
		}
	});

	// Y71: `optedOut: false` "revert[s] the opt out"; a `transactional` sequence decides "whether
	// prospect opt out preferences are respected"; rulesets.update is rated for the same effect.
	it('asks approval for writes that can undo or skip an opt-out', () => {
		for (const id of [
			'prospects.create',
			'prospects.update',
			'sequences.create',
			'sequences.update',
			'rulesets.update',
		]) {
			expect([id, risk(id)]).toEqual([id, 'destructive']);
		}
	});

	it('keeps call and recording reads at read: their audio links are dropped (Y20)', () => {
		expect(
			[
				'calls.get',
				'calls.list',
				'kaiaRecordings.get',
				'kaiaRecordings.list',
			].map((id) => [id, risk(id)]),
		).toEqual([
			['calls.get', 'read'],
			['calls.list', 'read'],
			['kaiaRecordings.get', 'read'],
			['kaiaRecordings.list', 'read'],
		]);
	});
});

describe('inputs', () => {
	it('refuses a field passed next to attributes instead of dropping it (Y18)', async () => {
		respond([201, { data: prospect }]);
		const error = await createOutreachOperation('prospects.create')(
			context(),
			// `never` because the misplaced field is the point of the test.
			{ firstName: 'Sally', attributes: { lastName: 'Ng' } } as never,
		).catch((caught: unknown) => caught);
		expect((error as Error).message).toBe(
			'Invalid input for outreach prospects.create: input: 1 unknown field; this operation takes attributes, relationships',
		);
		expect(sent).toHaveLength(0);
	});

	// Y17/Y71: 'A string ("opted_in", "opted_out", "null")'; null itself stays allowed.
	it('takes only the documented opt statuses', async () => {
		respond([200, { data: prospect }]);
		const error = await createOutreachOperation('prospects.update')(context(), {
			id: 1,
			// `never` because the undocumented value is the point of the test.
			attributes: { emailsOptStatus: 'maybe' } as never,
		}).catch((caught: unknown) => caught);
		expect((error as Error).message).toContain('emailsOptStatus');
		expect(sent).toHaveLength(0);
		await createOutreachOperation('prospects.update')(context(), {
			id: 1,
			attributes: { emailsOptStatus: 'opted_out', callsOptStatus: null },
		});
		expect(sent).toHaveLength(1);
	});

	it('refuses an unknown key inside the document at any depth (Y36)', async () => {
		respond([201, { data: prospect }]);
		const create = createOutreachOperation('prospects.create');
		for (const input of [
			{ attributes: { firstName: 'Sally', fristName: 'Sally' } },
			{
				attributes: { firstName: 'Sally' },
				relationships: {
					account: { data: { type: 'account', id: 1, name: 'Acme' } },
				},
			},
		]) {
			// `never` because the unknown key is the point of the test.
			const error = await create(context(), input as never).catch(
				(caught: unknown) => caught,
			);
			expect((error as Error).message).toMatch(/unknown|Unrecognized/i);
		}
		expect(sent).toHaveLength(0);
	});

	it('refuses a value outside a list the reference gives only in prose (Y17)', async () => {
		respond([201, { data: { type: 'task', id: 1 } }]);
		const create = createOutreachOperation('tasks.create');
		const error = await create(context(), {
			// `never` because the refused value is the point of the test.
			attributes: { action: 'meeting' } as never,
		}).catch((caught: unknown) => caught);
		// zod's reason names the allowed values, never the value sent (Y47).
		expect((error as Error).message).toContain(
			'attributes.action: Invalid option: expected one of',
		);
		expect((error as Error).message).not.toContain('meeting');
		await create(context(), { attributes: { action: 'in_person' } });
		expect(sent).toHaveLength(1);
	});

	it('creates a user without the invitation email (Invite New Users)', async () => {
		respond([201, { data: { type: 'user', id: 1 } }]);
		await createOutreachOperation('users.create')(context(), {
			attributes: { email: 'test-user@acme.example' },
			meta: { sendInvite: false },
		});
		expect(sentDocument()).toEqual({
			data: {
				type: 'user',
				attributes: { email: 'test-user@acme.example' },
				meta: { sendInvite: false },
			},
		});
	});

	it('drops the audio links of a call from the answer (Y20)', async () => {
		respond([
			200,
			{
				data: {
					type: 'call',
					id: 1,
					attributes: {
						direction: 'outbound',
						recordingUrl: 'https://recordings.acme.example/calls/1.wav',
						voicemailRecordingUrl:
							'https://recordings.acme.example/calls/1-voicemail.wav',
					},
				},
			},
		]);
		const result = await createOutreachOperation('calls.get')(context(), {
			id: 1,
		});
		expect(result.data?.attributes).toEqual({ direction: 'outbound' });
	});

	it('hands the audio links back on calls.getRecordingLinks, asking only for them (Y54)', async () => {
		const links = {
			recordingUrl: 'https://recordings.acme.example/calls/1.wav',
			voicemailRecordingUrl:
				'https://recordings.acme.example/calls/1-voicemail.wav',
		};
		respond([200, { data: { type: 'call', id: 1, attributes: links } }]);
		const result = await createOutreachOperation('calls.getRecordingLinks')(
			context(),
			{ id: 1 },
		);
		expect(result).toEqual({
			data: { type: 'call', id: 1, attributes: links },
		});
		expect(sent[0]?.method).toBe('GET');
		expect(sent[0]?.url.pathname).toBe('/api/v2/calls/1');
		expect(sent[0]?.url.searchParams.get('fields[call]')).toBe(
			'recordingUrl,voicemailRecordingUrl',
		);
	});

	it("hands a Kaia recording's audio and transcript links back on kaiaRecordings.getLinks (Y54)", async () => {
		const links = {
			recordingUrl: 'https://kaia.acme.example/recordings/7.mp3',
			transcriptUrl: 'https://kaia.acme.example/transcripts/7.json?sig=abc',
		};
		respond([
			200,
			{ data: { type: 'kaiaRecording', id: 7, attributes: links } },
		]);
		const result = await createOutreachOperation('kaiaRecordings.getLinks')(
			context(),
			{ id: 7 },
		);
		expect(result).toEqual({
			data: { type: 'kaiaRecording', id: 7, attributes: links },
		});
		expect(sent[0]?.url.pathname).toBe('/api/v2/kaiaRecordings/7');
		expect(sent[0]?.url.searchParams.get('fields[kaiaRecording]')).toBe(
			'recordingUrl,transcriptUrl',
		);
	});
});
