import { readFileSync } from 'node:fs';
import type { ApiError } from 'corsair/http';
import type { z } from 'zod';
import {
	endpointMeta,
	endpointSchemas,
	endpoints as endpointTree,
} from './endpoints';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import { errorHandlers } from './error-handlers';

// auth.ts has tests of its own.
jest.mock('./auth', () => ({
	accessToken: async () => 'mock-access',
	forget: () => undefined,
}));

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
	auth?: 'none' | 'loyalty';
	accept?: string;
	/** What the operation looks up before its change. */
	before?: { method: string; url: string; response: Value }[];
};
const load = (file: string) =>
	JSON.parse(readFileSync(__dirname + '/' + file, 'utf8'));
const cases: Case[] = load('wire.json');
const examples: { requests: [string, Json][]; replies: [string, Value][] } =
	load('examples.json');
const key = JSON.stringify({
	secret: 'secret',
	storeId: 's1b2c3d4',
	loyaltyGuid: 'guid',
	loyaltyKey: 'loyal',
});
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
		c.accept
			? new Response(String(c.response))
			: reply(c.response, c.status ? { status: c.status } : undefined),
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
	expect([
		headers.get('X-Yotpo-Token'),
		headers.get('X-GUID'),
		headers.get('X-API-KEY'),
	]).toEqual(
		c.auth === 'loyalty'
			? [null, 'guid', 'loyal']
			: [c.auth ? null : 'mock-access', null, null],
	);
	expect(headers.get('Authorization')).toBeNull();
	expect(headers.get('Accept')).toBe(c.accept ?? 'application/json');
	expect(headers.get('Content-Type')).toBe(
		c.method === 'GET' || byId[c.id]!.form || byId[c.id]!.files
			? null
			: byId[c.id]!.urlencoded
				? 'application/x-www-form-urlencoded'
				: 'application/json',
	);
	for (const [name, value] of Object.entries(c.headers ?? {}))
		expect(headers.get(name)).toBe(value);
	const sent =
		init?.body instanceof FormData
			? Object.fromEntries(init.body)
			: byId[c.id]!.urlencoded
				? Object.fromEntries(new URLSearchParams(String(init?.body)))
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
it('refuses an unknown field without repeating its name', async () => {
	const spy = mock();
	const c = byRisk('read');
	const error = await call(c.id, { ...c.args, AliceSmith: 1 }).catch((e) => e);
	expect(error.message).toContain('Invalid Yotpo ' + c.id);
	expect(error.message).toContain('a field that this does not know');
	expect(error.message).not.toContain('AliceSmith');
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ error: { code: 'limit_reached', message: 'private' } },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('limit_reached');
	expect(error.message).not.toContain('private');
	// Our own sentence, for callers that show the body.
	const { message } = error.body as { message: string };
	expect(message).toContain('Rate limit reached');
	expect(error.message).toBe('Yotpo ' + c.id + ' failed with 429. ' + message);
	expect(await errorHandlers.RATE_LIMIT.handler(error)).toMatchObject({
		maxRetries: 3,
		headersRetryAfterMs: 4000,
	});
});
it('takes a missing scope for a permission and does not send the change again', async () => {
	const c = byRisk('destructive');
	const spy = mock().mockResolvedValueOnce(
		Response.json({ error: 'insufficient_scope' }, { status: 401 }),
	);
	const refresh = jest.fn(async () => 'fresh');
	const error = await call(c.id, c.args, { key, _refreshAuth: refresh }).catch(
		(e) => e,
	);
	expect(error).toMatchObject({ status: 403 });
	expect(error.message).not.toContain('Reconnect');
	expect(refresh).not.toHaveBeenCalled();
	expect(spy).toHaveBeenCalledTimes(1);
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
	const check = cases.find((c) => c.id === 'products.list')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockImplementation(
			async () => new Response('unauthorized', { status: 401 }),
		);
	for (let i = 0; i < 2; i++)
		await expect(call(check.id, check.args)).rejects.toThrow(
			'Invalid or empty',
		);
	expect(await refusal(check)).toMatchObject({ status: 401 });
});
it('never reports a finished change as failed', async () => {
	const change = cases.find(
		(c) =>
			byId[c.id]!.riskLevel !== 'read' &&
			!byId[c.id]!.empty &&
			!byId[c.id]!.says &&
			!c.before,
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
		expect(message).toContain('Yotpo accepted ' + change.id);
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
			'{"success":"false"}',
			'"Failed"',
			'{"status":"error","message":"private"}',
		];
		words.push('"FAILED"', '{"approved":false}', '{"error_message":"private"}');
		if (empty) words.push('false', '0', '["x"]');
		else if (!mayBeEmpty) words.push('{}', '[]', '{"id":0}');
		// The same inside the frame that the documented reply comes in.
		// What stands under errors is a refusal of its own kind.
		for (const [frame, inside] of Object.entries(c.response ?? {}))
			if (frame !== 'errors' && inside && typeof inside === 'object')
				for (const word of [
					...(mayBeEmpty ? [] : [{}]),
					...['Failed', { message: 'Not saved' }, { status: 'rejected' }],
				])
					words.push(JSON.stringify({ [frame]: word }));
		for (const body of words) {
			answer(c, new Response(body));
			const { message } = await refusal(c);
			expect(message).toContain(c.id);
			// Some refusals have a sentence of their own.
			const { fails } = byId[c.id]!;
			if (!fails || !message.includes(fails.say))
				expect(message).toContain('Check the outcome before retrying');
			expect(message).not.toContain('private');
		}
	}
});
it('keeps a saved record whose own status is a failure', async () => {
	const saved = cases.filter(
		(c) => byId[c.id]!.tells && !Array.isArray(c.response),
	);
	expect(saved.length).toBeGreaterThan(0);
	for (const c of saved) {
		// Every reply here is an object, which the filter above can't tell TypeScript.
		const { status: _, ...record } = c.response as Json;
		answer(c, Response.json({ ...record, state: 'failed' }));
		await expect(call(c.id, c.args)).resolves.toBeTruthy();
	}
});

// Each of these publishes, shares, or replaces or removes something saved.
it.each([
	'products.create',
	'products.update',
	'variants.create',
	'variants.update',
	'collections.create',
	'orders.create',
	'orders.update',
	'orders.record',
	'fulfillments.create',
	'fulfillments.update',
	'customers.save',
	'reviews.create',
	'reviews.addImages',
	'reviews.addMetadata',
	'reviews.updateMetadata',
	'reviews.setIncentivized',
	'questions.create',
	'questions.createAndEmail',
	'questions.answer',
	'media.importImages',
	'media.importVideos',
	'coupons.upload',
	'coupons.deleteAll',
	'emails.unsubscribe',
	'emails.resubscribe',
	'privacy.emailShopperData',
	'privacy.eraseShopper',
	'webhookTargets.create',
	'webhookTargets.update',
	'webhookTargets.delete',
	'webhookFilters.update',
	'webhookFilters.delete',
	'webhookSubscriptions.create',
	'webhookSubscriptions.update',
	'webhookSubscriptions.delete',
	'loyaltyCustomers.save',
	'loyaltyCustomers.deleteAnniversary',
	'loyaltyPoints.adjust',
	'loyaltyPoints.recordAction',
	'loyaltyPoints.endActionTier',
	'loyaltyOrders.create',
	'loyaltyOrders.refund',
	'loyaltyRewards.uploadCodes',
	'loyaltyRewards.redeem',
	'loyaltyRewards.approveCancellation',
	'loyaltyRewards.markUsed',
	'loyaltyTiers.assign',
	'referrals.sendInvites',
	'loyaltyPrivacy.emailShopperData',
	'loyaltyPrivacy.anonymizeShopper',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'orders.create',
		{
			body: {
				order: {
					external_id: '1',
					order_date: '2027-01-04',
					customer: {},
					line_items: [],
				},
			},
		},
		'body.order.order_date',
	],
	[
		'media.listForProduct',
		{ product_id: '1', from_date: '2022-01-01T00:00:00+05:60' },
		'from_date',
	],
	[
		'media.listForProduct',
		{ product_id: '1', from_date: '2022-01-01T00:00:00+25:00' },
		'from_date',
	],
	['products.list', { external_ids: ['1'], limit: 5 }, 'limit'],
	['orders.list', { order_date_min: '2027-01-04' }, 'order_date_min'],
	['products.update', { yotpo_product_id: 1, body: {} }, 'body.product'],
	[
		'customers.save',
		{ body: { customer: { phone_number: '+15550100' } } },
		'body.customer.email',
	],
	[
		'reviews.create',
		{
			body: {
				sku: '1',
				product_title: 'a',
				display_name: 'a',
				email: 'sam@example.org',
				review_content: 'a',
				review_title: 'a',
				review_score: 5,
				signature: 'x',
			},
		},
		'body',
	],
	['reviews.addMetadata', { review_id: 1, body: {} }, 'body'],
	[
		'questions.create',
		{
			body: {
				appkey: 'other',
				sku: '1',
				product_title: 'a',
				product_url: 'https://example.org',
				display_name: 'a',
				email: 'sam@example.org',
				review_content: 'a',
			},
		},
		'body',
	],
	[
		'questions.answer',
		{ question_id: 1, body: { answer: { content: 'a' } } },
		'body.answer.public',
	],
	[
		'privacy.eraseShopper',
		{ body: { email: ['sam@example.org'], all_stores: false } },
		'body.unpublish',
	],
	[
		'privacy.eraseShopper',
		{ body: { email: ['sam@example.org'], unpublish: false } },
		'body.all_stores',
	],
	[
		'privacy.eraseShopper',
		{ body: { email: [], all_stores: false, unpublish: false } },
		'body.email',
	],
	['emails.unsubscribe', { body: { email_list: {} } }, 'body.email_list'],
	[
		'emails.unsubscribe',
		{ body: { email_list: { '1': ['s***@example.org'] } } },
		'body.email_list.*.0',
	],
	[
		'coupons.deleteAll',
		{ body: { coupon_action: 'all' } },
		'body.coupon_action',
	],
	[
		'loyaltyPoints.adjust',
		{
			body: {
				customer_email: 'sam@example.org',
				point_adjustment_amount: 0,
				apply_adjustment_to_points_earned: true,
				visible_to_customer: true,
			},
		},
		'body.point_adjustment_amount',
	],
	[
		'loyaltyPoints.adjust',
		{
			body: {
				customer_email: 'sam@example.org',
				point_adjustment_amount: 5,
				visible_to_customer: true,
			},
		},
		'body.apply_adjustment_to_points_earned',
	],
	[
		'loyaltyPoints.endActionTier',
		{ body: { type: 'EnterHighestTier' } },
		'body.customer_email',
	],
	[
		'loyaltyOrders.refund',
		{ body: { id: 'r1', order_id: '1', total_amount_cents: 0 } },
		'body.total_amount_cents',
	],
	[
		'loyaltyOrders.create',
		{
			body: {
				customer_email: 'sam@example.org',
				total_amount_cents: 100,
				currency_code: 'USD',
				order_id: '1',
				customer: { opted_in: true },
			},
		},
		'body.customer.tags',
	],
	[
		'loyaltyRewards.redeem',
		{ body: { redemption_option_id: 1 } },
		'body.customer_email',
	],
	[
		'loyaltyOrders.refund',
		{ body: { order_id: '1', total_amount_cents: 100 } },
		'body.id',
	],
	[
		'loyaltyOrders.create',
		{
			body: {
				customer_email: 'sam@example.org',
				total_amount_cents: -1,
				currency_code: 'USD',
				order_id: '1',
			},
		},
		'body.total_amount_cents',
	],
	[
		'loyaltyOrders.create',
		{
			body: {
				customer_email: 'sam@example.org',
				total_amount_cents: 1,
				currency_code: 'USD',
				order_id: '1',
				customer: { tags: '', opted_in_at: '2022-01-01T99:99' },
			},
		},
		'body.customer.opted_in_at',
	],
	[
		'loyaltyCustomers.save',
		{ body: { email: 'sam@example.org' } },
		'body.opted_in',
	],
	[
		'loyaltyCustomers.save',
		{ body: { email: '***', opted_in: true } },
		'body.email',
	],
	[
		'referrals.sendInvites',
		{ body: { email: 'sam@example.org', emails: [] } },
		'body.emails',
	],
	[
		'referrals.sendInvites',
		{
			body: {
				email: 'sam@example.org',
				emails: [
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
					'a@example.org',
				],
			},
		},
		'body.emails',
	],
	[
		'referrals.sendInvites',
		{ body: { email: 'sam@example.org', emails: [''] } },
		'body.emails.0',
	],
	[
		'reviews.create',
		{
			body: {
				sku: '1',
				product_title: 'a',
				display_name: 'a',
				email: 'sam@example.org',
				review_content: 'a',
				review_title: 'a',
				review_score: -7,
			},
		},
		'body.review_score',
	],
	[
		'loyaltyRewards.markUsed',
		{ body: { id: 1, code: 'A', customer_id: 1 } },
		'body.delete_code',
	],
	[
		'loyaltyPrivacy.anonymizeShopper',
		{ body: { email: 'sam@example.org' } },
		'body.all_stores',
	],
	[
		'referrals.sendInvites',
		{ body: { emails: ['a@example.org'] } },
		'body.email',
	],
	['loyaltyCustomers.get', { with_history: true }, 'customer_email'],
	[
		'webhookSubscriptions.create',
		{ body: { webhook_subscription: { target_id: 1, filter_id: 1 } } },
		'body.webhook_subscription.active',
	],
	[
		'storefront.listGalleryMedia',
		{ widgetInstanceId: '1', size: 1, offset: 0 },
		'source_album_id',
	],
])('%s refuses %j', async (id, args, place) => {
	const spy = mock();
	await expect(call(id, args)).rejects.toThrow('input at ' + place + '.');
	expect(spy).not.toHaveBeenCalled();
});

it('takes a blank answer where the reply says nothing', async () => {
	const change = cases.find((c) => byId[c.id]!.empty && !c.before)!;
	for (const body of ['', ' ', '{}', 'true', 'null']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect(await call(change.id, change.args)).toBeNull();
	}
	for (const body of [
		'false',
		'0',
		'"Failed"',
		'{"id":1}',
		'{"status":"rejected"}',
	]) {
		mock().mockResolvedValueOnce(new Response(body));
		expect((await refusal(change)).message).toContain(
			'in a way it does not document. Check the outcome before retrying',
		);
	}
	for (const body of ['<html>', '{"id":']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect((await refusal(change)).message).toContain(
			'accepted ' + change.id + ", but its reply couldn't be read",
		);
	}
	mock().mockResolvedValueOnce(
		Response.json({ error: { message: 'private' } }),
	);
	const { message } = await refusal(change);
	expect(message).toContain(change.id + ' failed with 400');
	expect(message).not.toContain('private');
});

it.each([
	[
		{
			error: 'NO_LEGITIMATE_EMAILS',
			details: [{ email: 'private', reason: 'SELF_REFERRAL' }],
		},
		"None of these addresses can be invited: the customer's own, or people who bought before",
	],
	[
		{ error: 'NO_REFERRER_FOUND' },
		'The customer is not in the loyalty program',
	],
	[
		{ errors: [{ message: 'product already exists' }] },
		'It exists already and was not changed',
	],
	[
		{ error: 'merchant not found' },
		'The Loyalty GUID or the Loyalty API key was not accepted',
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
it('does not take a redemption without a coupon for done', async () => {
	const redeem = (more: Json) =>
		call('loyaltyRewards.redeem', {
			body: {
				customer_email: 'sam@example.org',
				redemption_option_id: 12,
				...more,
			},
		});
	for (const body of [
		{ id: 1, approved: false, reward_text: 'Pending' },
		{ id: 1, approved: false, code: 'A1' },
		{ id: 1, approved: true, code: 'Pending' },
		{ approved: false },
	]) {
		mock().mockResolvedValueOnce(Response.json(body));
		const error = await redeem({}).catch((e) => e);
		expect(error.message).toContain('No coupon was issued');
		expect(error.message).toContain('do not redeem again');
		if (body.id) expect(error.message).toContain('Its ID is 1.');
		// With a 4xx the SDK would give the approval back for a second try.
		expect(error.status).toBeUndefined();
	}
	mock().mockResolvedValueOnce(
		Response.json({ id: 1, approved: true, code: 'A1B2', token: 'private' }),
	);
	expect(await redeem({})).toEqual({ id: 1, approved: true, code: 'A1B2' });
	const spy = mock().mockClear();
	await expect(redeem({ customer_id: '7' })).rejects.toThrow(
		'body.customer_email',
	);
	await expect(redeem({ points_to_redeem: 0 })).rejects.toThrow(
		'body.points_to_redeem',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('takes a coupon made of digits for a coupon, not for a status', async () => {
	for (const code of ['123456', '404', '500']) {
		mock().mockResolvedValueOnce(
			Response.json({ id: 1, approved: true, code, reward_text: code }),
		);
		expect(
			await call('loyaltyRewards.redeem', {
				body: { customer_email: 'sam@example.org', redemption_option_id: 12 },
			}),
		).toMatchObject({ code });
	}
});
it('finds a customer by email or by ID', async () => {
	const spy = mock().mockImplementation(async () =>
		Response.json({ id: 1, type: 'CustomAction', merchant_id: 1 }),
	);
	const tries: [string, Json][] = [
		[
			'loyaltyPoints.adjust',
			{
				point_adjustment_amount: 5,
				apply_adjustment_to_points_earned: true,
				visible_to_customer: true,
			},
		],
		[
			'loyaltyPoints.recordAction',
			{ type: 'CustomAction', action_name: 'survey' },
		],
	];
	for (const [id, body] of tries) {
		await call(id, { body: { ...body, customer_id: '42' } });
		expect(JSON.parse(String(spy.mock.lastCall![1]?.body))).toEqual({
			...body,
			customer_id: '42',
		});
		await call(id, { body: { ...body, customer_email: 'sam@example.org' } });
		await expect(call(id, { body })).rejects.toThrow(
			'input at body.customer_email',
		);
	}
	spy.mockImplementation(async () => new Response(''));
	await call('loyaltyCustomers.setBirthday', {
		body: { customer_id: '42', day: 4, month: 1 },
	});
	await expect(
		call('loyaltyCustomers.setBirthday', { body: { day: 4, month: 1 } }),
	).rejects.toThrow('customer_email or customer_id');
	expect(spy).toHaveBeenCalledTimes(5);
});
it('stops review emails only with a value Yotpo knows', async () => {
	const order = (custom_properties: Json) => ({
		yotpo_order_id: 1,
		body: { order: { custom_properties } },
	});
	const spy = mock().mockImplementation(async () => Response.json({}));
	for (const yes of [true, 'true', false, 'false'])
		await call('orders.update', order({ suppress_review_request: yes }));
	expect(JSON.parse(String(spy.mock.calls[0]![1]?.body))).toEqual({
		order: { custom_properties: { suppress_review_request: true } },
	});
	expect(spy).toHaveBeenCalledTimes(4);
	for (const near of ['yes', 'True', '1', 1, ''])
		await expect(
			call('orders.update', order({ suppress_review_request: near })),
		).rejects.toThrow('suppress_review_request');
	expect(spy).toHaveBeenCalledTimes(4);
	// A store has properties of its own.
	await call('orders.update', order({ membership: 'gold', fit: 'slim' }));
	for (const name of ['Membership', 'a b', 'a'.repeat(33)])
		await expect(call('orders.update', order({ [name]: 'x' }))).rejects.toThrow(
			'lower-case letters',
		);
	expect(spy).toHaveBeenCalledTimes(5);
});
it('says when a customer is locked by another request', async () => {
	mock().mockResolvedValueOnce(
		Response.json({ error: 'private' }, { status: 423 }),
	);
	expect(
		(await refusal(cases.find((c) => c.id === 'loyaltyPoints.adjust')!))
			.message,
	).toContain('again after a few seconds');
});
it('finds an error code that comes with HTTP 200', async () => {
	for (const body of [
		{
			status: {
				code: 429,
				message: 'private',
				error_type: 'Exceptions::Limit',
			},
		},
		{ code: 429, message: 'private' },
	]) {
		mock().mockResolvedValueOnce(Response.json(body));
		const error = await refusal(
			cases.find((c) => c.id === 'reviews.addImages')!,
		);
		expect(error).toMatchObject({ status: 429 });
		expect(error.message).not.toContain('private');
	}
	mock()
		.mockResolvedValueOnce(
			Response.json(
				{
					status: {
						code: 401,
						message: 'private',
						error_type: 'Exceptions::AccessDenied',
					},
				},
				{ status: 401 },
			),
		)
		.mockResolvedValueOnce(
			Response.json(
				{ status: { error_type: 'Exceptions::AccessDenied' } },
				{ status: 401 },
			),
		);
	expect(
		(await refusal(cases.find((c) => c.id === 'reviews.list')!)).message,
	).toContain('(Exceptions::AccessDenied)');
});
it('does not call a missing feature a broken connection', async () => {
	// The answers the service gave for a store without these features.
	const off = 'VisualCuration Feature is disabled';
	const disabled = {
		status: {
			code: 401,
			message: 'private',
			error_type: 'Exceptions::FeatureDisabled',
		},
	};
	for (const [id, response] of [
		['media.listForProduct', new Response(off, { status: 401 })],
		['questions.count', Response.json(disabled, { status: 401 })],
		['media.list', new Response(off, { status: 401 })],
		[
			'storefront.listTopStoreReviews',
			new Response('Access denied', { status: 401 }),
		],
		[
			'storefront.listPromotedProducts',
			new Response('you are not allowed to access this resource', {
				status: 400,
			}),
		],
	] as const) {
		const spy = mock().mockResolvedValueOnce(response);
		const error = await refusal(cases.find((c) => c.id === id)!);
		expect(error).toMatchObject({ status: 403 });
		expect(error.message).toContain('does not have this feature');
		expect(error.message).not.toContain('private');
		expect(spy).toHaveBeenCalledTimes(1);
		spy.mockReset();
	}
});
it('takes a change that worked in part for done and names what did not', async () => {
	const c = cases.find((x) => x.id === 'reviews.setIncentivized')!;
	const partly = {
		status: { code: 200, message: 'Reviews were updated partially' },
		errors: [{ error: 'not updated', invalid_reviews_ids: [1111] }],
	};
	mock().mockResolvedValueOnce(Response.json(partly));
	expect(await call(c.id, c.args)).toEqual(partly);
});
it('shows the host of a webhook address only, and does not save a hidden one', async () => {
	const url = 'https://bob:pw123@hooks.example.org/in/abc?token=abc';
	mock()
		.mockResolvedValueOnce(
			Response.json({ webhook_targets: [{ yotpo_id: 1, url }] }),
		)
		.mockResolvedValueOnce(
			Response.json({ webhook_target: { yotpo_id: 1, url } }),
		);
	const shown = JSON.stringify([
		await call('webhookTargets.list', {}),
		await call('webhookTargets.get', { yotpo_target_id: 1 }),
	]);
	expect(shown).toContain('https://hooks.example.org/***');
	expect(shown).not.toMatch(/bob|pw123|abc/);
	// A parser would make https://hooks.example.org/ of the first two.
	for (const [saved, seen] of [
		['https://hooks.example.org/abc/..', 'https://hooks.example.org/***'],
		['https://hooks.example.org/abc/%2e%2e/', 'https://hooks.example.org/***'],
		['https://abc@hooks.example.org', 'https://hooks.example.org/***'],
		['https://hooks.example.org/', 'https://hooks.example.org'],
	]) {
		mock().mockResolvedValueOnce(
			Response.json({ webhook_target: { yotpo_id: 1, url: saved } }),
		);
		expect(
			await call('webhookTargets.get', { yotpo_target_id: 1 }),
		).toMatchObject({ webhook_target: { url: seen } });
	}
	const spy = mock();
	for (const bad of [
		'https://hooks.example.org/***',
		'http://hooks.example.org/in',
		url,
	])
		await expect(
			call('webhookTargets.create', { body: { webhook_target: { url: bad } } }),
		).rejects.toThrow('body.webhook_target.url');
	expect(spy).toHaveBeenCalledTimes(6);
});
it('takes success false for a refusal, whatever the code beside it says', async () => {
	const c = cases.find((x) => x.id === 'reviews.addImages')!;
	mock().mockResolvedValueOnce(
		Response.json({ code: 200, success: false, message: 'private' }),
	);
	const error = await refusal(c);
	expect(error.message).toContain('reviews.addImages failed with');
	expect(error.message).not.toContain('private');
});
it('leaves the end of a tier out only when it is null on purpose', async () => {
	const c = cases.find((x) => x.id === 'loyaltyTiers.assign')!;
	const body = c.args.body as Json;
	const spy = mock().mockResolvedValueOnce(
		Response.json({ status: 'success' }),
	);
	await call(c.id, { ...c.args, body: { ...body, planned_end_at: null } });
	expect(JSON.parse(String(spy.mock.calls[0]![1]?.body))).not.toHaveProperty(
		'planned_end_at',
	);
	const { planned_end_at: _, ...open } = body;
	await expect(call(c.id, { ...c.args, body: open })).rejects.toThrow(
		'planned_end_at',
	);
});
it('returns the text of a review as the shopper wrote it', async () => {
	const review = {
		id: 1,
		title: 'token: abc, code 123456',
		content: 'See https://example.org/reset?token=abc',
	};
	mock().mockResolvedValueOnce(Response.json({ reviews: [review] }));
	expect(await call('reviews.list', {})).toEqual({ reviews: [review] });
});
it('pages with the cursor alone', async () => {
	const spy = mock().mockResolvedValue(
		Response.json({ orders: [], pagination: { next_page_info: 'abc' } }),
	);
	expect(
		await call('orders.list', { page_info: 'abc', limit: 2 }),
	).toMatchObject({ pagination: { next_page_info: 'abc' } });
	expect(String(spy.mock.calls[0]![0])).toMatch(
		/orders\?page_info=abc&limit=2$/,
	);
	await expect(
		call('orders.list', { page_info: 'abc', external_ids: ['1'] }),
	).rejects.toThrow('page_info');
	mock().mockResolvedValueOnce(Response.json({ orders: [] }));
	await call('orders.list', { external_ids: ['a', 2] });
	expect(String(spy.mock.calls.at(-1)![0])).toMatch(
		/orders\?external_ids=a%2C2$/,
	);
});
