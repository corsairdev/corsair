import { createHash, createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { contentstudio } from './index';
import { webhookContract, webhookSchemas } from './webhooks';

const secret = 'whsec_MfKQ9r8GKYqrTwjUPD8ILPZIo2LaLaSw';
const rawBody =
	'{"id":"01J9Z3W4QK8X6M2N5P7R9T1V3B","type":"post.published","data":{}}';
const now = 1775000000;
beforeEach(() => jest.spyOn(Date, 'now').mockReturnValue(now * 1000));
// Both made outside this package with Python's hmac module and the secret above.
const standard = 'YR1dFhFWAQCKEVBJNBgQ5SOVMvC9LfPWJtoNbJf6td4=';
const hex = 'bfa42f5fbb46c60a5957abe020fce7292bdd11e4710f130eb16dec6bf5745b77';
const id = '01J9Z3W4QK8X6M2N5P7R9T1V3B';
const signed = (value: string, body = rawBody, time = String(now)) => ({
	url: 'https://example.org/hook',
	query: {},
	rawBody: body,
	headers: {
		'x-contentstudio-signature': value,
		'webhook-id': id,
		'webhook-timestamp': time,
	},
});
const headersFor = (body: string) => ({
	'Webhook-Id': id,
	'Webhook-Timestamp': String(now),
	'X-ContentStudio-Signature':
		'v1,' +
		createHmac('sha256', Buffer.from(secret.slice(6), 'base64'))
			.update(id + '.' + now + '.' + body)
			.digest('base64'),
});

it('accepts both signatures the vendor describes and refuses anything else', () => {
	const ok = (value: string, body?: string, time?: string, key = secret) =>
		webhookContract.verify(signed(value, body, time), key);
	expect(ok('v1,' + standard)).toBe(true);
	expect(ok('v1,bm90IHRoaXMgb25l v1,' + standard)).toBe(true);
	expect(ok(hex)).toBe(true);
	for (const value of [
		standard,
		'v2,' + standard,
		'v1,',
		'',
		hex.slice(2),
		hex.toUpperCase(),
	])
		expect(ok(value)).toBe(false);
	for (const value of ['v1,' + standard, hex]) {
		expect(ok(value, rawBody + ' ')).toBe(false);
		expect(ok(value, rawBody, String(now), 'whsec_b3RoZXI=')).toBe(false);
		expect(ok(value, rawBody, String(now), '')).toBe(false);
	}
	// The time is signed, and an old delivery is refused.
	expect(ok('v1,' + standard, rawBody, String(now - 1))).toBe(false);
	jest.spyOn(Date, 'now').mockReturnValue((now + 301) * 1000);
	expect(ok('v1,' + standard)).toBe(false);
});
it('answers the test that comes before a webhook is saved', () => {
	const body = JSON.stringify({ id, type: 'webhook.ping', data: {} });
	const { 'X-ContentStudio-Signature': value } = headersFor(body);
	expect(webhookContract.handshake(signed(value, body), secret)).toEqual({
		status: 200,
	});
	expect(webhookContract.handshake(signed(value, body), 'other')).toEqual({
		status: 401,
	});
	expect(webhookContract.handshake(signed(value), secret)).toBeNull();
});

const account = { id: '17841400000000000', platform: 'instagram' };
const post = {
	id: '61e006a89be9dd0cd07ec692',
	status: 'published',
	common: { content: { text: 'private' } },
};
const triage = {
	account,
	item: { id: 'c_1', type: 'conversation' },
	actor: { name: 'private' },
};
const postData = (event_status: string) => ({ event_status, post });
const cases: [string, string, string, object, object][] = [
	[
		'posts',
		'scheduled',
		'post.scheduled',
		postData('scheduled'),
		{ status: 'scheduled' },
	],
	[
		'posts',
		'published',
		'post.published',
		postData('partially_failed'),
		{ status: 'partially_failed', postId: post.id },
	],
	['posts', 'failed', 'post.failed', postData('failed'), { status: 'failed' }],
	[
		'posts',
		'inReview',
		'post.inreview',
		postData('in_review'),
		{ postId: post.id },
	],
	[
		'posts',
		'approved',
		'post.approved',
		{ ...postData('approved'), note: 'private' },
		{ status: 'approved' },
	],
	[
		'posts',
		'rejected',
		'post.rejected',
		{ ...postData('rejected'), note: 'private' },
		{ status: 'rejected' },
	],
	[
		'posts',
		'commented',
		'post.comment',
		{ ...postData('comment_added'), comment: { id: 'k1', comment: 'private' } },
		{ commentId: 'k1' },
	],
	[
		'inbox',
		'messageReceived',
		'inbox.message.received',
		{
			account,
			conversation: { id: 'c_1' },
			message: { id: 'm_1', text: 'private' },
		},
		{ messageId: 'm_1', conversationId: 'c_1', platform: 'instagram' },
	],
	[
		'inbox',
		'commentReceived',
		'inbox.comment.received',
		{ account, post: { id: 'p_1' }, comment: { id: 'k_2' } },
		{ postId: 'p_1', commentId: 'k_2' },
	],
	[
		'inbox',
		'reviewReceived',
		'inbox.review.received',
		{ account, review: { id: 'r_1' }, reviewer: { name: 'private' } },
		{ reviewId: 'r_1' },
	],
	['inbox', 'assigned', 'inbox.assigned', triage, { itemId: 'c_1' }],
	['inbox', 'completed', 'inbox.completed', triage, { itemId: 'c_1' }],
	['inbox', 'archived', 'inbox.archived', triage, { itemId: 'c_1' }],
	['inbox', 'noteCreated', 'inbox.note.created', triage, { itemId: 'c_1' }],
	[
		'automations',
		'bulkCompleted',
		'automation.bulk.completed',
		{ event_status: 'completed', bulk: { csv_id: 'b1', total: 40 } },
		{ bulkId: 'b1' },
	],
	['videos', 'completed', 'video.completed', { job_id: 'j1' }, { jobId: 'j1' }],
	['videos', 'failed', 'video.failed', { job_id: 'j1' }, { jobId: 'j1' }],
];
it.each(cases)(
	'gives %s.%s its IDs and no text',
	async (group, action, type, data, wanted) => {
		const before = jest.fn(async (ctx, args) => ({
			ctx,
			args,
			continue: true,
		}));
		const after = jest.fn();
		const app = createCorsair({
			plugins: [
				contentstudio({
					webhookSecret: secret,
					webhookHooks: { [group]: { [action]: { before, after } } },
				}),
			],
		});
		const name = (group + '.' + action) as keyof typeof webhookSchemas;
		const sample = {
			id,
			type,
			timestamp: '2026-10-06T09:12:44+00:00',
			data: { workspace_id: 'w1', ...data },
		};
		const body = JSON.stringify(sample);
		const { response } = await processWebhook(app, headersFor(body), body);
		expect(response).toMatchObject({ success: true });
		const result = after.mock.calls[0][1].data;
		expect(result).toMatchObject({
			event: type,
			id,
			workspaceId: 'w1',
			...wanted,
		});
		expect(JSON.stringify(result)).not.toContain('private');
		const { payload } = before.mock.calls[0]![1];
		expect(webhookSchemas[name].payload.parse(payload)).toEqual(sample);
		expect(webhookContract.eventName({ ...signed(''), rawBody: body })).toBe(
			name,
		);
		// A forged delivery reaches neither hook.
		await processWebhook(app, headersFor(body + ' '), body);
		expect(before).toHaveBeenCalledTimes(1);
		expect(after).toHaveBeenCalledTimes(1);
	},
);
it('reads the delivery of the help center too', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			contentstudio({
				webhookSecret: secret,
				webhookHooks: { posts: { published: { after } } },
			}),
		],
	});
	const body = JSON.stringify({
		id: 'evt_01H',
		event: 'post.published',
		timestamp: '2026-10-04T16:30:00Z',
		workspace_id: 'workspace_123',
		post: { id: 'post_123', status: 'published', content: 'private' },
	});
	const value = createHmac('sha256', secret).update(body).digest('hex');
	const { response } = await processWebhook(
		app,
		{ 'X-ContentStudio-Signature': value },
		body,
	);
	expect(response).toMatchObject({ success: true });
	expect(after.mock.calls[0][1].data).toEqual({
		event: 'post.published',
		id: 'evt_01H',
		at: '2026-10-04T16:30:00Z',
		workspaceId: 'workspace_123',
		postId: 'post_123',
		status: 'published',
	});
	expect(
		webhookContract.eventName(signed('', '{"id":"1","type":"post.unknown"}')),
	).toBeNull();
	expect(webhookContract.eventName(signed('', 'not json'))).toBeNull();
});

describe('setting itself up', () => {
	const target = 'https://hub.example.org/in/1';
	const mark =
		'@' + createHash('sha256').update(target).digest('hex').slice(0, 16);
	const row = (id: string, url = target) => ({
		id,
		url,
		event_types: [],
		status: 'enabled',
	});
	const ctx = { key: 'mock-access' };
	const ask = { target, secret: 'hub-secret', resource: '' };
	const vendor = (
		rows: ReturnType<typeof row>[],
		workspaces = [{ id: 'w1' }],
		types = ['post.published', 'post.new'],
		stuck: string[] = [],
	) => {
		const seen: string[] = [];
		let next = 900;
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
			const { pathname, searchParams } = new URL(String(url));
			const path = pathname.replace('/api/v1/workspaces', '');
			if (init?.method !== 'GET') seen.push(init?.method + ' ' + path);
			if (path === '') {
				const size = Number(searchParams.get('per_page') ?? 10);
				const page = Number(searchParams.get('page') ?? 1);
				return Response.json({
					status: true,
					data: workspaces.slice((page - 1) * size, page * size),
					last_page: Math.max(1, Math.ceil(workspaces.length / size)),
				});
			}
			if (path.startsWith('/locked'))
				return Response.json(
					{ status: false, error_code: 'WORKSPACE_LOCKED' },
					{ status: 403 },
				);
			if (path === '/w1/webhooks/event-types')
				return Response.json({
					status: true,
					data: types.map((value) => ({ value })),
				});
			if (init?.method === 'DELETE') {
				const at = rows.findIndex((r) => path === '/w1/webhooks/' + r.id);
				if (at < 0) return Response.json({ status: false }, { status: 404 });
				if (stuck.includes(rows[at]!.id))
					return Response.json({ status: false }, { status: 500 });
				rows.splice(at, 1);
				return Response.json({ status: true, data: null });
			}
			if (init?.method === 'GET')
				return Response.json({ status: true, data: rows });
			if (path.endsWith('/rotate-secret'))
				return Response.json({
					status: true,
					data: { ...rows[0], secret: 'whsec_bmV3' },
				});
			if (init?.method === 'PUT') {
				expect(JSON.parse(String(init.body))).toEqual({
					event_types: ['post.published'],
					status: 'enabled',
				});
				return Response.json({ status: true, data: rows[0] });
			}
			// Hub's secret goes out in the form ContentStudio wants.
			expect(JSON.parse(String(init?.body))).toEqual({
				name: 'Corsair',
				url: target,
				event_types: ['post.published'],
				secret: 'whsec_' + Buffer.from('hub-secret').toString('base64'),
			});
			rows.push(row(String(++next)));
			return Response.json(
				{ status: true, data: rows.at(-1) },
				{ status: 201 },
			);
		});
		return seen;
	};

	it('makes one webhook for the events ContentStudio offers, and leaves others alone', async () => {
		const seen = vendor([row('1', 'https://other.example.org')]);
		expect(await webhookContract.subscribe(ctx, ask)).toEqual({
			vendorId: '901' + mark,
		});
		expect(seen).toEqual(['POST /w1/webhooks']);
	});
	it('keeps its own working and gives it the events and a new secret', async () => {
		const seen = vendor([row('1'), row('2')]);
		expect(await webhookContract.subscribe(ctx, ask)).toEqual({
			vendorId: '1' + mark,
			secret: 'whsec_bmV3',
		});
		expect(seen).toEqual([
			'PUT /w1/webhooks/1',
			'POST /w1/webhooks/1/rotate-secret',
			'DELETE /w1/webhooks/2',
		]);
	});
	it('needs a free place only for a new one, and never removes one to get it', async () => {
		const others = ['1', '2', '3', '4'].map((v) =>
			row(v, 'https://other.example.org/' + v),
		);
		const seen = vendor([...others, row('5')]);
		await webhookContract.subscribe(ctx, ask);
		expect(seen).toEqual([
			'PUT /w1/webhooks/5',
			'POST /w1/webhooks/5/rotate-secret',
		]);
		const full = vendor([...others, row('6', 'https://other.example.org/6')]);
		await expect(webhookContract.subscribe(ctx, ask)).rejects.toMatchObject({
			code: 'limit',
		});
		expect(full).toEqual([]);
	});
	it('takes a webhook that vanishes during the removal for removed', async () => {
		const rows = [row('1')];
		const seen = vendor(rows);
		const answer = jest.mocked(globalThis.fetch).getMockImplementation()!;
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
			if (init?.method === 'DELETE') rows.length = 0;
			return answer(url, init);
		});
		await webhookContract.unsubscribe(ctx, {
			vendorId: '1' + mark,
			resource: '',
		});
		expect(seen).toEqual(['DELETE /w1/webhooks/1']);
	});
	it('passes over a workspace that is locked', async () => {
		const seen = vendor([], [{ id: 'locked' }, { id: 'w1' }]);
		await webhookContract.subscribe(ctx, ask);
		expect(seen).toEqual(['POST /w1/webhooks']);
		vendor([], [{ id: 'locked' }]);
		await expect(webhookContract.subscribe(ctx, ask)).rejects.toMatchObject({
			status: 403,
		});
	});
	it('goes on through every page of workspaces until one works', async () => {
		const locked = (count: number) =>
			Array.from({ length: count }, (_, i) => ({ id: 'locked' + i }));
		for (const count of [10, 100, 250]) {
			const rows: ReturnType<typeof row>[] = [];
			const seen = vendor(rows, [...locked(count), { id: 'w1' }]);
			const { vendorId } = await webhookContract.subscribe(ctx, ask);
			await webhookContract.unsubscribe(ctx, { vendorId, resource: '' });
			expect(seen).toEqual(['POST /w1/webhooks', 'DELETE /w1/webhooks/901']);
		}
		vendor([], locked(101));
		await expect(webhookContract.subscribe(ctx, ask)).rejects.toMatchObject({
			status: 403,
		});
	});
	it('removes later what it could not remove at once', async () => {
		const rows = [row('1'), row('2'), row('3')];
		const stuck = ['2'];
		vendor(rows, undefined, undefined, stuck);
		const { vendorId } = await webhookContract.subscribe(ctx, ask);
		expect(rows.map((r) => r.id)).toEqual(['1', '2']);
		stuck.pop();
		rows.push(row('newer'));
		await webhookContract.unsubscribe(ctx, { vendorId, resource: '' });
		expect(rows.map((r) => r.id)).toEqual(['newer']);
	});
	it('says so when ContentStudio offers none of its events', async () => {
		const seen = vendor([], [{ id: 'w1' }], ['post.new']);
		await expect(webhookContract.subscribe(ctx, ask)).rejects.toMatchObject({
			code: 'not_supported',
		});
		expect(seen).toEqual([]);
	});
	it('leaves the newer webhook on the same address alone', async () => {
		const seen = vendor([row('2')]);
		await webhookContract.unsubscribe(ctx, {
			vendorId: '1' + mark,
			resource: '',
		});
		expect(seen).toEqual([]);
	});
	it('says so when the account has no workspace', async () => {
		vendor([], []);
		await expect(webhookContract.subscribe(ctx, ask)).rejects.toMatchObject({
			code: 'not_supported',
		});
	});
	it('removes only what is on its address, also when it is gone already', async () => {
		const seen = vendor([row('1'), row('2', 'https://other.example.org')]);
		const mine = { vendorId: '1' + mark, resource: '' };
		await webhookContract.unsubscribe(ctx, mine);
		await webhookContract.unsubscribe(ctx, mine);
		expect(seen).toEqual(['DELETE /w1/webhooks/1']);
	});
});
