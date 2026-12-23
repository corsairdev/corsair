// Literal requests and responses for Pylon's REST API: routes, bodies and fields from
// docs.usepylon.com's API reference pages (the OpenAPI block of each endpoint), its
// "Authentication", "API conventions", "Errors" and "Rate limits" pages. No Pylon account
// was available (trials only through a sales demo), so the payloads are the documented
// shapes, trimmed to the fields each test reads.
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createPylonOperation } from './endpoints';
import { PylonManifestSchema, pylonManifest } from './endpoints/manifest';
import { customerMapKeys } from './endpoints/openapi-schema';
import type { PylonContext } from './index';
import { PYLON_API_BASES, pylon, pylonRegionOf } from './index';

const US_TOKEN = 'pylon_api_8f3c2a91d7e4b6051c9e';
const EU_TOKEN = 'pylon_api_eu_4b7e1d9c2a6f8053e1d7';
const LEGACY_TOKEN = '6d2f9a8c4e1b7d3a5f0c9e2b';

const ISSUE_ID = '8a3f6d21-4c7b-4e95-b0d8-1f2e3a4b5c6d';
const MESSAGE_ID = 'a1c3e5f7-9b0d-4f2a-8c4e-6a8b0c2d4e6f';

type Sent = { url: string; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

/** Answers every call with the next reply ([status, JSON body, headers]). */
function respond(replies: Array<[number, unknown, Record<string, string>?]>) {
	let call = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const request = input instanceof Request ? input : undefined;
		sent.push({
			url: String(request?.url ?? input),
			method: String(init?.method ?? request?.method ?? 'GET'),
			headers: new Headers(init?.headers ?? request?.headers),
			body: init?.body,
		});
		const [status, body, headers] = replies[
			Math.min(call++, replies.length - 1)
		] ?? [200, undefined];
		if (body === undefined) return new Response(null, { status, headers });
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json', ...headers },
		});
	});
}

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

// `unknown` because the key builder is read off the plugin object without its generics.
type KeyBuilder = (ctx: unknown, source: string) => Promise<string>;

/** A key-builder context whose stored values are `stored`. */
function keysOf(
	stored: Partial<Record<'api_key' | 'region' | 'webhook_signature', string>>,
	tenantId?: string,
) {
	const get = (name: keyof typeof stored) => async () => stored[name] ?? null;
	return {
		...(tenantId ? { tenantId } : {}),
		keys: {
			get_api_key: get('api_key'),
			get_region: get('region'),
			get_webhook_signature: get('webhook_signature'),
		},
	};
}

function keyBuilderOf(plugin: ReturnType<typeof pylon>): KeyBuilder {
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function context(
	key: string,
	tenantId?: string,
	options: Record<string, string> = {},
): PylonContext {
	return {
		key,
		options,
		...(tenantId ? { tenantId } : {}),
		db: {},
		$getAccountId: async () => '',
	} as unknown as PylonContext;
}

// An Issue as the reference page's schema lists it, trimmed to the fields the tests read.
const ISSUE = {
	id: ISSUE_ID,
	number: 1423,
	title: 'Export to CSV fails for large reports',
	body_html:
		'<p>The export spins and never finishes for reports over 50k rows.</p>',
	state: 'waiting_on_you',
	source: 'slack',
	type: 'conversation',
	link: 'https://app.usepylon.com/issues?issueNumber=1423',
	created_at: '2026-11-30T14:03:27Z',
	updated_at: '2026-12-01T09:12:44Z',
	customer_portal_title: '',
	customer_portal_visible: false,
	is_issue_group: false,
	number_of_touches: 3,
	account: { id: '5c1e7f2a-3b9d-4e8a-a6f1-0d2c4b7e9a13' },
};

describe('Pylon regions', () => {
	it('sends a US token as a Bearer token to api.usepylon.com', async () => {
		respond([
			[200, { data: { id: 'org_1', name: 'Northwind' }, request_id: 'req_1' }],
		]);
		const key = await keyBuilderOf(pylon())(
			keysOf({ api_key: US_TOKEN }),
			'endpoint',
		);
		const me = await createPylonOperation('me.get')(context(key), {});
		expect(sent[0]?.url).toBe('https://api.usepylon.com/me');
		expect(sent[0]?.headers.get('authorization')).toBe(`Bearer ${US_TOKEN}`);
		expect(me.data?.name).toBe('Northwind');
	});

	it('sends an EU token (pylon_api_eu_) to api.eu.usepylon.com', async () => {
		respond([
			[200, { data: { id: 'org_2', name: 'Contoso' }, request_id: 'req_2' }],
		]);
		const key = await keyBuilderOf(pylon())(
			keysOf({ api_key: EU_TOKEN }),
			'endpoint',
		);
		await createPylonOperation('me.get')(context(key), {});
		expect(sent[0]?.url).toBe('https://api.eu.usepylon.com/me');
	});

	it('sends a token made before prefixes to the stored region, else the US', async () => {
		respond([
			[200, { data: { id: 'org_3', name: 'Fabrikam' }, request_id: 'req_3' }],
		]);
		const build = keyBuilderOf(pylon());
		const eu = await build(
			keysOf({ api_key: LEGACY_TOKEN, region: 'eu' }),
			'endpoint',
		);
		await createPylonOperation('me.get')(context(eu), {});
		const us = await build(keysOf({ api_key: LEGACY_TOKEN }), 'endpoint');
		await createPylonOperation('me.get')(context(us), {});
		expect(sent.map((call) => call.url)).toEqual([
			'https://api.eu.usepylon.com/me',
			'https://api.usepylon.com/me',
		]);
	});

	it('keeps a prefixed token in its own region whatever region is stored', async () => {
		expect(pylonRegionOf(US_TOKEN, 'eu')).toBe('us');
		expect(pylonRegionOf(EU_TOKEN, 'us')).toBe('eu');
		expect(pylonRegionOf(LEGACY_TOKEN, ' EU ')).toBe('eu');
		expect(() => pylonRegionOf(LEGACY_TOKEN, 'apac')).toThrow(
			'Invalid Pylon region',
		);
		expect(PYLON_API_BASES).toEqual({
			us: 'https://api.usepylon.com',
			eu: 'https://api.eu.usepylon.com',
		});
	});

	it('applies options to the default tenant only (X19)', async () => {
		const build = keyBuilderOf(pylon({ key: LEGACY_TOKEN, region: 'eu' }));
		// Default tenant: the options' token and region.
		await expect(build(keysOf({}), 'endpoint')).resolves.toBe(
			JSON.stringify({ key: LEGACY_TOKEN, region: 'eu' }),
		);
		// A named tenant uses its own stored token and region, never the options.
		await expect(
			build(
				keysOf({ api_key: '9e8d7c6b5a4f3e2d1c0b9a8f' }, 'acme'),
				'endpoint',
			),
		).resolves.toBe(
			JSON.stringify({ key: '9e8d7c6b5a4f3e2d1c0b9a8f', region: 'us' }),
		);
		await expect(build(keysOf({}, 'acme'), 'endpoint')).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		// The region option does not reach a named tenant's direct call either.
		respond([
			[200, { data: { id: 'org_4', name: 'Acme' }, request_id: 'req_4' }],
		]);
		await createPylonOperation('me.get')(
			context('9e8d7c6b5a4f3e2d1c0b9a8f', 'acme', { region: 'eu' }),
			{},
		);
		expect(sent[0]?.url).toBe('https://api.usepylon.com/me');
	});

	it('refuses a malformed credential envelope instead of sending it', async () => {
		respond([[200, {}]]);
		await expect(
			createPylonOperation('me.get')(context('{"token":"x"}'), {}),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(sent).toHaveLength(0);
	});
});

describe('Pylon requests', () => {
	it('lists issues in a time window and returns the next cursor', async () => {
		respond([
			[
				200,
				{
					data: [ISSUE],
					pagination: { cursor: 'eyJwYWdlIjoyfQ', has_next_page: true },
					request_id: 'req_5',
				},
			],
		]);
		const page = await createPylonOperation('issues.list')(context(US_TOKEN), {
			start_time: '2026-09-01T00:00:00Z',
			end_time: '2026-10-01T00:00:00Z',
		});
		const url = new URL(sent[0]?.url ?? '');
		expect(`${url.origin}${url.pathname}`).toBe(
			'https://api.usepylon.com/issues',
		);
		expect(url.searchParams.get('start_time')).toBe('2026-09-01T00:00:00Z');
		expect(url.searchParams.get('end_time')).toBe('2026-10-01T00:00:00Z');
		expect(page.data?.[0]?.number).toBe(1423);
		expect(page.pagination?.cursor).toBe('eyJwYWdlIjoyfQ');
	});

	it('refuses an issue list without its time window before sending', async () => {
		respond([[200, {}]]);
		await expect(
			createPylonOperation('issues.list')(context(US_TOKEN), {
				start_time: '2026-09-01T00:00:00Z',
			} as never),
		).rejects.toThrow(/Invalid input/);
		expect(sent).toHaveLength(0);
	});

	it("posts the conventions page's search filter, limit and cursor as JSON", async () => {
		respond([[200, { data: [ISSUE], request_id: 'req_6' }]]);
		const filter = {
			operator: 'and',
			subfilters: [
				{ field: 'state', operator: 'in', values: ['new', 'waiting_on_you'] },
				{
					related_object: {
						relationship: 'account',
						filter: { field: 'name', operator: 'equals', value: 'Acme' },
					},
				},
			],
		};
		const found = await createPylonOperation('issues.search')(
			context(US_TOKEN),
			{
				filter,
				limit: 100,
				cursor: 'eyJwYWdlIjoyfQ',
			} as never,
		);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe('https://api.usepylon.com/issues/search');
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			filter,
			limit: 100,
			cursor: 'eyJwYWdlIjoyfQ',
		});
		expect(found.data).toHaveLength(1);
	});

	it('creates an issue that emails the requester (destination_metadata)', async () => {
		respond([[200, { data: ISSUE, request_id: 'req_7' }]]);
		const args = {
			title: 'Export to CSV fails for large reports',
			body_html: '<p>Thanks for the report. We are looking into it.</p>',
			requester_email: 'jane@acme.com',
			requester_name: 'Jane Doe',
			destination_metadata: {
				destination: 'email',
				email: 'support@northwind.com',
			},
		};
		await createPylonOperation('issues.create')(
			context(US_TOKEN),
			args as never,
		);
		expect(sent[0]?.url).toBe('https://api.usepylon.com/issues');
		expect(JSON.parse(String(sent[0]?.body))).toEqual(args);
	});

	it('replies on an issue by number, continuing a message', async () => {
		respond([
			[
				200,
				{
					data: {
						id: 'b2d4f6a8-0c1e-4a3b-9d5f-7b9d1f3b5d7f',
						issue_id: ISSUE_ID,
					},
					request_id: 'req_8',
				},
			],
		]);
		const reply = await createPylonOperation('issues.reply')(
			context(US_TOKEN),
			{
				id: '1423',
				body_html: '<p>A fix is rolling out today.</p>',
				message_id: MESSAGE_ID,
			},
		);
		expect(sent[0]?.url).toBe('https://api.usepylon.com/issues/1423/reply');
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			body_html: '<p>A fix is rolling out today.</p>',
			message_id: MESSAGE_ID,
		});
		expect(reply.data?.issue_id).toBe(ISSUE_ID);
	});

	it('encodes path values so an id cannot reach another route', async () => {
		respond([[200, { data: { id: 'x', name: 'y' }, request_id: 'req_9' }]]);
		await createPylonOperation('customObjects.get')(context(US_TOKEN), {
			type: 'opportunity',
			id: '../../tags',
		});
		expect(sent[0]?.url).toBe(
			'https://api.usepylon.com/custom-objects/opportunity/..%2F..%2Ftags',
		);
	});

	it('uploads an attachment as multipart and returns its signed link', async () => {
		respond([
			[
				200,
				{
					data: {
						id: 'att_1',
						name: 'export-limits.txt',
						description: 'Export limits',
						url: 'https://assets.usepylon.com/att_1?signature=abc',
					},
					request_id: 'req_10',
				},
			],
		]);
		const created = await createPylonOperation('attachments.create')(
			context(US_TOKEN),
			{
				file: {
					base64: 'RXhwb3J0IHRvIENTViBpcyBsaW1pdGVkIHRvIDUwLDAwMCByb3dzLg==',
					filename: 'export-limits.txt',
					contentType: 'text/plain',
				},
				description: 'Export limits',
			} as never,
		);
		expect(sent[0]?.url).toBe('https://api.usepylon.com/attachments');
		const form = sent[0]?.body as FormData;
		expect(form).toBeInstanceOf(FormData);
		expect(form.get('description')).toBe('Export limits');
		expect((form.get('file') as File).name).toBe('export-limits.txt');
		expect(created.data?.url).toContain('https://assets.usepylon.com/');
	});

	it('deletes a tag and reads the bare request_id answer', async () => {
		respond([[200, { request_id: 'req_11' }]]);
		const result = await createPylonOperation('tags.delete')(
			context(US_TOKEN),
			{
				id: 'f1e2d3c4-b5a6-4978-8695-a4b3c2d1e0f9',
			},
		);
		expect(sent[0]?.method).toBe('DELETE');
		expect(sent[0]?.url).toBe(
			'https://api.usepylon.com/tags/f1e2d3c4-b5a6-4978-8695-a4b3c2d1e0f9',
		);
		expect(result.request_id).toBe('req_11');
	});
});

describe('Pylon errors', () => {
	it("answers a wrong-region token with Pylon's documented meaning and drops the token", async () => {
		respond([
			[
				401,
				{
					errors: [
						'This token belongs to the EU region. Use https://api.eu.usepylon.com instead.',
					],
					code: 'wrong_region_token',
					request_id: 'req_12',
				},
			],
		]);
		const error = await createPylonOperation('me.get')(
			context(LEGACY_TOKEN),
			{},
		).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(401);
		expect((error as ApiError).message).toBe(
			'Pylon 401: The token belongs to the other region: store the other `region` (`us` or `eu`).',
		);
		expect((error as ApiError).body).toMatchObject({
			code: 'wrong_region_token',
			request_id: 'req_12',
		});
		expect(JSON.stringify(error)).not.toContain(LEGACY_TOKEN);
	});

	it('answers invalid_filter with its documented meaning and drops the values sent', async () => {
		respond([
			[
				400,
				{
					errors: ['field "account.name" is not supported; use related_object'],
					code: 'invalid_filter',
					filter_errors: [{ message: 'unsupported field', path: 'filter' }],
					request_id: 'req_13',
				},
			],
		]);
		const error = await createPylonOperation('contacts.search')(
			context(US_TOKEN),
			{
				filter: { field: 'email', operator: 'equals', value: 'jane@acme.com' },
			} as never,
		).catch((caught: unknown) => caught);
		expect((error as ApiError).status).toBe(400);
		expect((error as ApiError).message).toBe(
			"Pylon 400: The request's filter is invalid",
		);
		expect(JSON.stringify((error as ApiError).body)).not.toContain(
			'jane@acme.com',
		);
	});

	it('retries a 429 after Retry-After, then succeeds', async () => {
		respond([
			[
				429,
				{
					errors: ['rate limited'],
					code: 'rate_limited',
					request_id: 'req_14',
				},
				{
					'retry-after': '1',
					'x-rate-limit-limit': '120',
					'x-rate-limit-remaining': '0',
				},
			],
			[200, { data: { id: 'org_1', name: 'Northwind' }, request_id: 'req_15' }],
		]);
		const me = await createPylonOperation('me.get')(context(US_TOKEN), {});
		expect(sent).toHaveLength(2);
		expect(me.data?.name).toBe('Northwind');
	}, 10_000);
});

describe('Pylon risk levels', () => {
	const meta = pylon().endpointMeta as Record<
		string,
		{ riskLevel: string; irreversible?: boolean; description: string }
	>;

	it('needs approval for what reaches customers, access and data that cannot come back', () => {
		for (const id of [
			'issues.reply',
			'issues.create',
			'issues.createNote',
			'messages.update',
			'contacts.sendPortalInvitation',
			'users.invite',
			'users.update',
			'articles.create',
			'knowledgeBaseThemes.publish',
			'featureRequests.setPortalVisibility',
			// The same customer portal switch on create and update (X45/X46).
			'tasks.create',
			'tasks.update',
			'projects.create',
			'projects.update',
			'attachments.create',
			// Public or AI-readable knowledge (X50), replaced link lists (rule 15), AI jobs (X24).
			'collections.create',
			'collections.update',
			'trainingData.create',
			'accounts.update',
			'customFields.create',
			'customFields.update',
			'featureRequests.create',
		]) {
			expect([id, meta[id]?.riskLevel]).toEqual([id, 'destructive']);
		}
		for (const id of [
			'issues.merge',
			'issues.markSpam',
			'messages.redact',
			'issues.delete',
		]) {
			expect([id, meta[id]?.irreversible]).toEqual([id, true]);
		}
		expect(meta['messages.removeReaction']?.irreversible).toBeFalsy();
	});

	it('reads searches and lists, and writes drafts without sending', () => {
		for (const id of [
			'issues.search',
			'contacts.search',
			'issues.list',
			'me.get',
		]) {
			expect([id, meta[id]?.riskLevel]).toEqual([id, 'read']);
		}
		// Macro visibility (org, team or user) only sets which teammates see the macro.
		for (const id of [
			'broadcasts.createDraft',
			'issues.saveDraftReply',
			'tags.create',
			'macros.create',
			'accounts.updateMany',
		]) {
			expect([id, meta[id]?.riskLevel]).toEqual([id, 'write']);
		}
		expect(meta['issues.reply']?.description).toContain(
			'30 requests per minute',
		);
	});

	it('refuses a filter tree deeper than five levels before parsing it, and sends five', async () => {
		respond([[200, { data: [ISSUE], request_id: 'req_20' }]]);
		const leaf = { field: 'state', operator: 'equals', value: 'new' };
		// `unknown` because the tree is built level by level.
		const wrap = (inner: unknown, levels: number): unknown =>
			levels === 0
				? inner
				: wrap({ operator: 'not', subfilters: [inner] }, levels - 1);
		await createPylonOperation('issues.search')(context(US_TOKEN), {
			filter: wrap(leaf, 4),
		} as never);
		expect(sent).toHaveLength(1);
		for (const filter of [
			wrap(leaf, 5),
			// related_object.filter counts as a level too.
			{ related_object: { relationship: 'account', filter: wrap(leaf, 4) } },
		]) {
			await expect(
				createPylonOperation('issues.search')(context(US_TOKEN), {
					filter,
				} as never),
			).rejects.toThrow('a filter tree can be at most 5 levels deep');
		}
		expect(sent).toHaveLength(1);
	});

	it('refuses an issue list window over 365 days, and sends exactly 365 with an offset', async () => {
		respond([[200, { data: [ISSUE], request_id: 'req_21' }]]);
		await expect(
			createPylonOperation('issues.list')(context(US_TOKEN), {
				start_time: '2025-01-01T00:00:00Z',
				end_time: '2026-01-02T00:00:00Z',
			}),
		).rejects.toThrow('the window can be at most 365 days');
		expect(sent).toHaveLength(0);
		await createPylonOperation('issues.list')(context(US_TOKEN), {
			start_time: '2025-01-01T00:00:00+01:00',
			end_time: '2026-01-01T00:00:00+01:00',
		});
		expect(sent[0]?.url).toContain(
			'start_time=2025-01-01T00%3A00%3A00%2B01%3A00',
		);
	});

	it('refuses training metadata that does not match the files, and a batch over 100 MB', async () => {
		respond([[200, { data: { id: 'td_1' }, request_id: 'req_22' }]]);
		const file = {
			base64: 'RXhwb3J0IHRvIENTViBpcyBsaW1pdGVkIHRvIDUwLDAwMCByb3dzLg==',
			filename: 'export-limits.txt',
			contentType: 'text/plain',
		};
		await expect(
			createPylonOperation('trainingData.uploadFiles')(context(US_TOKEN), {
				files: [file, file],
				external_ids: ['export-limits'],
				training_data_name: 'Export limits',
			} as never),
		).rejects.toThrow('external_ids: give one entry per file (2)');
		await expect(
			createPylonOperation('trainingData.uploadFiles')(context(US_TOKEN), {
				files: Array.from({ length: 11 }, () => file),
				training_data_name: 'Export limits',
			} as never),
		).rejects.toThrow(/Invalid input/);
		// Three 40 MiB files: each is under the 50 MiB file limit, together over 100 MB.
		const big = new Blob([new Uint8Array(40 * 1024 * 1024)], {
			type: 'text/plain',
		});
		await expect(
			createPylonOperation('trainingData.uploadFiles')(context(US_TOKEN), {
				files: [big, big, big],
				training_data_name: 'Export limits',
			} as never),
		).rejects.toThrow('larger than the 100 MB total for one upload');
		expect(sent).toHaveLength(0);
	});

	it('drops the text, and the signed link in it, of an error without a code', async () => {
		respond([
			[
				404,
				{
					errors: [
						'attachment https://assets.usepylon.com/att_9/export.csv?signature=5f1c9e2a&expires=1765000000 has expired',
					],
					request_id: 'req_23',
				},
			],
		]);
		const error = await createPylonOperation('issues.get')(context(US_TOKEN), {
			id: ISSUE_ID,
		}).catch((caught: unknown) => caught);
		expect((error as ApiError).message).toBe('Pylon 404: Not Found');
		expect((error as ApiError).body).toEqual({
			errors: ['Not Found'],
			request_id: 'req_23',
		});
	});

	it('keeps the 422 status when a validation entry names its location with an object', async () => {
		respond([
			[
				422,
				{
					detail: [
						{ loc: ['body', { index: 0 }, 'title'], msg: 'field required' },
					],
					request_id: 'req_24',
				},
			],
		]);
		const error = await createPylonOperation('issues.get')(context(US_TOKEN), {
			id: ISSUE_ID,
		}).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(422);
		expect((error as ApiError).message).toBe('Pylon 422: Unprocessable Entity');
	});

	it('scrubs map keys at any depth, and needs an output schema on every JSON route', () => {
		// `unknown` because the metadata is built level by level.
		let metadata: Record<string, unknown> = { 'Northwind Traders': 'renewal' };
		for (let level = 0; level < 15; level++)
			metadata = { [`level${level}`]: metadata };
		expect(customerMapKeys(undefined, metadata)).toContain('Northwind Traders');
		const operation = pylonManifest.operations.find(
			(entry) => entry.response === 'json',
		);
		const { output: _output, ...withoutOutput } = operation ?? {};
		expect(
			PylonManifestSchema.safeParse({
				...pylonManifest,
				operations: [withoutOutput],
			}).success,
		).toBe(false);
	});
});
