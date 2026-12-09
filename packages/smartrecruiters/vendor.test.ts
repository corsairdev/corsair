// Literal requests and responses from SmartRecruiters' developer docs
// (developers.smartrecruiters.com): the Pagination guide's ListUsers call, the
// OAuth 2.0 Client Credentials guide's token exchange, the Jobs API PATCH
// example, the Link header of the Messages and Approvals APIs, the error format
// (`{ errors: [{ code, message }] }`) and the Rate Limiting guide.
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import {
	SMARTRECRUITERS_DEFAULT_TIMEOUT_MS,
	SMARTRECRUITERS_MAX_RETRIES,
} from './client';
import { createSmartRecruitersOperation } from './endpoints';
import type { SmartRecruitersContext } from './index';
import { SMARTRECRUITERS_TOKEN_URL, smartrecruiters } from './index';

const KEY = 'sr-test-key-5c19e7';
const BASE = 'https://api.smartrecruiters.com';

type Sent = { url: string; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

function context(key = KEY): SmartRecruitersContext {
	return {
		key,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as SmartRecruitersContext;
}

function respond(
	...replies: Array<[number, unknown, Record<string, string>?]>
) {
	let call = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const request = input instanceof Request ? input : undefined;
		sent.push({
			url: String(request?.url ?? input),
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

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof smartrecruiters>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

const stored = (values: Record<string, string | null>) => ({
	get_api_key: async () => values.api_key ?? null,
	get_client_id: async () => values.client_id ?? null,
	get_client_secret: async () => values.client_secret ?? null,
	get_webhook_signature: async () => values.webhook_signature ?? null,
});

// The OAuth 2.0 Client Credentials guide's example credential and response.
const DOCS_CLIENT_ID = '82e4424135fe01c169165228a84e7c5c';
const DOCS_CLIENT_SECRET = '9165228a82e44244e7c5c8135fe01c16';
const DOCS_TOKEN = {
	access_token: 'DCRD10-e7c5c8139165228a82e442445fe01c16',
	token_type: 'bearer',
	expires_in: 1799,
};

beforeEach(() => {
	sent = [];
});
afterEach(() => {
	jest.useRealTimers();
	jest.restoreAllMocks();
});

describe('SmartRecruiters API, literal docs examples', () => {
	it('lists users with limit=5 and the API key in X-SmartToken (Pagination guide)', async () => {
		respond([
			200,
			{
				limit: 5,
				nextPageId: '5fc4c5aa357d700efe2215ab',
				content: [
					{
						id: '60f818625414a64b384c8705',
						firstName: 'Gabriel',
						lastName: 'Lira',
						email: 'g.lira+internalmobility@smartrecruiters.com',
						active: true,
						systemRole: { id: 'ADMINISTRATOR' },
						updatedOn: '2021-07-22T09:31:59.134Z',
						language: { code: 'en' },
						ssoLoginMode: 'PASSWORD',
					},
				],
			},
		]);
		const page = await createSmartRecruitersOperation('users.list')(context(), {
			limit: 5,
		});
		expect(sent).toHaveLength(1);
		expect(sent[0]?.method).toBe('GET');
		expect(sent[0]?.url).toBe(`${BASE}/user-api/v201804/users?limit=5`);
		expect(sent[0]?.headers.get('x-smarttoken')).toBe(KEY);
		expect(sent[0]?.headers.get('authorization')).toBeNull();
		expect(page).toMatchObject({
			nextPageId: '5fc4c5aa357d700efe2215ab',
			content: [{ firstName: 'Gabriel', systemRole: { id: 'ADMINISTRATOR' } }],
		});
	});

	it('sends the Jobs API JSON Patch example as application/json-patch+json', async () => {
		respond([
			200,
			{ id: '3c6f9a2b-8d1e-4f7a-b5c4-2e9d8a7b6c5f', title: 'Backend Engineer' },
		]);
		const operations = [
			{
				op: 'add' as const,
				path: '/properties/-',
				value: {
					id: '5ec29396d4a5de40e44b1f5a',
					value: { label: 'Some text' },
				},
			},
		];
		await createSmartRecruitersOperation('jobs.update')(context(), {
			jobId: '3c6f9a2b-8d1e-4f7a-b5c4-2e9d8a7b6c5f',
			operations,
		});
		expect(sent[0]?.method).toBe('PATCH');
		expect(sent[0]?.url).toBe(
			`${BASE}/jobs/3c6f9a2b-8d1e-4f7a-b5c4-2e9d8a7b6c5f`,
		);
		expect(sent[0]?.headers.get('content-type')).toContain(
			'application/json-patch+json',
		);
		expect(JSON.parse(String(sent[0]?.body))).toEqual(operations);
	});

	it('needs a path in every JSON Patch operation, and sends a remove with one', async () => {
		respond([200, { id: '3c6f9a2b-8d1e-4f7a-b5c4-2e9d8a7b6c5f' }]);
		await expect(
			createSmartRecruitersOperation('jobs.update')(context(), {
				jobId: '3c6f9a2b-8d1e-4f7a-b5c4-2e9d8a7b6c5f',
				operations: [{ op: 'remove' }],
			} as never),
		).rejects.toThrow('Invalid input for smartrecruiters jobs.update');
		expect(sent).toHaveLength(0);
		await createSmartRecruitersOperation('jobs.update')(context(), {
			jobId: '3c6f9a2b-8d1e-4f7a-b5c4-2e9d8a7b6c5f',
			operations: [
				{ op: 'replace', path: '/title', value: 'Staff Backend Engineer' },
				{ op: 'remove', path: '/properties/0' },
			],
		});
		expect(JSON.parse(String(sent[0]?.body))).toEqual([
			{ op: 'replace', path: '/title', value: 'Staff Backend Engineer' },
			{ op: 'remove', path: '/properties/0' },
		]);
	});

	it('reads the next page id from the Link header and sends it back as pageId', async () => {
		respond(
			[
				200,
				[{ id: 'm1', content: 'Great call with the candidate.' }],
				{
					link: `<${BASE}/messages?candidateId=cid&pageId=c2a7f1&limit=1>; rel="next"`,
				},
			],
			[200, [{ id: 'm2', content: 'Offer sent.' }]],
		);
		const list = createSmartRecruitersOperation('messages.list');
		const first = await list(context(), { candidateId: 'cid', limit: 1 });
		expect(first).toEqual({
			messages: [{ id: 'm1', content: 'Great call with the candidate.' }],
			nextCursor: 'c2a7f1',
		});
		const last = await list(context(), {
			candidateId: 'cid',
			limit: 1,
			pageId: 'c2a7f1',
		});
		expect(sent[0]?.url).toBe(`${BASE}/messages?candidateId=cid&limit=1`);
		expect(sent[1]?.url).toBe(
			`${BASE}/messages?candidateId=cid&pageId=c2a7f1&limit=1`,
		);
		expect(last).toEqual({
			messages: [{ id: 'm2', content: 'Offer sent.' }],
			nextCursor: null,
		});
	});

	it('keeps unknown fields of an approvals page and reads page_id links for the callbacks log', async () => {
		respond(
			[
				200,
				{ content: [{ id: 'a1', status: 'PENDING', addedLater: true }] },
				{
					link: `<${BASE}/approvals-api/v201910/approvals?pageId=p2>; rel="next", <${BASE}/approvals-api/v201910/approvals>; rel="first"`,
				},
			],
			[
				200,
				[{ id: 'cb1', status: 'successful' }],
				{
					link: `<${BASE}/webhooks-api/v201907/subscriptions/s1/callbacks-log?page_id=q9>; rel="next"`,
				},
			],
		);
		await expect(
			createSmartRecruitersOperation('approvals.list')(context(), {}),
		).resolves.toEqual({
			page: { content: [{ id: 'a1', status: 'PENDING', addedLater: true }] },
			nextCursor: 'p2',
		});
		await expect(
			createSmartRecruitersOperation('subscriptions.listCallbackLog')(
				context(),
				{
					id: 's1',
				},
			),
		).resolves.toMatchObject({ nextCursor: 'q9' });
	});

	it('refuses a next link without a page id rather than reading it as the last page', async () => {
		respond([200, [], { link: `<${BASE}/messages?limit=1>; rel="next"` }]);
		await expect(
			createSmartRecruitersOperation('messages.list')(context(), {
				candidateId: 'cid',
			}),
		).rejects.toThrow('next link has no pageId');
	});

	it('sends Accept-Language for translated posting texts (Posting API)', async () => {
		respond([200, { offset: 0, limit: 10, totalFound: 0, content: [] }]);
		await createSmartRecruitersOperation('postings.list')(context(), {
			companyIdentifier: 'smartrecruiters',
			acceptLanguage: 'de',
			limit: 10,
		});
		expect(sent[0]?.url).toBe(
			`${BASE}/v1/companies/smartrecruiters/postings?limit=10`,
		);
		expect(sent[0]?.headers.get('accept-language')).toBe('de');
	});

	it('reads the public postings page as JSON, though it is served as application/json; charset=utf-8 (seen live, 2026-12-08)', async () => {
		const page = {
			offset: 0,
			limit: 1,
			totalFound: 2,
			content: [
				{
					id: '744000164793960',
					name: 'Senior Engineering Operations Specialist (Delivery Coaching)',
					uuid: '7a42fb29-3647-4348-9d66-4cfdea7a7f0e',
					refNumber: 'REF2042H',
					company: {
						identifier: 'smartrecruiters',
						name: 'SmartRecruiters Inc',
					},
					releasedDate: '2026-12-02T13:23:09.172Z',
					location: {
						city: 'Poland',
						region: 'Remote',
						country: 'pl',
						remote: true,
					},
					department: { id: '5408693', label: 'Engineering' },
				},
			],
		};
		respond([200, page, { 'content-type': 'application/json; charset=utf-8' }]);
		await expect(
			createSmartRecruitersOperation('postings.list')(context(), {
				companyIdentifier: 'smartrecruiters',
				limit: 1,
			}),
		).resolves.toEqual(page);
		expect(sent[0]?.url).toBe(
			`${BASE}/v1/companies/smartrecruiters/postings?limit=1`,
		);
	});

	it('accepts the numeric department ids the Posting API sends outside lists (seen live, 2026-12-08)', async () => {
		const departments = {
			totalFound: 34,
			content: [
				{ id: 5408591, label: 'Account Management', archived: false },
				{ id: 5408608, label: 'Attrax', archived: true },
			],
		};
		respond([
			200,
			departments,
			{ 'content-type': 'application/json; charset=utf-8' },
		]);
		await expect(
			createSmartRecruitersOperation('postings.listDepartments')(context(), {
				companyIdentifier: 'smartrecruiters',
			}),
		).resolves.toEqual(departments);
		const posting = {
			id: '744000164793960',
			name: 'Senior Engineering Operations Specialist (Delivery Coaching)',
			department: { id: 5408693, label: 'Engineering' },
		};
		respond([
			200,
			posting,
			{ 'content-type': 'application/json; charset=utf-8' },
		]);
		await expect(
			createSmartRecruitersOperation('postings.get')(context(), {
				companyIdentifier: 'smartrecruiters',
				postingId: '744000164793960',
			}),
		).resolves.toMatchObject({ department: { id: 5408693 } });
	});

	it("keeps SmartRecruiters' error message and code from { errors: [...] }", async () => {
		respond([
			404,
			{ errors: [{ code: 'NOT_FOUND', message: 'Candidate not found' }] },
		]);
		const error = await createSmartRecruitersOperation('candidates.get')(
			context(),
			{
				id: 'b4e8c2d1-6f3a-4a9e-8c7b-1e2d3f4a5b6c',
			},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(404);
		expect((error as ApiError).message).toContain('Candidate not found');
		expect(JSON.stringify((error as ApiError).request)).not.toContain(KEY);
	});

	it('replaces an email address in the error reason, even one the call never sent', async () => {
		respond([
			404,
			{
				errors: [
					{
						code: 'NOT_FOUND',
						message: 'No user with email jane.doe@northwindlabs.co',
					},
				],
			},
		]);
		const error = await createSmartRecruitersOperation('users.getMe')(
			context(),
			{},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).message).toContain('No user with email [email]');
		expect((error as ApiError).message).not.toContain('jane.doe');
		expect(JSON.stringify((error as ApiError).body)).not.toContain('jane.doe');
	});

	it('drops a number of five digits or more the call sent when an error echoes it, whatever its field name', async () => {
		respond([
			400,
			{
				errors: [
					{ code: 'INVALID', message: 'Compensation min 85000 is above max' },
				],
			},
		]);
		const error = await createSmartRecruitersOperation('jobs.create')(
			context(),
			{
				title: 'Senior Backend Engineer',
				function: { id: '3c6f9a2b-8d1e-4f7a-b5c4-2e9d8a7b6c5f' },
				industry: { id: '3c6f9a2b-8d1e-4f7a-b5c4-2e9d8a7b6c5f' },
				experienceLevel: { id: '3c6f9a2b-8d1e-4f7a-b5c4-2e9d8a7b6c5f' },
				location: { city: 'New York', countryCode: 'us' },
				compensation: { min: 85000, max: 80000, currency: 'USD' },
			},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).message).toContain(
			'Compensation min [REDACTED] is above max',
		);
		expect((error as ApiError).message).not.toContain('85000');
	});

	it('drops a small number from the body when an error echoes it', async () => {
		// Any number in the body is customer data (a salary of 7500), whatever its size.
		respond([
			400,
			{
				errors: [
					{ code: 'INVALID', message: 'Compensation min 7500 is above max' },
				],
			},
		]);
		const error = await createSmartRecruitersOperation('jobs.create')(
			context(),
			{
				title: 'Senior Backend Engineer',
				function: { id: '3c6f9a2b-8d1e-4f7a-b5c4-2e9d8a7b6c5f' },
				industry: { id: '3c6f9a2b-8d1e-4f7a-b5c4-2e9d8a7b6c5f' },
				experienceLevel: { id: '3c6f9a2b-8d1e-4f7a-b5c4-2e9d8a7b6c5f' },
				location: { city: 'New York', countryCode: 'us' },
				compensation: { min: 7500, max: 7000, currency: 'USD' },
			},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).message).toContain(
			'Compensation min [REDACTED] is above max',
		);
		expect((error as ApiError).message).not.toContain('7500');
	});

	it('answers { success: true } only for a body-less 204; a body comes back as sent', async () => {
		const template = {
			id: 'f2b7c1d4-3e5a-4b6c-9d8e-7f6a5b4c3d2e',
			name: 'Default interview plan',
		};
		respond([200, template]);
		await expect(
			createSmartRecruitersOperation('jobInterviewTemplates.getForApplication')(
				context(),
				{
					applicationId: '7c1f2a4e-9b3d-4e61-a8f0-2d5b6c7e8f90',
				},
			),
		).resolves.toEqual(template);
		respond([204, undefined]);
		await expect(
			createSmartRecruitersOperation('jobInterviewTemplates.getForApplication')(
				context(),
				{
					applicationId: '7c1f2a4e-9b3d-4e61-a8f0-2d5b6c7e8f90',
				},
			),
		).resolves.toEqual({ success: true });
	});

	it('returns a candidate\'s attachment as a file (Get a candidate\'s attachment: "Attachment content")', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(new TextEncoder().encode('%PDF-1.7 resume'), {
				status: 200,
				headers: { 'content-type': 'application/pdf' },
			}),
		);
		const file = await createSmartRecruitersOperation(
			'candidateAttachments.get',
		)(context(), {
			attachmentId: 'a1b2c3',
		});
		expect(file).toMatchObject({
			contentType: 'application/pdf',
			byteLength: 15,
		});
	});

	it('refuses a body on a route documented without one', async () => {
		respond([200, { status: 'failed' }]);
		await expect(
			createSmartRecruitersOperation('candidateAttachments.delete')(context(), {
				attachmentId: 'a1b2c3',
			}),
		).rejects.toThrow(
			'answered with a body; the route is documented without one',
		);
		respond([204, undefined]);
		await expect(
			createSmartRecruitersOperation('candidateAttachments.delete')(context(), {
				attachmentId: 'a1b2c3',
			}),
		).resolves.toEqual({ success: true });
	});

	it("names the status itself, never the provider's status line", async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(null, {
				status: 404,
				statusText: 'No candidate jane.doe@acme.co',
			}),
		);
		const error = await createSmartRecruitersOperation('users.getMe')(
			context(),
			{},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).statusText).toBe('Not Found');
		expect((error as ApiError).message).not.toContain('jane.doe');
		expect(JSON.stringify(error)).not.toContain('jane.doe@acme.co');
	});

	it('keeps the 401 message SmartRecruiters sends for a bad key (seen live, 2026-12-08)', async () => {
		respond([401, { message: 'Invalid or expired token' }]);
		await expect(
			createSmartRecruitersOperation('jobs.list')(
				context('not-a-real-key'),
				{},
			),
		).rejects.toThrow('SmartRecruiters 401: Invalid or expired token');
	});

	it("sends a new value's id in the body, apart from the property id in the path", async () => {
		// The route documents a body-less 204.
		respond([204, undefined]);
		await createSmartRecruitersOperation('jobProperties.addDependentValues')(
			context(),
			{
				id: 'seniority',
				valueId: 'senior',
				dependentId: 'department',
				dependentValueId: 'engineering',
			},
		);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(
			`${BASE}/configuration/job-properties/seniority/values/senior/dependents/department/values`,
		);
		expect(JSON.parse(String(sent[0]?.body))).toEqual({ id: 'engineering' });
	});
});

describe('SmartRecruiters OAuth client credential', () => {
	it('exchanges the client ID and secret (client_secret_post) and sends the token as Bearer', async () => {
		respond([200, DOCS_TOKEN], [200, { content: [] }]);
		const plugin = smartrecruiters({
			clientId: DOCS_CLIENT_ID,
			clientSecret: DOCS_CLIENT_SECRET,
		});
		const key = await keyBuilderOf(plugin)({ keys: stored({}) }, 'endpoint');
		expect(key).toBe(`Bearer ${DOCS_TOKEN.access_token}`);
		expect(sent[0]?.url).toBe(SMARTRECRUITERS_TOKEN_URL);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.headers.get('content-type')).toBe(
			'application/x-www-form-urlencoded',
		);
		expect(
			Object.fromEntries(new URLSearchParams(String(sent[0]?.body))),
		).toEqual({
			grant_type: 'client_credentials',
			client_id: DOCS_CLIENT_ID,
			client_secret: DOCS_CLIENT_SECRET,
		});
		await createSmartRecruitersOperation('users.list')(context(key), {});
		expect(sent[1]?.headers.get('authorization')).toBe(
			`Bearer ${DOCS_TOKEN.access_token}`,
		);
		expect(sent[1]?.headers.get('x-smarttoken')).toBeNull();
	});

	it('reuses the token until 30 seconds before expires_in, then mints a new one', async () => {
		let now = Date.parse('2026-04-09T10:00:00Z');
		jest.spyOn(Date, 'now').mockImplementation(() => now);
		respond(
			[200, DOCS_TOKEN],
			[200, { ...DOCS_TOKEN, access_token: 'DCRD10-second' }],
		);
		const build = keyBuilderOf(
			smartrecruiters({
				clientId: DOCS_CLIENT_ID,
				clientSecret: DOCS_CLIENT_SECRET,
			}),
		);
		await build({ keys: stored({}) }, 'endpoint');
		now += (1799 - 31) * 1000;
		await expect(build({ keys: stored({}) }, 'endpoint')).resolves.toBe(
			`Bearer ${DOCS_TOKEN.access_token}`,
		);
		expect(sent).toHaveLength(1);
		now += 2000;
		await expect(build({ keys: stored({}) }, 'endpoint')).resolves.toBe(
			'Bearer DCRD10-second',
		);
		expect(sent).toHaveLength(2);
	});

	it('mints a new token when core asks after a 401, and keeps it for the next call', async () => {
		respond(
			[200, DOCS_TOKEN],
			[200, { ...DOCS_TOKEN, access_token: 'DCRD10-after-401' }],
		);
		const build = keyBuilderOf(
			smartrecruiters({
				clientId: DOCS_CLIENT_ID,
				clientSecret: DOCS_CLIENT_SECRET,
			}),
		);
		// `unknown` because core adds `_refreshAuth` to the context it passes in.
		const ctx: Record<string, unknown> = { keys: stored({}) };
		await expect(build(ctx, 'endpoint')).resolves.toBe(
			`Bearer ${DOCS_TOKEN.access_token}`,
		);
		const refresh = ctx._refreshAuth as () => Promise<string>;
		await expect(refresh()).resolves.toBe('Bearer DCRD10-after-401');
		expect(sent).toHaveLength(2);
		await expect(build({ keys: stored({}) }, 'endpoint')).resolves.toBe(
			'Bearer DCRD10-after-401',
		);
		expect(sent).toHaveLength(2);
	});

	it('shares one new token between concurrent and late 401s for the same token', async () => {
		respond(
			[200, DOCS_TOKEN],
			[200, { ...DOCS_TOKEN, access_token: 'DCRD10-shared-after-401' }],
		);
		const build = keyBuilderOf(
			smartrecruiters({
				clientId: DOCS_CLIENT_ID,
				clientSecret: DOCS_CLIENT_SECRET,
			}),
		);
		// `unknown` because core adds `_refreshAuth` to the context it passes in.
		const contexts: Array<Record<string, unknown>> = [1, 2, 3].map(() => ({
			keys: stored({}),
		}));
		for (const ctx of contexts) {
			await expect(build(ctx, 'endpoint')).resolves.toBe(
				`Bearer ${DOCS_TOKEN.access_token}`,
			);
		}
		const refreshOf = (ctx: Record<string, unknown>) =>
			(ctx._refreshAuth as () => Promise<string>)();
		// Two reads rejected at once: one exchange.
		await expect(
			Promise.all([refreshOf(contexts[0] ?? {}), refreshOf(contexts[1] ?? {})]),
		).resolves.toEqual([
			'Bearer DCRD10-shared-after-401',
			'Bearer DCRD10-shared-after-401',
		]);
		// A late 401 for the same old token reuses the replacement.
		await expect(refreshOf(contexts[2] ?? {})).resolves.toBe(
			'Bearer DCRD10-shared-after-401',
		);
		expect(sent).toHaveLength(2);
	});

	it('asks for a new connection when the token endpoint refuses the credential', async () => {
		respond([401, { error: 'invalid_client' }]);
		await expect(
			keyBuilderOf(smartrecruiters())(
				{
					tenantId: 'acme',
					keys: stored({ client_id: 'id', client_secret: 'wrong' }),
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});
});

describe('SmartRecruiters tenants', () => {
	it("uses each tenant's stored credential, not the default tenant's options (X19)", async () => {
		respond([200, DOCS_TOKEN]);
		const build = keyBuilderOf(
			smartrecruiters({
				key: 'default-options-key',
				webhookSecret: 'default-secret',
			}),
		);
		await expect(
			build(
				{ tenantId: 'default', keys: stored({ api_key: 'default-stored' }) },
				'endpoint',
			),
		).resolves.toBe('default-options-key');
		await expect(
			build(
				{ tenantId: 'acme', keys: stored({ api_key: 'acme-stored-key' }) },
				'endpoint',
			),
		).resolves.toBe('acme-stored-key');
		await expect(
			build(
				{
					tenantId: 'globex',
					keys: stored({
						client_id: DOCS_CLIENT_ID,
						client_secret: DOCS_CLIENT_SECRET,
					}),
				},
				'endpoint',
			),
		).resolves.toBe(`Bearer ${DOCS_TOKEN.access_token}`);
		await expect(
			build({ tenantId: 'default', keys: stored({}) }, 'webhook'),
		).resolves.toBe('default-secret');
		await expect(
			build(
				{
					tenantId: 'acme',
					keys: stored({ webhook_signature: 'acme-secret' }),
				},
				'webhook',
			),
		).resolves.toBe('acme-secret');
	});

	it('mints one token per tenant from its own client credential', async () => {
		respond(
			[200, { ...DOCS_TOKEN, access_token: 'token-acme' }],
			[200, { ...DOCS_TOKEN, access_token: 'token-globex' }],
		);
		const build = keyBuilderOf(smartrecruiters());
		const acme = {
			tenantId: 'acme',
			keys: stored({ client_id: 'acme-id', client_secret: 'acme-secret' }),
		};
		const globex = {
			tenantId: 'globex',
			keys: stored({ client_id: 'globex-id', client_secret: 'globex-secret' }),
		};
		await expect(build(acme, 'endpoint')).resolves.toBe('Bearer token-acme');
		await expect(build(globex, 'endpoint')).resolves.toBe(
			'Bearer token-globex',
		);
		await expect(build(acme, 'endpoint')).resolves.toBe('Bearer token-acme');
		expect(sent).toHaveLength(2);
		expect(new URLSearchParams(String(sent[1]?.body)).get('client_id')).toBe(
			'globex-id',
		);
	});
});

describe('SmartRecruiters limits (Rate Limiting guide)', () => {
	it('waits at least 128 seconds for an answer', () => {
		expect(SMARTRECRUITERS_DEFAULT_TIMEOUT_MS).toBe(128_000);
	});

	it('retries a header-paged 429 after a short Retry-After, never after an hour', async () => {
		jest.useFakeTimers({
			doNotFake: ['nextTick', 'setImmediate', 'queueMicrotask'],
		});
		respond(
			[
				429,
				{ errors: [{ code: 'TOO_MANY_REQUESTS' }] },
				{ 'retry-after': '2' },
			],
			[200, [{ id: 'm1', content: 'Great call with the candidate.' }]],
		);
		const list = createSmartRecruitersOperation('messages.list');
		const first = list(context(), { candidateId: 'cid', limit: 1 });
		await jest.advanceTimersByTimeAsync(2_000);
		expect(await first).toEqual({
			messages: [{ id: 'm1', content: 'Great call with the candidate.' }],
			nextCursor: null,
		});
		expect(sent).toHaveLength(2);

		sent.length = 0;
		respond([
			429,
			{ errors: [{ code: 'TOO_MANY_REQUESTS', message: 'Too many requests' }] },
			{ 'retry-after': '3600' },
		]);
		const error = await list(context(), { candidateId: 'cid', limit: 1 }).catch(
			(e: unknown) => e,
		);
		expect(sent).toHaveLength(1);
		expect((error as ApiError).status).toBe(429);
		expect((error as ApiError).retryAfter).toBe(3_600_000);
	});

	it('reads Retry-After on an ordinary request: a short one is waited, an hour fails at once', async () => {
		jest.useFakeTimers({
			doNotFake: ['nextTick', 'setImmediate', 'queueMicrotask'],
		});
		respond(
			[
				429,
				{ errors: [{ code: 'TOO_MANY_REQUESTS' }] },
				{ 'retry-after': '2' },
			],
			[200, { totalFound: 0, content: [] }],
		);
		const list = createSmartRecruitersOperation('users.list');
		const first = list(context(), {});
		await jest.advanceTimersByTimeAsync(2_000);
		await first;
		expect(sent).toHaveLength(2);

		sent.length = 0;
		respond([
			429,
			{ errors: [{ code: 'TOO_MANY_REQUESTS', message: 'Too many requests' }] },
			{ 'retry-after': '3600' },
		]);
		const error = await list(context(), {}).catch((e: unknown) => e);
		expect(sent).toHaveLength(1);
		expect((error as ApiError).status).toBe(429);
		expect((error as ApiError).retryAfter).toBe(3_600_000);
	});

	it('retries a 429 with backoff and keeps X-RateLimit-Remaining on the final error', async () => {
		jest.useFakeTimers({
			doNotFake: ['nextTick', 'setImmediate', 'queueMicrotask'],
		});
		respond([
			429,
			{ errors: [{ code: 'TOO_MANY_REQUESTS', message: 'Too many requests' }] },
			{ 'x-ratelimit-limit': '10', 'x-ratelimit-remaining': '0' },
		]);
		const call = createSmartRecruitersOperation('users.list')(
			context(),
			{},
		).catch((e: unknown) => e);
		await jest.advanceTimersByTimeAsync(10_000);
		const error = await call;
		expect(sent).toHaveLength(SMARTRECRUITERS_MAX_RETRIES + 1);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(429);
		expect((error as ApiError).rateLimitRemaining).toBe(0);
		expect((error as ApiError).rateLimitLimit).toBe(10);
		expect((error as ApiError).message).toContain('Too many requests');
	});
});
