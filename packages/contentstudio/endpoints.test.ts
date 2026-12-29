import { readFileSync } from 'node:fs';
import type { ApiError } from 'corsair/http';
import { z } from 'zod';
import {
	endpointMeta,
	endpointSchemas,
	endpoints as endpointTree,
} from './endpoints';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import { errorHandlers } from './error-handlers';

// Requests and replies differ by operation. Each one goes through its own schema.
type Value = z.infer<ReturnType<typeof z.json>>;
type Json = Record<string, Value>;
type Case = {
	id: string;
	method: string;
	url: string;
	args: Json;
	response: Value;
	/** Set when the plugin leaves a credential out of the reply. */
	result?: Value;
	status?: number;
	headers?: Record<string, string>;
	body?: Value;
	/** What the operation looks up before its change. */
	before?: { method: string; url: string; response: Value }[];
};
const load = (file: string) =>
	JSON.parse(readFileSync(__dirname + '/' + file, 'utf8'));
const cases: Case[] = load('wire.json');
const examples: { requests: [string, Json][]; replies: [string, Value][] } =
	load('examples.json');
const key = 'mock-access';
const reply = (body: Value, init?: ResponseInit) =>
	body === null
		? new Response(null, { status: 204, ...init })
		: Response.json(body, init);

function call(id: string, args: Json, ctx: object = { key }): Promise<Value> {
	const [group, action] = id.split('.') as [string, string];
	// The fixture names the operation, so its input type is only known at run time.
	const tree = endpointTree as unknown as Record<
		string,
		Record<string, (ctx: object, args: Json) => Promise<Value>>
	>;
	return tree[group]![action]!(ctx, args);
}
const mock = () => jest.spyOn(globalThis, 'fetch');
const byId: Record<string, Route> = routes;
const byRisk = (risk: string) =>
	cases.find((c) => byId[c.id]!.riskLevel === risk && !c.before)!;
// Lets every look-up before a change succeed, then answers the change itself.
function answer(c: Case, response: Response) {
	const spy = mock();
	for (const look of c.before ?? [])
		spy.mockResolvedValueOnce(reply(look.response));
	return spy.mockResolvedValueOnce(response);
}
// Resolves with the refusal, so its fields can be checked.
const refusal = (c: Case): Promise<ApiError> =>
	call(c.id, c.args).then(
		() => {
			throw new Error(c.id + ' was not refused');
		},
		(error: ApiError) => error,
	);

it('has a request fixture for every route', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(Object.keys(routes).sort());
	expect(Object.keys(endpointMeta).sort()).toEqual(
		Object.keys(endpointSchemas).sort(),
	);
});

it.each(cases)('$id sends $method and reads the reply', async (c) => {
	const spy = answer(
		c,
		reply(c.response, c.status ? { status: c.status } : undefined),
	);
	expect(await call(c.id, c.args)).toEqual(
		byId[c.id]!.empty ? null : (c.result ?? c.response),
	);
	expect(
		spy.mock.calls
			.slice(0, -1)
			.map(([url, init]) => [init?.method, String(url)]),
	).toEqual((c.before ?? []).map((look) => [look.method, look.url]));
	const [url, init] = spy.mock.calls.at(-1)!;
	expect(String(url)).toBe(c.url);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Accept')).toBe(
		byId[c.id]!.binary ? '*/*' : 'application/json',
	);
	expect(headers.get('Content-Type')).toBe(
		c.method === 'GET' || byId[c.id]!.form ? null : 'application/json',
	);
	for (const [name, value] of Object.entries(c.headers ?? {}))
		expect(headers.get(name)).toBe(value);
	const sent =
		init?.body instanceof FormData
			? Object.fromEntries(init.body)
			: init?.body && JSON.parse(String(init.body));
	expect(sent ?? undefined).toEqual(c.body);
});

it('takes the request examples in the reference', () => {
	expect(examples.requests.length).toBeGreaterThan(0);
	for (const [id, args] of examples.requests) {
		const { input } = endpointSchemas[id as keyof typeof endpointSchemas];
		expect([id, input.safeParse(args).error?.issues]).toEqual([id, undefined]);
	}
});
it('takes the reply examples in the reference', () => {
	expect(examples.replies.length).toBeGreaterThan(0);
	for (const [id, body] of examples.replies) {
		const { output } = endpointSchemas[id as keyof typeof endpointSchemas];
		expect([id, output.safeParse(body).error?.issues]).toEqual([id, undefined]);
	}
});

it('refuses a malformed token before a request and never repeats it', async () => {
	const spy = mock();
	const c = byRisk('read');
	for (const bad of ['bad key', 'bad\nkey', 'clé', '']) {
		const error = await call(c.id, c.args, { key: bad }).catch((e) => e);
		expect(error).toBeInstanceOf(Error);
		if (bad) expect(String(error)).not.toContain(bad);
	}
	expect(spy).not.toHaveBeenCalled();
});
it('keeps path values inside their segment', async () => {
	const spy = mock();
	const bad = [
		...['', '.', '..', '%2e%2e', '%252e%252e', '%2E.', 'a/b', '../a', 'a\\b'],
		...['a%2Fb', 'a%252Fb', 'a%5Cb', 'a?b=1', 'a#b', ' ', 'a\tb', 'a\nb', ' a'],
	];
	const paths: [string, Json, string][] = [
		...cases.map((c): [string, Json, string] => [
			c.id,
			c.args,
			byId[c.id]!.path,
		]),
	];
	let checked = 0;
	for (const [id, args, path] of paths)
		for (const [, field] of path.matchAll(/\{(\w+)\}/g))
			for (const value of bad) {
				checked++;
				await expect(call(id, { ...args, [field!]: value })).rejects.toThrow(
					'input at ' + field,
				);
			}
	expect(checked).toBeGreaterThan(0);
	expect(spy).not.toHaveBeenCalled();
});
describe('who can see a video', () => {
	const post = (extra: object = {}) => ({
		workspace_id: 'w1',
		body: {
			content: { text: 'Hi' },
			accounts: ['fb1', 'yt1'],
			scheduling: { publish_type: 'now' },
			...extra,
		},
	});
	const list = (data: object[], last_page = 1) =>
		Response.json({ status: true, data, last_page });
	const video = { id: 'yt1', platform: 'youtube' };
	it('has to be said for YouTube and TikTok, also on a later page', async () => {
		const spy = mock()
			.mockResolvedValueOnce(list([{ id: 'yt9', platform: 'youtube' }], 2))
			.mockResolvedValueOnce(list([video], 2));
		await expect(call('posts.create', post())).rejects.toThrow(
			'input at body.youtube_options.privacy_status',
		);
		expect(spy).toHaveBeenCalledTimes(2);
		expect(spy.mock.calls.every(([, init]) => init?.method === 'GET')).toBe(
			true,
		);
	});
	it('reads account IDs in every form they come in', async () => {
		mock()
			.mockResolvedValueOnce(
				Response.json({
					status: true,
					data: { id: 'c1', accounts: [{ _id: 7 }] },
				}),
			)
			.mockResolvedValueOnce(
				Response.json({
					status: true,
					data: [{ id: 7, platform: 'youtube' }],
					last_page: '1',
				}),
			);
		await expect(
			call('posts.create', post({ content_category_id: 'c1' })),
		).rejects.toThrow('input at body.youtube_options.privacy_status');
	});
	it('counts the accounts of a category too', async () => {
		mock()
			.mockResolvedValueOnce(
				Response.json({ status: true, data: { id: 'c1', accounts: ['tt1'] } }),
			)
			.mockResolvedValueOnce(list([{ id: 'tt1', platform: 'tiktok' }]));
		const body = {
			accounts: undefined,
			content_category_id: 'c1',
			scheduling: { publish_type: 'content_category' },
		};
		const { workspace_id, body: all } = post(body);
		await expect(
			call(
				'posts.create',
				JSON.parse(JSON.stringify({ workspace_id, body: all })),
			),
		).rejects.toThrow('input at body.tiktok_options.privacy_level');
	});
	it('needs no look when both are given, nor for a draft', async () => {
		const spy = mock().mockImplementation(async () =>
			Response.json({ status: true, data: { id: 'p1' } }),
		);
		await call(
			'posts.create',
			post({
				youtube_options: { privacy_status: 'private' },
				tiktok_options: { privacy_level: 'SELF_ONLY' },
			}),
		);
		await call(
			'posts.createDraft',
			post({ scheduling: { publish_type: 'draft' } }),
		);
		expect(spy).toHaveBeenCalledTimes(2);
	});
	it('posts nothing when the accounts cannot be read', async () => {
		const spy = mock().mockResolvedValueOnce(
			Response.json({ status: false }, { status: 500 }),
		);
		await expect(call('posts.create', post())).rejects.toMatchObject({
			status: 500,
		});
		expect(spy).toHaveBeenCalledTimes(1);
	});
});
describe('a post for review', () => {
	const post = (review: object, publish_type = 'scheduled') => ({
		workspace_id: 'w1',
		body: {
			content: { text: 'Hi' },
			accounts: ['fb1'],
			scheduling: { publish_type, scheduled_at: '2027-01-10 15:30:00' },
			...review,
		},
	});
	const workflow = (extra: object = {}) =>
		Response.json({
			status: true,
			data: {
				id: 'f1',
				is_draft: false,
				levels: [{ members: [{ user_id: 'u1' }] }],
				...extra,
			},
		});
	const none = () => Response.json({ status: true, data: [] });
	const attached = { approval_workflow: { workflow_id: 'f1' } };
	const posts = (spy: ReturnType<typeof mock>) =>
		spy.mock.calls.filter(([, init]) => init?.method !== 'GET').length;
	it('reads its workflow first and stops when that cannot review', async () => {
		for (const odd of [
			workflow({ is_draft: true }),
			workflow({ levels: [] }),
			workflow({ levels: [{ members: [] }] }),
			Response.json({ status: true, data: {} }),
			Response.json({ status: false }, { status: 404 }),
		]) {
			const spy = mock().mockReset().mockResolvedValueOnce(odd);
			await expect(call('posts.create', post(attached))).rejects.toThrow();
			expect(posts(spy)).toBe(0);
		}
	});
	it('is an error when a warning comes back with it', async () => {
		for (const [id, shown] of [
			['p77', ' as post p77'],
			['p-77', ' as post p-77'],
			[77, ' as post 77'],
			['private one', ''],
			[undefined, ''],
		])
			for (const review of [
				attached,
				{ approval: { approvers: ['u1'], approve_option: 'anyone' } },
			]) {
				const spy = mock().mockReset();
				if ('approval_workflow' in review)
					spy.mockResolvedValueOnce(workflow());
				spy
					.mockResolvedValueOnce(none())
					.mockResolvedValueOnce(
						Response.json({ status: true, data: { id, warning: 'private' } }),
					);
				const { message } = await call('posts.create', post(review)).then(
					String,
					(error) => error,
				);
				expect(message).toContain('accepted posts.create' + shown + ', but');
				expect(message).toContain('the review was perhaps not attached');
				expect(message).not.toContain('private');
			}
	});
	it('takes the ID of its workflow as a number', async () => {
		const spy = mock()
			.mockResolvedValueOnce(workflow({ id: 7 }))
			.mockResolvedValueOnce(none())
			.mockResolvedValueOnce(
				Response.json({ status: true, data: { id: 'p1' } }),
			);
		await call('posts.create', post({ approval_workflow: { workflow_id: 7 } }));
		expect(String(spy.mock.calls[0]![0])).toMatch(/approval-workflows\/7$/);
		expect(posts(spy)).toBe(1);
	});
	it('goes out with its workflow, and a warning alone is no error', async () => {
		const spy = mock()
			.mockResolvedValueOnce(workflow())
			.mockResolvedValueOnce(none())
			.mockResolvedValueOnce(
				Response.json({ status: true, data: { id: 'p1' } }),
			);
		await call('posts.create', post(attached));
		expect(posts(spy)).toBe(1);
		spy
			.mockResolvedValueOnce(none())
			.mockResolvedValueOnce(
				Response.json({ status: true, data: { id: 'p1', warning: 'bitrate' } }),
			);
		await expect(call('posts.create', post({}))).resolves.toBeTruthy();
	});
});
it('sends several kinds of posts in one value, as the reference shows', async () => {
	const kinds = {
		'analytics.listTopTweets': 'tweet_type',
		'analytics.listTopPins': 'media_type',
	};
	for (const [id, field] of Object.entries(kinds)) {
		const { args, response } = cases.find((c) => c.id === id)!;
		const spy = mock().mockReset().mockResolvedValueOnce(reply(response));
		await call(id, args);
		const sent = new URL(String(spy.mock.calls[0]![0])).searchParams.getAll(
			field,
		);
		expect(sent).toEqual([(args[field] as string[]).join(',')]);
		expect(sent[0]).toContain(',');
	}
});
it('saves a draft of a workflow that has a level without members', async () => {
	const body = {
		is_draft: true,
		levels: [{ level_number: 1, rule: 'anyone', members: [] }],
	};
	for (const [id, rest, extra] of [
		['approvalWorkflows.create', {}, { name: 'Later' }],
		['approvalWorkflows.update', { workflow_id: 'f1' }, { confirmed: false }],
	] as const) {
		const { response } = cases.find((c) => c.id === id)!;
		const spy = mock().mockReset().mockResolvedValueOnce(reply(response));
		await call(id, {
			workspace_id: 'w1',
			...rest,
			body: { ...body, ...extra },
		});
		expect(JSON.parse(String(spy.mock.calls[0]![1]?.body))).toEqual({
			...body,
			...extra,
		});
	}
});
it('says that a message can have arrived when ContentStudio does not know', async () => {
	for (const id of [
		'inbox.sendMessage',
		'inbox.addComment',
		'inbox.sendPrivateReply',
	]) {
		mock()
			.mockReset()
			.mockResolvedValueOnce(Response.json({ status: false }, { status: 409 }));
		const { message } = await call(
			id,
			cases.find((c) => c.id === id)!.args,
		).then(String, (error) => error);
		expect(message).toContain('This may have been delivered already');
		expect(message).toContain('Check the outcome before retrying.');
	}
});
it('returns the result for each account when only some could be deleted', async () => {
	const mixed = {
		status: false,
		accounts: { a1: { status: 'deleted' }, a2: { status: 'error' } },
	};
	mock().mockResolvedValueOnce(Response.json(mixed, { status: 207 }));
	expect(
		await call('posts.delete', {
			workspace_id: 'w1',
			post_id: 'p1',
			body: { delete_from_social: true },
		}),
	).toEqual(mixed);
});
it('shows no note of the vendor to itself', () => {
	const text = JSON.stringify([
		Object.values(endpointMeta).map((meta) => meta.description),
		Object.values(endpointSchemas).map(({ input }) =>
			z.toJSONSchema(input, { io: 'input', unrepresentable: 'any' }),
		),
	]);
	expect(text).not.toMatch(
		/Reusable OpenAPI|@OA|list_competitor_reports|\/elements\/search|videos\/tools/,
	);
});
it('takes a picture without a word, and overrides for every network', async () => {
	const { input } = endpointSchemas['posts.createDraft'];
	const draft = (content: object, extra: object = {}) =>
		input.safeParse({
			workspace_id: 'w1',
			body: { content, scheduling: { publish_type: 'draft' }, ...extra },
		}).success;
	expect(
		draft({ text: '', media: { images: ['https://example.com/photo.jpg'] } }),
	).toBe(true);
	expect(draft({ text: '' })).toBe(false);
	const own = { content: { text: 'Hi', media: { media_ids: ['m1'] } } };
	const names = [
		'facebook',
		'instagram',
		'twitter',
		'linkedin',
		'pinterest',
		'youtube',
		'tiktok',
		'gmb',
		'tumblr',
		'threads',
		'bluesky',
		'telegram',
	];
	expect(
		draft(
			{ text: 'Hi' },
			{ platform_overrides: Object.fromEntries(names.map((n) => [n, own])) },
		),
	).toBe(true);
	expect(draft({ text: 'Hi' }, { platform_overrides: { myspace: own } })).toBe(
		false,
	);
});
it('names an unknown field without sending it', async () => {
	const spy = mock();
	const c = byRisk('read');
	await expect(call(c.id, { ...c.args, unknownField: 1 })).rejects.toThrow(
		'Invalid ContentStudio',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{
				status: false,
				message: 'private',
				error_code: 'RATE_LIMIT_EXCEEDED',
				retry_after: 4,
			},
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('RATE_LIMIT_EXCEEDED');
	expect(error.message).not.toContain('private');
	expect(await errorHandlers.RATE_LIMIT.handler(error)).toMatchObject({
		maxRetries: 3,
		headersRetryAfterMs: 4000,
	});
});
it('keeps the status and the wait of an error whose text breaks off', async () => {
	const broken = new ReadableStream({
		start: (stream) => stream.error(new Error('private')),
	});
	mock().mockResolvedValueOnce(
		new Response(broken, { status: 429, headers: { 'Retry-After': '4' } }),
	);
	const error = await refusal(byRisk('read'));
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).not.toContain('private');
});
it('names the refused fields and keeps their messages out', async () => {
	mock().mockResolvedValueOnce(
		Response.json(
			{ error: { fields: { 'items.4.name': ['private'], 'a b': [] } } },
			{ status: 422 },
		),
	);
	const { message } = await refusal(byRisk('destructive'));
	expect(message).toContain('Fields: items.4.name.');
	expect(message).not.toContain('private');
});
it('does not take an empty answer or a refused token for a working sign-in', async () => {
	const check = cases.find((c) => c.id === 'account.get')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json(
				{ status: false, message: 'API key is required' },
				{ status: 401 },
			),
		);
	for (let i = 0; i < 2; i++)
		await expect(call(check.id, check.args)).rejects.toThrow(
			'Invalid or empty',
		);
	expect(await refusal(check)).toMatchObject({ status: 401 });
});
it('never reports a finished change as failed', async () => {
	const change = cases.find(
		(c) => byId[c.id]!.riskLevel !== 'read' && !byId[c.id]!.empty && !c.before,
	)!;
	// One reply is not what the reference shows, the others can't be read at all.
	const replies: [string, string][] = [
		['"text"', 'but its reply was unexpected'],
		['{"id":', "but its reply couldn't be read"],
		['<html>', "but its reply couldn't be read"],
	];
	for (const [body, text] of replies) {
		mock().mockResolvedValueOnce(new Response(body));
		const { message } = await refusal(change);
		expect(message).toContain('ContentStudio accepted ' + change.id);
		expect(message).toContain(text);
		expect(message).toContain('Check the outcome before retrying');
	}
});
it('does not return a refusal inside a 200 as a record', async () => {
	const some = cases.filter((c) => !byId[c.id]!.accept && !byId[c.id]!.binary);
	const write = some.find(
		(c) => byId[c.id]!.riskLevel !== 'read' && !byId[c.id]!.empty && !c.before,
	)!;
	const read = some.find((c) => byId[c.id]!.riskLevel === 'read')!;
	for (const c of [write, read])
		for (const [body, status] of [
			[{ status: 422, success: false, message: 'private' }, 422],
			[{ success: false }, 400],
			[{ status: false, message: 'private' }, 400],
			[{ error: { code: 'no_stock', message: 'private' } }, 400],
		] as const) {
			mock().mockResolvedValueOnce(Response.json(body));
			const error = await refusal(c);
			expect(error).toMatchObject({ status });
			expect(error.message).toContain(c.id + ' failed with ' + status);
			expect(error.message).not.toContain('private');
		}
});
it('takes only the documented answer to a change for done', async () => {
	const changes = cases.filter((c) => byId[c.id]!.riskLevel !== 'read');
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes) {
		const { empty, mayBeEmpty } = byId[c.id]!;
		const words = [
			'{"status":"rejected"}',
			'{"message":"Not saved"}',
			'{"status":"error","message":"private"}',
		];
		if (empty) words.push('false', '0', '"Failed"', '["x"]');
		else if (!mayBeEmpty) words.push('{}');
		for (const body of words) {
			answer(c, new Response(body));
			const { message } = await refusal(c);
			expect(message).toContain(c.id);
			expect(message).toContain('Check the outcome before retrying');
			expect(message).not.toContain('private');
		}
	}
});
it('waits longer where the vendor asks for it', async () => {
	const timer = jest.spyOn(AbortSignal, 'timeout');
	const slow = cases.filter((x) => byId[x.id]!.timeout);
	expect(slow.length).toBeGreaterThan(0);
	for (const c of [...slow, byRisk('read')]) {
		answer(c, reply(c.response));
		await call(c.id, c.args);
		expect(timer).toHaveBeenLastCalledWith(byId[c.id]!.timeout ?? 60_000);
	}
});
// Each of these publishes, shares, or replaces or removes something saved.
it.each([
	'workspaces.setPublishing',
	'posts.create',
	'posts.update',
	'posts.review',
	'posts.delete',
	'accounts.createConnectLink',
	'accounts.disconnect',
	'queue.replace',
	'queue.addSlot',
	'workspaces.pausePosting',
	'workspaces.resumePosting',
	'rssAutomations.create',
	'rssAutomations.setActive',
	'rssAutomations.pullNow',
	'evergreenAutomations.create',
	'evergreenAutomations.addPosts',
	'inbox.sendMessage',
	'inbox.addComment',
	'inbox.sendPrivateReply',
	'inbox.setReviewReply',
	'shareLinks.create',
	'shareLinks.reveal',
	'shareLinks.sendInvitations',
	'analyticsLinks.create',
	'team.invite',
	'team.update',
	'team.setAccounts',
	'reportSchedules.create',
	'reportSchedules.runNow',
	'ai.generateImage',
	'ai.generateVideo',
	'ai.generateCarousel',
	'webhookEndpoints.create',
	'approvalWorkflows.update',
	'approvalWorkflows.setDefault',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'posts.create',
		{
			workspace_id: 'w1',
			body: {
				content: { text: 'Hi' },
				accounts: ['1'],
				scheduling: {
					publish_type: 'scheduled',
					scheduled_at: '2027-01-10 15:30:00',
				},
				approval_workflow: { notes: 'check please' },
			},
		},
		'body.approval_workflow.workflow_id',
	],
	[
		'posts.create',
		{
			workspace_id: 'w1',
			body: {
				content: { text: 'Hi' },
				accounts: ['1'],
				scheduling: {
					publish_type: 'scheduled',
					scheduled_at: '2027-01-10 15:30:00',
				},
				approval: {},
			},
		},
		'body.approval.approvers',
	],
	[
		'posts.create',
		{
			workspace_id: 'w1',
			body: {
				content: { text: 'Hi' },
				accounts: ['1'],
				scheduling: {
					publish_type: 'scheduled',
					scheduled_at: '2027-01-10 15:30:00',
				},
				approval: { approvers: [], approve_option: 'anyone' },
			},
		},
		'body.approval.approvers',
	],
	[
		'posts.create',
		{
			workspace_id: 'w1',
			body: {
				content: { text: 'Hi' },
				accounts: ['1'],
				scheduling: { publish_type: 'now' },
				approval_workflow: { workflow_id: 'w1' },
			},
		},
		'body.scheduling.publish_type',
	],
	[
		'posts.create',
		{
			workspace_id: 'w1',
			body: {
				content: { text: 'Hi' },
				accounts: ['1'],
				scheduling: { publish_type: 'now' },
				approval: { approvers: ['u1'], approve_option: 'anyone' },
			},
		},
		'body.scheduling.publish_type',
	],
	[
		'posts.update',
		{
			workspace_id: 'w1',
			body: {
				content: { text: 'Hi' },
				accounts: ['1'],
				scheduling: { publish_type: 'now' },
				approval_workflow: { workflow_id: 'w1' },
			},
			post_id: 'p1',
		},
		'body.scheduling.publish_type',
	],
	[
		'posts.create',
		{
			workspace_id: 'w1',
			body: {
				content: { text: 'Hi' },
				accounts: ['1'],
				scheduling: {
					publish_type: 'scheduled',
					scheduled_at: '2027-01-10 15:30:00',
					repeat: { enabled: true },
				},
			},
		},
		'body.scheduling.repeat',
	],
	[
		'workspaces.update',
		{
			workspace_id: 'w1',
			body: { name: 'a', instagram_posting_method: 'mobile' },
		},
		'body',
	],
	[
		'workspaces.update',
		{ workspace_id: 'w1', body: { name: 'a', timezone: 'Europe/London' } },
		'body',
	],
	['workspaces.setPublishing', { workspace_id: 'w1', body: {} }, 'body'],
	[
		'inbox.updateItems',
		{
			workspace_id: 'w1',
			body: { element_refs: ['e1'], status: 'done', archived: true },
		},
		'body.status',
	],
	[
		'inbox.sendMessage',
		{
			workspace_id: 'w1',
			conversation_id: 'c1',
			body: { platform_type: 'facebook', platform_id: '1', message: ' ' },
		},
		'body.message',
	],
	[
		'inbox.addComment',
		{
			workspace_id: 'w1',
			post_id: 'p1',
			body: { platform_type: 'facebook', platform_id: '1', message: '' },
		},
		'body.message',
	],
	[
		'inbox.sendPrivateReply',
		{
			workspace_id: 'w1',
			post_id: 'p1',
			body: {
				platform_type: 'facebook',
				platform_id: '1',
				message: '',
				comment_id: '1',
				is_private_reply: true,
			},
		},
		'body.message',
	],
	[
		'approvalWorkflows.create',
		{
			workspace_id: 'w1',
			body: {
				name: 'a',
				levels: [{ level_number: 1, rule: 'anyone', members: [] }],
			},
		},
		'body.levels',
	],
	[
		'approvalWorkflows.update',
		{
			workspace_id: 'w1',
			body: {
				confirmed: false,
				is_draft: false,
				levels: [{ level_number: 1, rule: 'anyone', members: [] }],
			},
			workflow_id: 'f1',
		},
		'body.levels',
	],
	[
		'evergreenAutomations.create',
		{
			workspace_id: 'w1',
			body: {
				name: 'a',
				account_selection: { facebook: ['1'] },
				schedule_options: {
					time_type: 'Recurring',
					recurring: { type: 'Week', value: 1 },
					schedule_type: 'continuously',
					start_time: '2027-01-10 09:00:00',
					end_time: '2027-03-31 18:00:00',
				},
				posts: [{ title: 'a', url: 'https://example.com' }],
				cycleGapStatus: false,
			},
		},
		'body.schedule_options.end_time',
	],
	[
		'approvalWorkflows.create',
		{
			workspace_id: 'w1',
			body: {
				name: 'a',
				levels: [{ level_number: 1, rule: 'anyone', members: [{}] }],
			},
		},
		'body.levels.0.members.0.user_id',
	],
	[
		'categories.update',
		{ workspace_id: 'w1', category_id: 'c1', body: { allowed_member_ids: [] } },
		'body.allowed_member_ids',
	],
	[
		'evergreenAutomations.create',
		{
			workspace_id: 'w1',
			body: {
				name: 'a',
				account_selection: { facebook: ['1'] },
				schedule_options: {
					time_type: 'Recurring',
					recurring: { type: 'Week', value: 1 },
					schedule_type: 'fix',
					start_time: '2027-01-10 09:00:00',
				},
				posts: [],
				cycleGapStatus: false,
			},
		},
		'body.posts',
	],
	[
		'evergreenAutomations.create',
		{
			workspace_id: 'w1',
			body: {
				name: 'a',
				account_selection: { facebook: ['1'] },
				schedule_options: {},
				posts: [{ title: 'a', url: 'https://example.com' }],
				cycleGapStatus: false,
			},
		},
		'body.schedule_options.time_type',
	],
	[
		'evergreenAutomations.create',
		{
			workspace_id: 'w1',
			body: {
				name: 'a',
				account_selection: { facebook: ['1'] },
				schedule_options: {
					time_type: 'Recurring',
					recurring: { type: 'Week', value: 1 },
					schedule_type: 'fix',
					start_time: '',
				},
				posts: [{ title: 'a', url: 'https://example.com' }],
				cycleGapStatus: false,
			},
		},
		'body.schedule_options.start_time',
	],
	[
		'evergreenAutomations.create',
		{
			workspace_id: 'w1',
			body: {
				name: 'a',
				account_selection: { facebook: ['1'] },
				schedule_options: {
					time_type: 'Recurring',
					recurring: { type: 'Week', value: 1 },
					schedule_type: 'fix',
					start_time: '2027-01-10 09:00:00',
					end_time: '2027-02-30 09:00:00',
				},
				posts: [{ title: 'a', url: 'https://example.com' }],
				cycleGapStatus: false,
			},
		},
		'body.schedule_options.end_time',
	],
	[
		'shareLinks.update',
		{
			workspace_id: 'w1',
			link_id: 'l1',
			body: { scope: 'selection', calendar_date: '2026-01-01 - 2026-03-31' },
		},
		'body.calendar_date',
	],
	[
		'inbox.sendMessage',
		{
			workspace_id: 'w1',
			conversation_id: 'c1',
			idempotency_key: 'a\nb',
			body: { platform_type: 'facebook', platform_id: '1', message: 'a' },
		},
		'idempotency_key',
	],
	[
		'posts.createDraft',
		{
			workspace_id: 'w1',
			body: { content: { text: ' ' }, scheduling: { publish_type: 'draft' } },
		},
		'body.content.text',
	],
	[
		'posts.createDraft',
		{
			workspace_id: 'w1',
			body: { content: { text: 'Hi' }, scheduling: { publish_type: 'now' } },
		},
		'body.scheduling.publish_type',
	],
	[
		'posts.createDraft',
		{
			workspace_id: 'w1',
			body: {
				content: { text: 'Hi' },
				scheduling: { publish_type: 'draft' },
				approval: { approvers: ['u1'] },
			},
		},
		'body',
	],
	[
		'posts.create',
		{
			workspace_id: 'w1',
			body: {
				content: { text: 'Hi' },
				accounts: ['1'],
				scheduling: { publish_type: 'draft' },
			},
		},
		'body.scheduling.publish_type',
	],
	[
		'posts.create',
		{
			workspace_id: 'w1',
			body: {
				content: { text: 'Hi' },
				accounts: ['1'],
				scheduling: { publish_type: 'scheduled' },
			},
		},
		'body.scheduling.scheduled_at',
	],
	[
		'posts.create',
		{
			workspace_id: 'w1',
			body: {
				content: { text: 'Hi' },
				accounts: ['1'],
				scheduling: {
					publish_type: 'now',
					scheduled_at: '2027-01-10 15:30:00',
				},
			},
		},
		'body.scheduling.scheduled_at',
	],
	[
		'posts.create',
		{
			workspace_id: 'w1',
			body: {
				content: { text: 'Hi' },
				accounts: ['1'],
				scheduling: {
					publish_type: 'scheduled',
					scheduled_at: '2027-02-30 15:30:00',
				},
			},
		},
		'body.scheduling.scheduled_at',
	],
	[
		'posts.create',
		{
			workspace_id: 'w1',
			body: {
				content: { text: 'Hi' },
				accounts: [],
				scheduling: {
					publish_type: 'scheduled',
					scheduled_at: '2027-01-10 15:30:00',
				},
			},
		},
		'body.accounts',
	],
	[
		'posts.create',
		{
			workspace_id: 'w1',
			body: {
				content: { text: 'Hi' },
				accounts: ['1'],
				scheduling: {
					publish_type: 'scheduled',
					scheduled_at: '2027-01-10 15:30:00',
				},
				youtube_options: { title: 'a' },
			},
		},
		'body.youtube_options.privacy_status',
	],
	[
		'posts.create',
		{
			workspace_id: 'w1',
			body: {
				content: { text: 'Hi' },
				accounts: ['1'],
				scheduling: {
					publish_type: 'scheduled',
					scheduled_at: '2027-01-10 15:30:00',
				},
				tiktok_options: {},
			},
		},
		'body.tiktok_options.privacy_level',
	],
	[
		'posts.create',
		{
			workspace_id: 'w1',
			body: {
				content: { text: 'Hi' },
				accounts: ['1'],
				scheduling: { publish_type: 'content_category' },
			},
		},
		'body.content_category_id',
	],
	[
		'posts.delete',
		{ workspace_id: 'w1', post_id: 'p1', body: {} },
		'body.delete_from_social',
	],
	[
		'posts.delete',
		{
			workspace_id: 'w1',
			post_id: 'p1',
			body: { delete_from_social: true, account_ids: [] },
		},
		'body.account_ids',
	],
	['posts.list', { workspace_id: 'w1', date_from: '2027-02-30' }, 'date_from'],
	['posts.list', { workspace_id: 'w1', accounts: [] }, 'accounts'],
	[
		'queue.replace',
		{ workspace_id: 'w1', account_id: '1', body: { days: {} } },
		'body.days',
	],
	[
		'queue.replace',
		{
			workspace_id: 'w1',
			account_id: '1',
			body: { days: { monday: { times: ['25:00'] } } },
		},
		'body.days.*.times.0',
	],
	[
		'workspaces.resumePosting',
		{ workspace_id: 'w1', body: { time_type: 'recurring' } },
		'body.recurring',
	],
	[
		'workspaces.resumePosting',
		{ workspace_id: 'w1', body: {} },
		'body.time_type',
	],
	['workspaces.update', { workspace_id: 'w1', body: {} }, 'body'],
	[
		'media.addFromUrl',
		{ workspace_id: 'w1', body: { url: 'file:///etc/passwd' } },
		'body.url',
	],
	[
		'shareLinks.create',
		{
			workspace_id: 'w1',
			body: {
				name: 'Recap',
				plans: ['p1'],
				is_password_protected: true,
				allow_external_comments: false,
				allow_external_approval_actions: false,
			},
		},
		'body.password',
	],
	[
		'shareLinks.create',
		{
			workspace_id: 'w1',
			body: {
				name: 'Recap',
				is_password_protected: false,
				allow_external_comments: false,
				allow_external_approval_actions: false,
			},
		},
		'body.scope',
	],
	[
		'shareLinks.create',
		{
			workspace_id: 'w1',
			body: {
				name: 'Recap',
				plans: ['p1'],
				is_password_protected: false,
				allow_external_comments: false,
			},
		},
		'body.allow_external_approval_actions',
	],
	[
		'analyticsLinks.create',
		{
			workspace_id: 'w1',
			body: { title: 'a', platform: 'facebook', is_password_protected: false },
		},
		'body.expires_at',
	],
	[
		'inbox.updateItems',
		{
			workspace_id: 'w1',
			body: { element_refs: ['e1'], status: 'done', assigned: true },
		},
		'body',
	],
	[
		'inbox.updateItems',
		{ workspace_id: 'w1', body: { element_refs: [], status: 'done' } },
		'body.element_refs',
	],
	[
		'inbox.addComment',
		{
			workspace_id: 'w1',
			post_id: 'p1',
			body: {
				platform_type: 'facebook',
				platform_id: '1',
				message: 'a',
				is_private_reply: true,
			},
		},
		'body',
	],
	[
		'inbox.addNote',
		{
			workspace_id: 'w1',
			conversation_id: 'c1',
			body: {
				message: 'a',
				platform_type: 'facebook',
				platform_id: '1',
				mentioned_users: ['u1'],
			},
		},
		'body',
	],
	[
		'team.setAccounts',
		{ workspace_id: 'w1', member_id: 'm1', body: { accounts: {} } },
		'body.accounts',
	],
	[
		'team.invite',
		{
			workspace_id: 'w1',
			body: { role: 'admin', email: 'a***@example.org', permissions: {} },
		},
		'body.email',
	],
	[
		'webhookEndpoints.create',
		{
			workspace_id: 'w1',
			body: { url: 'http://example.org', event_types: ['post.published'] },
		},
		'body.url',
	],
	[
		'webhookEndpoints.create',
		{
			workspace_id: 'w1',
			body: {
				url: 'https://example.org',
				event_types: ['post.published'],
				custom_headers: { a: 'b' },
			},
		},
		'body',
	],
	[
		'approvalWorkflows.update',
		{ workspace_id: 'w1', workflow_id: 'a1', body: { name: 'a' } },
		'body.confirmed',
	],
	[
		'reportSchedules.create',
		{
			workspace_id: 'w1',
			body: { name: 'a', platform_type: 'facebook', frequency: 'weekly' },
		},
		'body.frequency',
	],
	[
		'reports.create',
		{
			workspace_id: 'w1',
			body: {
				name: 'a',
				platform_type: 'facebook',
				callback_url: 'https://example.org',
			},
		},
		'body',
	],
	[
		'evergreenAutomations.create',
		{
			workspace_id: 'w1',
			body: {
				name: 'a',
				account_selection: {},
				schedule_options: {},
				posts: [],
				cycleGapStatus: false,
			},
		},
		'body.account_selection',
	],
])('%s refuses %j', async (id, args, place) => {
	const spy = mock();
	await expect(call(id, args)).rejects.toThrow('input at ' + place + '.');
	expect(spy).not.toHaveBeenCalled();
});

it.each([
	[
		{ status: false, error_code: 'API_CREDIT_LIMIT_EXCEEDED' },
		'The API requests of this month are used up',
	],
	[
		{ status: false, error_code: 'API_ACCESS_NOT_ALLOWED' },
		'The plan does not include the API',
	],
	[
		{ status: false, error_code: 'WORKSPACE_ACCESS_DENIED' },
		'This key cannot use the workspace',
	],
	[
		{ status: false, error_code: 'REQUIRES_DELETE_CONFIRMATION' },
		'Something still uses this. Look at what would be lost, then confirm it in the request',
	],
	[
		{ status: false, error_code: 'AUTOMATION_LOCKED' },
		'The automation is running now. Try again when it has finished',
	],
])('explains %j', async (body, text) => {
	mock().mockResolvedValueOnce(Response.json(body, { status: 403 }));
	const { message } = await refusal(byRisk('destructive'));
	expect(message).toContain(text);
});
it('never retries a throttled write and warns after an uncertain one', async () => {
	const c = byRisk('destructive');
	mock()
		.mockResolvedValueOnce(Response.json({}, { status: 429 }))
		.mockRejectedValueOnce(new Error('private'))
		.mockResolvedValueOnce(Response.json({}, { status: 502 }));
	const error = await refusal(c);
	expect(await errorHandlers.RATE_LIMIT.handler(error)).toEqual({
		maxRetries: 0,
	});
	for (let i = 0; i < 2; i++)
		await expect(call(c.id, c.args)).rejects.toThrow(
			'Check the outcome before retrying',
		);
});
