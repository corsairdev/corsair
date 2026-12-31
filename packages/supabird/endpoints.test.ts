import { AuthMissingError, createCorsair } from 'corsair/core';
import { supabird, supabirdEndpointSchemas } from './index';

const app = createCorsair({
	plugins: [
		supabird({ key: 'sb_test', permissions: { mode: 'open' as const } }),
	],
});
const api = app.supabird.api;
const BASE = 'https://api.supabird.io/v1';
const list = { data: [], has_more: false, next_cursor: null };

let calls: {
	method: string;
	url: string;
	// unknown: the JSON each operation sends, compared as a whole.
	body: unknown;
	auth: string | null;
}[];

// unknown: any JSON, also answers the API should never give.
function answer(body: unknown, status = 200, headers?: Record<string, string>) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		calls.push({
			method: init?.method ?? 'GET',
			url: String(url),
			body: init?.body ? JSON.parse(String(init.body)) : undefined,
			auth: new Headers(init?.headers).get('authorization'),
		});
		return Response.json(body, { status, headers });
	});
}

beforeEach(() => {
	calls = [];
	answer({});
});
afterEach(() => jest.restoreAllMocks());

const post = { id: 'p1', status: 'scheduled', social_set: null };
const draft = { id: 'd1', content: 'Hello', status: 'unscheduled' };

// unknown: every operation has its own answer, and its own request to compare.
const operations: [string, () => Promise<unknown>, unknown, unknown[]][] = [
	[
		'account.get',
		() => api.account.get({}),
		{ social_sets_count: 1 },
		['GET', '/me', undefined],
	],
	[
		'socialSets.list',
		() => api.socialSets.list({}),
		{ data: [{ id: 's1', name: 'Main' }] },
		['GET', '/social-sets', undefined],
	],
	[
		'posts.listScheduled',
		() => api.posts.listScheduled({ limit: 100 }),
		list,
		['GET', '/posts/scheduled?limit=100', undefined],
	],
	[
		'posts.listPublished',
		() => api.posts.listPublished({ social_set: 'Main', cursor: 'c1' }),
		list,
		['GET', '/posts/published?social_set=Main&cursor=c1', undefined],
	],
	[
		'posts.get',
		() => api.posts.get({ id: 'p1' }),
		post,
		['GET', '/posts/p1', undefined],
	],
	[
		'posts.schedule',
		() =>
			api.posts.schedule({
				thread: ['One', 'Two'],
				scheduled_at: '2030-01-01T09:00:00Z',
			}),
		post,
		[
			'POST',
			'/posts',
			{ thread: ['One', 'Two'], scheduled_at: '2030-01-01T09:00:00Z' },
		],
	],
	[
		'posts.unschedule',
		() => api.posts.unschedule({ id: 'p1' }),
		{ id: 'p1' },
		['DELETE', '/posts/p1', undefined],
	],
	[
		'drafts.list',
		() => api.drafts.list({ limit: 50 }),
		list,
		['GET', '/drafts?limit=50', undefined],
	],
	[
		'drafts.create',
		() => api.drafts.create({ text: 'Hello', networks: ['x'] }),
		draft,
		['POST', '/drafts', { text: 'Hello', networks: ['x'] }],
	],
	[
		'drafts.schedule',
		() => api.drafts.schedule({ id: 'd1', next_slot: true }),
		post,
		['POST', '/posts/d1/schedule', { next_slot: true }],
	],
	[
		'jobs.get',
		() => api.jobs.get({ job_id: 'job_1' }),
		{ id: 'job_1', status: 'running' },
		['GET', '/jobs/job_1', undefined],
	],
];

it('covers every registered operation', () => {
	expect(operations.map(([name]) => name).sort()).toEqual(
		Object.keys(supabirdEndpointSchemas).sort(),
	);
});

it.each(operations)(
	'%s sends the documented request',
	async (_name, run, reply, [method, path, body]) => {
		answer(reply);
		await expect(run()).resolves.toMatchObject(reply as object);
		expect(calls).toEqual([
			{ method, url: BASE + path, body, auth: 'Bearer sb_test' },
		]);
	},
);

it('returns the job of a long call', async () => {
	answer({ job_id: 'job_1', status: 'running' }, 202);
	await expect(
		api.posts.schedule({ text: 'Hi', next_slot: true }),
	).resolves.toEqual({ job_id: 'job_1', status: 'running' });
});

it('sends nothing without exactly one time and one kind of content', async () => {
	await expect(api.posts.schedule({ text: 'Hi' })).rejects.toThrow();
	await expect(
		api.posts.schedule({
			text: 'Hi',
			next_slot: true,
			scheduled_at: '2030-01-01T09:00:00Z',
		}),
	).rejects.toThrow();
	await expect(api.drafts.schedule({ id: 'd1' })).rejects.toThrow();
	await expect(
		api.drafts.create({ text: 'Hi', thread: ['Hi'] }),
	).rejects.toThrow();
	await expect(api.posts.get({ id: '../me' })).rejects.toThrow();
	expect(calls).toHaveLength(0);
});

it.each([
	[401, 'invalid_api_key', 'SupaBird 401: Unauthorized: No. (invalid_api_key)'],
	[402, 'plan_required', 'Pro or trial account'],
	[409, 'social_set_required', 'socialSets.list'],
])('explains a %i', async (status, error, expected) => {
	answer({ error, message: 'No.' }, status);
	await expect(api.drafts.create({ text: 'Hi' })).rejects.toThrow(expected);
	expect(calls).toHaveLength(1);
});

it('retries a 429 after Retry-After, then gives up', async () => {
	answer({ error: 'rate_limited', message: 'Slow down.' }, 429, {
		'retry-after': '0',
	});
	await expect(api.account.get({})).rejects.toMatchObject({ status: 429 });
	expect(calls.length).toBeGreaterThan(1);
}, 60_000);

it('says where to look when a write may have gone through', async () => {
	answer({ error: 'unavailable', message: 'Later.' }, 503);
	await expect(
		api.posts.schedule({ text: 'Hi', next_slot: true }),
	).rejects.toThrow('check posts.listScheduled');
	expect(calls).toHaveLength(1);
});

it('keeps keys and email addresses out of the error text', async () => {
	answer(
		{ error: 'invalid_request', message: 'sb_test of ann@example.com' },
		400,
	);
	await expect(api.account.get({})).rejects.toMatchObject({
		message: expect.not.stringMatching(/sb_test|ann@example\.com/),
	});
});

it('receives the job of a call answered after 25 seconds', async () => {
	// AbortSignal.timeout ignores fake timers, so rebuild it on setTimeout.
	jest.useFakeTimers();
	jest.spyOn(AbortSignal, 'timeout').mockImplementation((ms) => {
		const controller = new AbortController();
		setTimeout(() => controller.abort(), ms);
		return controller.signal;
	});
	jest.spyOn(globalThis, 'fetch').mockImplementation(
		(_url, init) =>
			new Promise((resolve, reject) => {
				init?.signal?.addEventListener('abort', () =>
					reject(new Error('aborted')),
				);
				setTimeout(() => {
					resolve(
						Response.json(
							{ job_id: 'job_1', status: 'running' },
							{ status: 202 },
						),
					);
				}, 25_000);
			}),
	);
	const result = expect(
		api.drafts.schedule({ id: 'd1', next_slot: true }),
	).resolves.toEqual({ job_id: 'job_1', status: 'running' });
	await jest.advanceTimersByTimeAsync(25_000);
	await result;
	jest.useRealTimers();
});

it.each([
	[
		'posts.schedule',
		() => api.posts.schedule({ text: 'Hi', next_slot: true }),
		'posts.listScheduled',
	],
	['drafts.create', () => api.drafts.create({ text: 'Hi' }), 'drafts.list'],
	[
		'drafts.schedule',
		() => api.drafts.schedule({ id: 'd1', next_slot: true }),
		'posts.listScheduled',
	],
])(
	'%s says where to look when a saved answer is cut off',
	async (_name, run, checkWith) => {
		jest.spyOn(console, 'error').mockImplementation(() => {});
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response('{"id":', {
				status: 201,
				headers: { 'content-type': 'application/json' },
			}),
		);
		await expect(run()).rejects.toThrow(`check ${checkWith}`);
	},
);

it('lends the configured key to the default login only', async () => {
	const { keyBuilder } = supabird({ key: 'sb_default' });
	const key = (
		tenantId: string,
		hasExplicitAccount: boolean,
		stored: string | null,
	) =>
		keyBuilder!(
			{
				tenantId,
				hasExplicitAccount,
				keys: { get_api_key: async () => stored },
			} as never,
			'endpoint',
		);
	await expect(key('default', false, 'sb_own')).resolves.toBe('sb_default');
	await expect(key('default', true, 'sb_own')).resolves.toBe('sb_own');
	await expect(key('acme', false, 'sb_own')).resolves.toBe('sb_own');
	await expect(key('acme', false, null)).rejects.toThrow(AuthMissingError);
	await expect(key('default', true, null)).rejects.toThrow(AuthMissingError);
});

it('says the key is missing when there is no database either', async () => {
	const { keyBuilder } = supabird();
	await expect(
		keyBuilder!({ tenantId: 'default' } as never, 'endpoint'),
	).rejects.toThrow(AuthMissingError);
});

it.each([
	['account.get', () => api.account.get({ id: 'x' } as never)],
	['socialSets.list', () => api.socialSets.list({ id: 'x' } as never)],
])('%s refuses input it does not take', async (_name, run) => {
	jest.spyOn(console, 'error').mockImplementation(() => {});
	await expect(run()).rejects.toThrow();
	expect(calls).toEqual([]);
});
