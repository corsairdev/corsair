import { createHash, createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { foxyio } from './index';
import { webhookContract, webhookSchemas } from './webhooks';

// Parts of the payloads in Foxy's webhook guide, where _links are cleared out.
const transaction = {
	_links: {},
	_embedded: {
		'fx:customer': { _links: {}, id: 12345678, email: 'john@example.com' },
	},
	id: 1234567890,
	total_order: 29.99,
	status: 'approved',
	customer_email: 'john@example.com',
	date_modified: '2022-08-01T08:58:16-0700',
};
const subscription = {
	_links: { self: { href: 'https://api.foxycart.com/subscriptions/321' } },
	next_transaction_date: '2027-02-01T00:00:00-0800',
	is_active: true,
};
const customer = {
	_links: {},
	id: 12345678,
	email: 'john@example.com',
	is_anonymous: false,
};
const samples = { transaction, subscription, customer };
const secret = 'HNL978XVXXCM66DM5N2T78D5MT66BC6D';
const rawBody = '{"id":1234567890,"total_order":29.99}';
// Made outside this package with Python's hmac module and the key above.
const signature =
	'90f3f93f98a29996adc0b63723e855a087e31734b6d40002ac2a653c1709ad68';
const headersFor = (event: string, body: string, value?: string) => ({
	'Foxy-Webhook-Event': event,
	'Foxy-Webhook-Signature':
		value ?? createHmac('sha256', secret).update(body).digest('hex'),
	'Foxy-Webhook-Refeed': event.endsWith('refeed') ? 'true' : 'false',
	'Foxy-Store-ID': '456',
	'Foxy-Store-Domain': 'mystore',
});
const request = (
	body = rawBody,
	value = signature,
	event = 'transaction/created',
) => ({
	url: 'https://example.org/hook',
	query: {},
	rawBody: body,
	headers: headersFor(event, body, value),
});

it('accepts a signature made elsewhere and refuses anything else', () => {
	expect(webhookContract.verify(request(), secret)).toBe(true);
	expect(webhookContract.verify(request(rawBody + ' '), secret)).toBe(false);
	expect(webhookContract.verify(request(), 'other')).toBe(false);
	expect(webhookContract.verify(request(), '')).toBe(false);
	for (const bad of ['', 'abc', signature.slice(2), 'sha256=' + signature])
		expect(webhookContract.verify(request(rawBody, bad), secret)).toBe(false);
	expect(webhookContract.verify({ ...request(), headers: {} }, secret)).toBe(
		false,
	);
});
it.each([
	['transactions', 'created', 'transaction/created'],
	['transactions', 'modified', 'transaction/modified'],
	['transactions', 'captured', 'transaction/captured'],
	['transactions', 'refunded', 'transaction/refunded'],
	['transactions', 'voided', 'transaction/voided'],
	['transactions', 'refeed', 'transaction/refeed'],
	['subscriptions', 'created', 'subscription/created'],
	['subscriptions', 'modified', 'subscription/modified'],
	['subscriptions', 'cancelled', 'subscription/cancelled'],
	['subscriptions', 'refeed', 'subscription/refeed'],
	['customers', 'created', 'customer/created'],
	['customers', 'modified', 'customer/modified'],
	['customers', 'refeed', 'customer/refeed'],
] as const)(
	'gives %s.%s its ID and no personal data',
	async (group, action, event) => {
		const before = jest.fn(async (ctx, args) => ({
			ctx,
			args,
			continue: true,
		}));
		const after = jest.fn();
		const app = createCorsair({
			plugins: [
				foxyio({
					webhookSecret: secret,
					webhookHooks: { [group]: { [action]: { before, after } } },
				}),
			],
		});
		const kind = event.split('/')[0] as keyof typeof samples;
		const sample = samples[kind];
		const body = JSON.stringify(sample);
		const name = (group + '.' + action) as keyof typeof webhookSchemas;
		const headers = headersFor(event, body);
		expect(webhookContract.eventName({ ...request(body), headers })).toBe(name);
		const { response } = await processWebhook(app, headers, body);
		expect(response).toMatchObject({ success: true });
		const { data } = after.mock.calls[0][1];
		expect(data).toMatchObject({
			event,
			id: {
				transaction: '1234567890',
				subscription: '321',
				customer: '12345678',
			}[kind],
			storeId: '456',
			resent: action === 'refeed',
		});
		expect(JSON.stringify(data)).not.toContain('john@');
		const { payload } = before.mock.calls[0]![1];
		expect(webhookSchemas[name].payload.parse(payload)).toEqual(sample);
		// A forged delivery reaches neither hook.
		await processWebhook(app, headersFor(event, body + ' '), body);
		expect(before).toHaveBeenCalledTimes(1);
		expect(after).toHaveBeenCalledTimes(1);
	},
);
it('does not take a record of one kind for an event of another', () => {
	const body = JSON.stringify(customer);
	expect(
		webhookContract.eventName(request(body, signature, 'transaction/refunded')),
	).toBeNull();
	expect(
		webhookContract.eventName(request(body, signature, 'cart/created')),
	).toBeNull();
	expect(webhookContract.eventName(request('not json'))).toBeNull();
});

describe('setting itself up', () => {
	const target = 'https://hub.example.org/in/1';
	const row = (id: number, event_resource: string, extra: object = {}) => ({
		_links: { self: { href: 'https://api.foxycart.com/webhooks/' + id } },
		url: target,
		format: 'json',
		event_resource,
		is_active: 1,
		encryption_key: 'private',
		...extra,
	});
	const mark =
		'@' + createHash('sha256').update(target).digest('hex').slice(0, 16);
	const vendor = (
		rows: { url: string }[],
		refuse?: number,
		failAt?: string,
		stuck?: number,
	) => {
		const seen: string[] = [];
		let next = 900;
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
			const path = new URL(String(url)).pathname;
			const method = init?.method ?? 'GET';
			const body = init?.body ? JSON.parse(String(init.body)) : undefined;
			if (method !== 'GET')
				seen.push(method + ' ' + (body?.event_resource ?? path));
			if (path === '/')
				return Response.json({
					_links: {
						'fx:store': { href: 'https://api.foxycart.com/stores/456' },
					},
				});
			if (refuse && method !== 'GET')
				return Response.json({}, { status: refuse });
			if (failAt && body?.event_resource === failAt)
				return Response.json({}, { status: 500 });
			if (method === 'GET' && path.startsWith('/webhooks/')) {
				const own = '/webhooks' + path.slice(path.lastIndexOf('/'));
				const found = rows.find((r) => JSON.stringify(r).includes(own + '"'));
				return found
					? Response.json(found)
					: Response.json({}, { status: 404 });
			}
			if (method === 'PATCH') {
				expect(body).toEqual({ encryption_key: 'new-secret' });
				return Response.json({});
			}
			if (method === 'GET')
				return Response.json({
					_embedded: { 'fx:webhooks': rows },
					total_items: rows.length,
				});
			if (method === 'DELETE' && path === '/webhooks/' + stuck)
				return Response.json({}, { status: 500 });
			if (method === 'DELETE') {
				const gone = rows.findIndex((r) =>
					JSON.stringify(r).includes(path + '"'),
				);
				if (gone >= 0) rows.splice(gone, 1);
				return Response.json({ message: 'deleted' });
			}
			expect(body).toMatchObject({
				url: target,
				encryption_key: 'new-secret',
				format: 'json',
			});
			rows.push(row(++next, body.event_resource));
			return Response.json(
				{
					_links: {
						self: { href: 'https://api.foxycart.com/webhooks/' + next },
					},
				},
				{ status: 201 },
			);
		});
		return seen;
	};
	const ctx = { key: 'mock-access' };
	const ask = { target, secret: 'new-secret', resource: '' };

	it('makes one webhook for each kind of record', async () => {
		const seen = vendor([
			row(5, 'transaction', { url: 'https://other.example.org' }),
		]);
		expect(await webhookContract.subscribe(ctx, ask)).toEqual({
			vendorId: '901,902,903' + mark,
		});
		expect(seen).toEqual([
			'POST transaction',
			'POST subscription',
			'POST customer',
		]);
	});
	it('keeps the ones that work and makes only what is missing', async () => {
		const rows = [
			row(1, 'transaction'),
			row(2, 'subscription', { is_active: 0 }),
			row(3, 'customer'),
		];
		const seen = vendor(rows);
		expect(await webhookContract.subscribe(ctx, ask)).toEqual({
			vendorId: '1,901,3' + mark,
		});
		expect(seen).toEqual([
			'PATCH /webhooks/1',
			'POST subscription',
			'PATCH /webhooks/3',
			'DELETE /webhooks/2',
		]);
	});
	it('keeps one left by a try that never finished, and removes a second one', async () => {
		const seen = vendor([row(7, 'customer'), row(8, 'customer')]);
		expect(await webhookContract.subscribe(ctx, ask)).toEqual({
			vendorId: '901,902,7' + mark,
		});
		expect(seen).toEqual([
			'POST transaction',
			'POST subscription',
			'PATCH /webhooks/7',
			'DELETE /webhooks/8',
		]);
	});
	it('says which right is missing', async () => {
		vendor([], 403);
		await expect(webhookContract.subscribe(ctx, ask)).rejects.toMatchObject({
			code: 'missing_scope',
			scope: 'webhooks_write',
		});
	});
	it('takes back what it made when a later step fails', async () => {
		const seen = vendor([], undefined, 'customer');
		await expect(webhookContract.subscribe(ctx, ask)).rejects.toThrow('500');
		expect(seen.slice(-2)).toEqual([
			'DELETE /webhooks/901',
			'DELETE /webhooks/902',
		]);
	});
	it('makes three once, also when an old one can never be removed', async () => {
		const old = { is_active: 0 };
		const seen = vendor(
			[row(7, 'transaction', old), row(8, 'customer', old)],
			undefined,
			undefined,
			7,
		);
		const vendorId = '901,902,903,7' + mark;
		expect(await webhookContract.subscribe(ctx, ask)).toEqual({ vendorId });
		expect(await webhookContract.subscribe(ctx, ask)).toEqual({ vendorId });
		expect(seen.filter((v) => v.startsWith('POST'))).toHaveLength(3);
		expect(seen).toContain('DELETE /webhooks/8');
		// Unsubscribe goes past the stuck one, then says that it failed.
		seen.length = 0;
		await expect(
			webhookContract.unsubscribe(ctx, {
				vendorId: '7,901' + mark,
				resource: '',
			}),
		).rejects.toThrow('500');
		expect(seen).toEqual(['DELETE /webhooks/7', 'DELETE /webhooks/901']);
	});
	it('removes its own webhooks only, also when one is gone', async () => {
		const seen = vendor([
			row(1, 'transaction'),
			row(2, 'customer', { url: 'https://other.example.org' }),
		]);
		await webhookContract.unsubscribe(ctx, {
			vendorId: '1,2,3' + mark,
			resource: '',
		});
		expect(seen).toEqual(['DELETE /webhooks/1']);
	});
});
