import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { socialfetch } from './index';
import { mockFetch } from './test-support';
import { socialfetchWebhookSchemas, webhookContract } from './webhooks';

const secret = 'sfwh_test_secret';
const client = createCorsair({
	plugins: [socialfetch({ webhookSecret: secret })],
});
const now = () => Math.floor(Date.now() / 1000);
/** Signed as https://www.socialfetch.dev/docs/monitors/webhooks says. */
const sign = (body: string, at: number | string = now(), key = secret) =>
	createHmac('sha256', key).update(`${at}.${body}`).digest('hex');

function delivery(event: object, options: { at?: number; key?: string } = {}) {
	const rawBody = JSON.stringify(event);
	const at = options.at ?? now();
	return {
		rawBody,
		url: 'https://hub.example.com/webhooks/socialfetch',
		query: {},
		headers: {
			'user-agent': 'SocialFetch-Webhooks/1.0',
			'content-type': 'application/json',
			'socialfetch-event-id': 'evt_1',
			'socialfetch-signature': `t=${at},v1=${sign(rawBody, at, options.key)}`,
			'socialfetch-delivery-id': 'whd_attempt_evt_1_1',
		},
	};
}

const envelope = {
	id: 'evt_49d2ec1f',
	apiVersion: '2026-08-01',
	createdAt: '2026-10-21T12:11:53.009Z',
};
const monitor = {
	monitor: { id: 'mon_e4f81f1b', name: 'News tweets' },
	source: {
		operationId: 'twitter.search.list',
		params: { query: 'from:Reuters', section: 'latest' },
	},
	billing: { creditsCharged: 1 },
};
const savedQuery = {
	summary: '"Lumora Foods complaints" matched 3 new posts',
	url: 'https://app.socialfetch.dev/tools/listening/saved/sq_1',
	savedQuery: { id: 'sq_1', name: 'Lumora Foods complaints' },
};
const post = {
	key: 'twitter:1854',
	platform: 'twitter',
	url: 'https://x.com/a/status/1854',
	text: 'A post',
};
const day = {
	from: '2026-11-06T18:00:41.000Z',
	to: '2026-11-07T18:00:41.000Z',
};
const ads = {
	summary: 'Gymshark launched 12 new ads on Meta',
	url: 'https://app.socialfetch.dev/tools/ad-tracker/competitors/adc_1',
	competitor: { id: 'adc_1', name: 'Gymshark', website: null },
	library: 'meta',
	libraryName: 'Meta',
	count: 12,
	truncated: true,
	ads: [{ id: 'ada_1', headline: 'New season, new PBs', stoppedAt: null }],
};

// The documented payloads, shortened.
const events: [type: string, action: string, rest: object][] = [
	[
		'twitter.search.list.new_items',
		'monitors.newItems',
		{ ...monitor, data: { items: [post], count: 1, truncated: false } },
	],
	[
		'monitor.status_changed',
		'monitors.statusChanged',
		{
			...monitor,
			data: { from: 'active', to: 'exhausted', reason: 'insufficient_credits' },
			billing: { creditsCharged: 0 },
		},
	],
	[
		'saved_query.matches',
		'savedQueries.matches',
		{
			data: {
				...savedQuery,
				run: { id: 'sqr_1', creditsCharged: 9 },
				count: 3,
				attention: { needsReply: 1, risk: 0 },
				lookBack: false,
				matches: [post],
				truncated: false,
			},
		},
	],
	[
		'saved_query.spike',
		'savedQueries.spike',
		{
			data: {
				...savedQuery,
				kind: 'posts',
				count24h: 64,
				baseline: 12,
				window: day,
				topMatches: [post],
				heldBack: 0,
			},
		},
	],
	[
		'saved_query.threshold',
		'savedQueries.threshold',
		{
			data: {
				...savedQuery,
				threshold: { posts: 50, window: 'hour' },
				count: 63,
				window: day,
				topMatches: [post],
			},
		},
	],
	[
		'saved_query.briefing',
		'savedQueries.briefing',
		{
			data: {
				...savedQuery,
				headline: '142 posts in the week',
				cadence: 'weekly',
				period: day,
				count: 142,
				previousCount: null,
				changePercent: null,
				topPosts: [post],
				spikes: [],
			},
		},
	],
	[
		'saved_query.view',
		'savedQueries.view',
		{
			data: {
				...savedQuery,
				kind: 'view',
				view: { id: 'sqv_1', name: 'Complaints on Reddit' },
				run: { id: 'sqr_1' },
				count: 2,
				matches: [post],
				truncated: false,
			},
		},
	],
	[
		'job.completed',
		'jobs.completed',
		{ data: { job: { id: 'job_1', status: 'completed', itemCount: 3 } } },
	],
	['ad_tracker.ads.launched', 'adTracker.adsLaunched', { data: ads }],
	['ad_tracker.ads.stopped', 'adTracker.adsStopped', { data: ads }],
	[
		'ad_tracker.brief.ready',
		'adTracker.briefReady',
		{
			data: {
				summary: 'The brief is ready',
				url: 'https://app.socialfetch.dev/a',
				brief: { periodStart: '2026-10-01', adsConsidered: 40, pointCount: 5 },
			},
		},
	],
	[
		'ad_tracker.digest.weekly',
		'adTracker.weeklyDigest',
		{
			data: {
				summary: '3 launches',
				url: 'https://app.socialfetch.dev/a',
				periodStart: '2026-10-05',
				periodEnd: '2026-10-12',
				totals: { newAdCount: 3, stoppedAdCount: 1 },
				competitors: [{ id: 'adc_1' }],
				more: 0,
			},
		},
	],
	[
		'webhook_endpoint.test',
		'webhookEndpoints.test',
		{ sample: true, data: { sample: true } },
	],
];

it('tests every event it offers', () => {
	expect(events.map(([, action]) => action).sort()).toEqual(
		Object.keys(socialfetchWebhookSchemas).sort(),
	);
});

it.each(events)(
	'accepts a signed %s as %s, whole',
	async (type, action, rest) => {
		const event = { ...envelope, type, ...rest };
		const request = delivery(event);
		expect(webhookContract.verify(request, secret)).toBe(true);
		expect(webhookContract.eventName(request)).toBe(action);
		const [group = '', name = ''] = action.split('.');
		const after = jest.fn();
		const hooked = createCorsair({
			plugins: [
				socialfetch({
					webhookSecret: secret,
					webhookHooks: { [group]: { [name]: { after } } },
				}),
			],
		});
		const result = await processWebhook(
			hooked,
			request.headers,
			request.rawBody,
		);
		expect(result).toMatchObject({
			plugin: 'socialfetch',
			action,
			response: { success: true },
		});
		// What a hook, and so a workflow, is given.
		expect(after.mock.calls[0]?.[1]).toMatchObject({
			success: true,
			data: event,
		});
	},
);

describe('signatures', () => {
	const event = {
		...envelope,
		type: 'monitor.status_changed',
		...monitor,
		data: { from: 'active', to: 'paused', reason: 'user_paused' },
	};

	it('accepts either secret for a day after a rotation', () => {
		const request = delivery(event, { key: 'sfwh_new' });
		const at = now();
		request.headers['socialfetch-signature'] =
			`t=${at},v1=${sign(request.rawBody, at, 'sfwh_new')},v1=${sign(request.rawBody, at)}`;
		expect(webhookContract.verify(request, secret)).toBe(true);
		expect(webhookContract.verify(request, 'sfwh_new')).toBe(true);
		expect(webhookContract.verify(request, 'sfwh_other')).toBe(false);
	});

	it('refuses a changed body, another secret, an old request and no secret', () => {
		const request = delivery(event);
		expect(
			webhookContract.verify(
				{ ...request, rawBody: request.rawBody.replace('paused', 'broken') },
				secret,
			),
		).toBe(false);
		expect(
			webhookContract.verify(delivery(event, { key: 'sfwh_x' }), secret),
		).toBe(false);
		expect(
			webhookContract.verify(delivery(event, { at: now() - 301 }), secret),
		).toBe(false);
		expect(
			webhookContract.verify(delivery(event, { at: now() + 400 }), secret),
		).toBe(false);
		expect(webhookContract.verify(request, ' ')).toBe(false);
	});

	it.each(['', 't=1', 'v1=abc', 't=soon,v1=abc', `t=${now()},v1=zz`])(
		'refuses the header %j',
		(signature) => {
			const request = delivery(event);
			request.headers['socialfetch-signature'] = signature;
			expect(webhookContract.verify(request, secret)).toBe(false);
		},
	);

	it('answers 401 to a forged delivery', async () => {
		const request = delivery(event, { key: 'sfwh_forged' });
		const result = await processWebhook(
			client,
			request.headers,
			request.rawBody,
		);
		expect(result.response).toMatchObject({ success: false });
		expect(JSON.stringify(result.response)).toContain('signature');
	});

	it("leaves other apps' events and unknown types alone", () => {
		expect(
			webhookContract.eventName(delivery({ ...event, type: 'invoice.paid' })),
		).toBeNull();
		expect(
			webhookContract.eventName({ ...delivery(event), rawBody: 'not json' }),
		).toBeNull();
	});
});

describe('subscribing', () => {
	const target = 'https://hub.example.com/webhooks/socialfetch/1';
	const ctx = { key: 'sfk_test' };
	const ask = { target, secret: 'hub-made', resource: 'account' };
	const meta = { requestId: 'req_1', creditsCharged: 0 };
	let http: ReturnType<typeof mockFetch>;
	beforeEach(() => {
		http = mockFetch();
	});
	afterEach(() => jest.restoreAllMocks());
	const made = () =>
		http.calls.map(
			({ url, init }) => `${init.method} ${new URL(url).pathname}`,
		);

	it('makes an endpoint and returns the secret Social Fetch shows once', async () => {
		http.reply(200, { data: { endpoints: [] }, meta });
		http.reply(201, { data: { id: 'whe_1', secret: 'sfwh_1' }, meta });
		expect(await webhookContract.subscribe?.(ctx, ask)).toEqual({
			vendorId: 'whe_1',
			secret: 'sfwh_1',
		});
		expect(JSON.parse(String(http.calls[1]?.init.body))).toEqual({
			kind: 'http',
			url: target,
			description: 'Corsair',
		});
	});

	it('takes over an endpoint a lost answer left, with a new secret', async () => {
		http.reply(200, {
			data: { endpoints: [{ id: 'whe_9', url: target, status: 'active' }] },
			meta,
		});
		http.reply(200, { data: { secret: 'sfwh_9' }, meta });
		expect(await webhookContract.subscribe?.(ctx, ask)).toEqual({
			vendorId: 'whe_9',
			secret: 'sfwh_9',
		});
		expect(made()).toEqual([
			'GET /v1/webhook-endpoints',
			'POST /v1/webhook-endpoints/whe_9/rotate-secret',
		]);
	});

	it('renews by switching its own endpoint back on, keeping the secret', async () => {
		http.reply(200, {
			data: { id: 'whe_1', url: target, status: 'disabled' },
			meta,
		});
		http.reply(200, {
			data: { id: 'whe_1', url: target, status: 'active' },
			meta,
		});
		expect(
			await webhookContract.subscribe?.(ctx, {
				...ask,
				current: { vendorId: 'whe_1' },
			}),
		).toEqual({ vendorId: 'whe_1' });
		expect(made()).toEqual([
			'GET /v1/webhook-endpoints/whe_1',
			'PATCH /v1/webhook-endpoints/whe_1',
		]);
	});

	it.each([{}, { data: { id: 'whe_1', status: 'disabled' } }])(
		'does not call it armed when switching on answers %j',
		async (answer) => {
			http.reply(200, {
				data: { id: 'whe_1', url: target, status: 'disabled' },
				meta,
			});
			http.reply(200, answer);
			await expect(
				webhookContract.subscribe?.(ctx, {
					...ask,
					current: { vendorId: 'whe_1' },
				}),
			).rejects.toThrow('Social Fetch did not');
		},
	);

	it('makes a new one when the old one was deleted', async () => {
		http.reply(404, { error: { code: 'not_found', message: 'Not found.' } });
		http.reply(200, { data: { endpoints: [] }, meta });
		http.reply(201, { data: { id: 'whe_2', secret: 'sfwh_2' }, meta });
		expect(
			await webhookContract.subscribe?.(ctx, {
				...ask,
				current: { vendorId: 'whe_1' },
			}),
		).toEqual({ vendorId: 'whe_2', secret: 'sfwh_2' });
	});

	it('never puts a secret in an error', async () => {
		http.reply(200, { data: { endpoints: [] }, meta });
		http.reply(201, { data: { secret: 'sfwh_hidden' }, meta });
		const failed = webhookContract.subscribe?.(ctx, ask);
		await expect(failed).rejects.toThrow('did not return the new webhook');
		await expect(failed).rejects.not.toThrow('sfwh_hidden');
	});

	it('removes it, and treats one already gone as removed', async () => {
		const gone = { vendorId: 'whe_1', resource: 'account' };
		http.reply(200, { data: { deleted: true }, meta });
		await webhookContract.unsubscribe?.(ctx, gone);
		http.reply(404, { error: { code: 'not_found', message: 'Not found.' } });
		await webhookContract.unsubscribe?.(ctx, gone);
		http.reply(200, {});
		await expect(webhookContract.unsubscribe?.(ctx, gone)).rejects.toThrow(
			'was removed',
		);
		http.reply(500, { error: { code: 'internal_error', message: 'No.' } });
		await expect(webhookContract.unsubscribe?.(ctx, gone)).rejects.toThrow(
			'internal_error',
		);
	});
});
