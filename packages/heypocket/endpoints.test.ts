import { ApiError } from 'corsair/http';
import type { HeyPocketOperationId } from './endpoints';
import { heyPocketEndpointMeta, POCKET_ROUTES } from './endpoints';
import type { HeyPocketContext } from './index';
import { heyPocketEndpointsNested, heypocket } from './index';

// Every operation against a mocked fetch: the method, host, path, query, body
// and auth header it sends (from the Pocket API reference), and that the
// documented reply parses.

const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

type Captured = {
	url: string;
	method: string;
	headers: Headers;
	body: unknown;
};
let calls: Captured[] = [];

function reply(status: number, body: unknown) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		calls.push({
			url: String(input),
			method: init?.method ?? 'GET',
			headers: new Headers(init?.headers),
			body: typeof init?.body === 'string' ? JSON.parse(init.body) : init?.body,
		});
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json' },
		});
	});
}

const KEY = 'pk_live_like_test_key_0123456789';
const ORG = 'd8a4dd6f-6457-41a9-9c12-cfe27f35b8e6';
const PUB = 'https://public.heypocketai.com/api/v1';
const PROD = `https://production.heypocketai.com/api/v1/organization/${ORG}`;

function ctx(): HeyPocketContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options: {},
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as HeyPocketContext;
}

beforeEach(() => {
	calls = [];
});
afterEach(() => {
	jest.restoreAllMocks();
});

const recording = {
	id: 'rec_1',
	title: 'Team standup',
	state: 'completed',
	duration: 900,
	tags: [],
};
const template = {
	id: 'tpl_abc123',
	name: 'Sales call debrief',
	sections: [{ title: 'Key takeaways', prompt: 'List the main outcomes' }],
};
const orgRecording = {
	id: 'rec_abc123',
	title: 'Team standup',
	duration: 1800,
};
const ok = { success: true };

/** [method, full URL, body or undefined, documented reply] per operation. */
const CASES: Record<HeyPocketOperationId, [string, string, unknown, unknown]> =
	{
		'recordings.list': [
			'GET',
			`${PUB}/public/recordings?start_date=2026-11-01&end_date=2026-11-30&limit=10`,
			undefined,
			{
				success: true,
				data: [recording],
				pagination: {
					page: 1,
					limit: 10,
					total: 1,
					total_pages: 1,
					has_more: false,
				},
			},
		],
		'recordings.get': [
			'GET',
			`${PUB}/public/recordings/31096f39-ab79-4ffa-b746-d96aaff39122?include_summarizations=false`,
			undefined,
			{
				success: true,
				data: {
					...recording,
					transcript: {
						segments: [
							{ start: 0, end: 1, speaker: 'SPEAKER_00', text: 'Hello' },
						],
					},
					summarizations: null,
				},
			},
		],
		'recordings.search': [
			'POST',
			`${PUB}/public/search`,
			{ query: 'launch date decisions', limit: 5 },
			{ success: true, data: { relevantMemories: [], total: 0, timing: 120 } },
		],
		'recordings.createUploadUrl': [
			'POST',
			`${PUB}/public/recordings/upload-url`,
			{
				file_name: 'standup.mp3',
				content_type: 'audio/mpeg',
				title: 'Team standup',
				duration: 900,
			},
			{
				success: true,
				data: {
					recording_id: 'rec_9',
					s3_key: 'u/rec_9.mp3',
					upload_url: 'https://s3.example.com/put',
					expires_in: 3600,
				},
			},
		],
		'recordings.getAudioUrl': [
			'GET',
			`${PUB}/public/recordings/31096f39-ab79-4ffa-b746-d96aaff39122/audio-url?expires_in=300`,
			undefined,
			{
				success: true,
				data: {
					signed_url: 'https://s3.example.com/get',
					expires_in: 300,
					expires_at: '2026-12-01T00:05:00Z',
				},
			},
		],
		'tags.list': [
			'GET',
			`${PUB}/public/tags`,
			undefined,
			{
				success: true,
				data: [{ id: 't1', name: '1:1s', color: '#33aaff', usage_count: 3 }],
			},
		],
		'folders.list': [
			'GET',
			`${PUB}/public/folders`,
			undefined,
			{
				success: true,
				data: [
					{
						id: 'f1',
						name: 'General',
						kind: 'folder',
						recording_count: 0,
						children: [{ id: 'f2', name: 'Calls', children: [] }],
					},
				],
			},
		],
		'users.list': [
			'GET',
			`${PUB}/public/users?q=ada&limit=25`,
			undefined,
			{
				success: true,
				data: [{ user_id: 'usr_001', email: 'ada@example.com', role: 'admin' }],
				pagination: {
					page: 1,
					limit: 25,
					total: 1,
					total_pages: 1,
					has_more: false,
				},
			},
		],
		'users.getSettings': [
			'GET',
			`${PUB}/public/users/usr_001/settings?include=profile%2Cpreferences`,
			undefined,
			{
				success: true,
				data: {
					user: { user_id: 'usr_001' },
					settings: { selected_model: 'gemini35Flash' },
					notifications: {},
					profile: { profile: '...', version: 7 },
				},
			},
		],
		'users.updateSettings': [
			'PATCH',
			`${PUB}/public/users/usr_001/settings`,
			{ settings: { conversation_language: 'English (US)' } },
			{ success: true, applied: { settings: true }, profile_version: 8 },
		],
		'organization.getAnalytics': [
			'GET',
			`${PROD}/analytics?start_date=2026-11-01&end_date=2026-11-30`,
			undefined,
			{
				period: { start_date: '2026-11-01', end_date: '2026-11-30' },
				totals: { recordings: 2 },
				members: [{ user_id: 'usr_001', recordings: 2 }],
			},
		],
		'organization.apiKeys.list': [
			'GET',
			`${PROD}/api-keys`,
			undefined,
			{ keys: [{ id: 'key_abc123', name: 'CI', scopes: ['recordings:read'] }] },
		],
		'organization.apiKeys.get': [
			'GET',
			`${PROD}/api-keys/key_abc123`,
			undefined,
			{ id: 'key_abc123', name: 'CI' },
		],
		'organization.apiKeys.create': [
			'POST',
			`${PROD}/api-keys`,
			{ name: 'CI pipeline', scopes: ['recordings:read', 'templates:read'] },
			{
				id: 'key_abc123',
				name: 'CI pipeline',
				key: 'pk_live_new',
				scopes: ['recordings:read'],
			},
		],
		'organization.apiKeys.delete': [
			'DELETE',
			`${PROD}/api-keys/key_abc123`,
			undefined,
			ok,
		],
		'organization.invites.send': [
			'POST',
			`${PROD}/invites`,
			{ email: 'ada@example.com', role: 'viewer' },
			{
				id: 'inv_abc123',
				email: 'ada@example.com',
				role: 'viewer',
				status: 'pending',
			},
		],
		'organization.invites.accept': [
			'POST',
			'https://production.heypocketai.com/api/v1/organization/invites/accept',
			{ token: 'inv_token_example' },
			{ org_id: 'org_abc', role: 'viewer', status: 'active' },
		],
		'organization.invites.revoke': [
			'DELETE',
			`${PROD}/invites/inv_abc123`,
			undefined,
			ok,
		],
		'organization.invites.resend': [
			'POST',
			`${PROD}/invites/inv_abc123/resend`,
			undefined,
			ok,
		],
		'organization.members.update': [
			'PATCH',
			`${PROD}/members/usr_002`,
			{ role: 'admin' },
			{ user_id: 'usr_002', role: 'admin', status: 'active' },
		],
		'organization.recordings.list': [
			'GET',
			`${PROD}/recordings?startDate=2026-11-01&endDate=2026-11-30&limit=20`,
			undefined,
			{
				recordings: [orgRecording],
				pagination: { page: 1, limit: 20, total: 1, next_cursor: 'eyJ' },
			},
		],
		'organization.recordings.get': [
			'GET',
			`${PROD}/recordings/rec_abc123?include=transcript%2Csummary`,
			undefined,
			{
				...orgRecording,
				transcript: [{ speaker: 'Alice', text: 'Hi', start: 0, end: 1 }],
				summary: { markdown: '## Notes' },
			},
		],
		'organization.recordings.update': [
			'PUT',
			`${PROD}/recordings/rec_abc123`,
			{ title: 'Team standup, week 48' },
			{ ...orgRecording, title: 'Team standup, week 48' },
		],
		'organization.recordings.delete': [
			'DELETE',
			`${PROD}/recordings/rec_abc123`,
			undefined,
			ok,
		],
		'organization.templates.list': [
			'GET',
			`${PROD}/templates`,
			undefined,
			{ templates: [template] },
		],
		'organization.templates.get': [
			'GET',
			`${PROD}/templates/tpl_abc123`,
			undefined,
			template,
		],
		'organization.templates.create': [
			'POST',
			`${PROD}/templates`,
			{
				name: 'Sales call debrief',
				sections: [
					{ title: 'Key takeaways', prompt: 'List the main outcomes' },
					{ title: 'Action items', prompt: 'Extract follow-up tasks' },
				],
			},
			template,
		],
		'organization.templates.update': [
			'PATCH',
			`${PROD}/templates/tpl_abc123`,
			{ name: 'Sales call debrief v2' },
			template,
		],
		'organization.templates.delete': [
			'DELETE',
			`${PROD}/templates/tpl_abc123`,
			undefined,
			ok,
		],
		'organization.webhooks.list': [
			'GET',
			`${PROD}/webhooks`,
			undefined,
			{ webhooks: [] },
		],
		'organization.webhooks.get': [
			'GET',
			`${PROD}/webhooks/wh_abc123`,
			undefined,
			{ id: 'wh_abc123' },
		],
		'organization.webhooks.create': [
			'POST',
			`${PROD}/webhooks`,
			{
				url: 'https://example.com/hooks/pocket',
				events: ['summary.completed'],
			},
			{ id: 'wh_abc123' },
		],
		'organization.webhooks.update': [
			'PUT',
			`${PROD}/webhooks/wh_abc123`,
			{ events: ['summary.completed', 'recording.created'] },
			{ id: 'wh_abc123' },
		],
		'organization.webhooks.delete': [
			'DELETE',
			`${PROD}/webhooks/wh_abc123`,
			undefined,
			ok,
		],
		'organization.webhooks.test': [
			'POST',
			`${PROD}/webhooks/wh_abc123/test`,
			undefined,
			ok,
		],
	};

// `unknown` because the walk goes through nested groups of endpoints.
function endpointFor(
	id: string,
): (c: HeyPocketContext, input: unknown) => Promise<unknown> {
	let node: unknown = heyPocketEndpointsNested;
	for (const part of id.split('.'))
		node = (node as Record<string, unknown>)[part];
	return node as (c: HeyPocketContext, input: unknown) => Promise<unknown>;
}

describe('every operation', () => {
	it('has a case, a route, meta and a docs example', () => {
		const ids = Object.keys(POCKET_ROUTES).sort();
		expect(ids).toHaveLength(35);
		expect(Object.keys(CASES).sort()).toEqual(ids);
		expect(Object.keys(heyPocketEndpointMeta).sort()).toEqual(ids);
		expect(Object.keys(docs.apiExamples).sort()).toEqual(ids);
		const plugin = heypocket();
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
	});

	for (const [id, [method, url, body, response]] of Object.entries(CASES)) {
		it(`${id} sends ${method} to its documented route`, async () => {
			reply(200, response);
			const out = await endpointFor(id)(ctx(), docs.apiExamples[id]?.args);
			expect(calls).toHaveLength(1);
			expect(calls[0]?.method).toBe(method);
			expect(calls[0]?.url).toBe(url);
			expect(calls[0]?.headers.get('authorization')).toBe(`Bearer ${KEY}`);
			if (body === undefined) expect(calls[0]?.body).toBeUndefined();
			else expect(calls[0]?.body).toEqual(body);
			expect(out).toEqual(response);
		});
	}
});

describe('risk levels', () => {
	it('marks sends, deletes, credential minting and role changes destructive', () => {
		for (const id of [
			'organization.apiKeys.create',
			'organization.apiKeys.delete',
			'organization.invites.send',
			'organization.invites.resend',
			'organization.invites.revoke',
			'organization.members.update',
			'organization.recordings.delete',
			'organization.templates.delete',
			'organization.webhooks.delete',
			'users.updateSettings',
		] as const) {
			expect(heyPocketEndpointMeta[id].riskLevel).toBe('destructive');
		}
		expect(heyPocketEndpointMeta['recordings.search'].riskLevel).toBe('read');
		expect(heyPocketEndpointMeta['recordings.createUploadUrl'].riskLevel).toBe(
			'write',
		);
	});
});

describe('inputs', () => {
	it('refuses bad input before sending anything', async () => {
		reply(200, {});
		await expect(
			endpointFor('recordings.get')(ctx(), { id: '../keys' }),
		).rejects.toThrow('Invalid input for heypocket recordings.get');
		await expect(
			endpointFor('recordings.list')(ctx(), { start_date: '11/01/2026' }),
		).rejects.toThrow('YYYY-MM-DD');
		await expect(
			endpointFor('recordings.search')(ctx(), { query: 'x', limit: 50 }),
		).rejects.toThrow('Invalid input');
		await expect(
			endpointFor('users.updateSettings')(ctx(), { user_id: 'usr_1' }),
		).rejects.toThrow('at least one of');
		await expect(
			endpointFor('organization.templates.create')(ctx(), {
				orgId: ORG,
				name: 'x',
				sections: [],
			}),
		).rejects.toThrow('Invalid input');
		expect(calls).toHaveLength(0);
	});

	it('joins tag lists with commas', async () => {
		reply(200, { success: true, data: [] });
		await endpointFor('recordings.list')(ctx(), { tag_ids: ['t1', 't2'] });
		expect(calls[0]?.url).toBe(`${PUB}/public/recordings?tag_ids=t1%2Ct2`);
	});

	it('sends permanent deletes only when asked', async () => {
		reply(200, ok);
		await endpointFor('organization.recordings.delete')(ctx(), {
			orgId: ORG,
			recordingId: 'rec_1',
			permanent: true,
		});
		expect(calls[0]?.url).toBe(`${PROD}/recordings/rec_1?permanent=true`);
	});
});

describe('responses and errors', () => {
	it('refuses a reply that does not match the documented shape', async () => {
		reply(200, { success: true, data: 'not a list' });
		await expect(endpointFor('tags.list')(ctx(), {})).rejects.toThrow(
			'Pocket returned an unexpected response',
		);
	});

	it('keeps the status and reason and drops the key and sent values', async () => {
		reply(403, {
			success: false,
			error: `insufficient scope for ${KEY} on ada@example.com`,
			error_code: 'INSUFFICIENT_SCOPES',
		});
		const error = await endpointFor('users.list')(ctx(), {
			q: 'ada@example.com',
		}).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(403);
		expect(api.message).toContain('INSUFFICIENT_SCOPES');
		expect(api.message).not.toContain(KEY);
		expect(JSON.stringify(api.body)).not.toContain(KEY);
		expect(JSON.stringify(api.body)).not.toContain('ada@example.com');
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('reads the organization API error shape', async () => {
		reply(401, { error: 'Invalid token' });
		await expect(
			endpointFor('organization.templates.list')(ctx(), { orgId: ORG }),
		).rejects.toMatchObject({
			status: 401,
			message: 'Pocket 401: Invalid token',
		});
	});
});

describe('plugin', () => {
	it('builds the key from options, then the stored key', async () => {
		const keyBuilder = heypocket({ key: 'pk_option' })
			.keyBuilder as unknown as (c: unknown, s: string) => Promise<string>;
		await expect(keyBuilder({}, 'endpoint')).resolves.toBe('pk_option');
		const stored = heypocket().keyBuilder as unknown as (
			c: unknown,
			s: string,
		) => Promise<string>;
		await expect(
			stored(
				{ keys: { get_api_key: () => Promise.resolve('pk_stored') } },
				'endpoint',
			),
		).resolves.toBe('pk_stored');
		await expect(
			stored(
				{ keys: { get_api_key: () => Promise.resolve(null) } },
				'endpoint',
			),
		).rejects.toThrow();
		await expect(
			stored(
				{ keys: { get_webhook_signature: () => Promise.resolve('whsec') } },
				'webhook',
			),
		).resolves.toBe('whsec');
	});

	it('does not retry a 429 or an auth error again', async () => {
		const handlers = heypocket().errorHandlers ?? {};
		const err = (status: number, method = 'GET') =>
			new ApiError(
				{ method: method as 'GET', url: '/x' },
				{ url: 'https://x', ok: false, status, statusText: '', body: {} },
				'x',
			);
		await expect(
			handlers.RATE_LIMIT_ERROR?.handler(err(429), {} as never),
		).resolves.toMatchObject({ maxRetries: 0 });
		expect(handlers.AUTH_ERROR?.match(err(403), {} as never)).toBe(true);
		await expect(
			handlers.SERVER_ERROR?.handler(err(502, 'POST'), {} as never),
		).resolves.toMatchObject({ maxRetries: 0 });
		await expect(
			handlers.SERVER_ERROR?.handler(err(502, 'GET'), {} as never),
		).resolves.toMatchObject({ maxRetries: 2 });
	});
});
