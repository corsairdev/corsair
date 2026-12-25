import { createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { lulu } from './index';
import { webhookContract as contract } from './webhooks';
import { subscribe, unsubscribe } from './webhooks/subscribe';

// Lulu sends "print job data, the same as returned by print job details endpoint".
const job = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
).find((c: { id: string }) => c.id === 'printJobs.get').response;
const secret = 'client-secret';
const rawBody = JSON.stringify({
	topic: 'PRINT_JOB_STATUS_CHANGED',
	data: job,
});
const sign = (body = rawBody, key = secret) => ({
	'Lulu-HMAC-SHA256': createHmac('sha256', key).update(body).digest('hex'),
});
const client = createCorsair({
	plugins: [lulu({ key: secret, clientId: 'client' })],
});

it('receives a signed update and keeps the address out of it', async () => {
	const headers = sign();
	expect(await contract.verify({ headers, rawBody } as never, secret)).toBe(
		true,
	);
	expect(contract.eventName({ headers, rawBody } as never)).toBe(
		'printJobs.statusChanged',
	);
	const result = await processWebhook(client, headers, rawBody);
	expect(result).toMatchObject({
		action: 'printJobs.statusChanged',
		response: { success: true },
	});
	const received = await lulu().webhooks!.printJobs.statusChanged.handler(
		// The handler reads only the key of its context.
		{ key: secret } as never,
		{ headers, rawBody, payload: JSON.parse(rawBody) } as never,
	);
	expect(received).toMatchObject({
		success: true,
		data: {
			data: {
				id: 1,
				external_id: 'demo-time',
				order_id: '1234',
				status: { name: 'UNPAID' },
				line_items: [{ id: 1 }],
			},
		},
	});
	expect(JSON.stringify(received)).not.toMatch(
		/Holstenstr|Hans Dampf|test@test\.com/,
	);
});

it.each([
	['another secret', sign(rawBody, 'other'), rawBody],
	['a changed body', sign(), rawBody + ' '],
	['a cut signature', { 'Lulu-HMAC-SHA256': 'abcd' }, rawBody],
	[
		'two signatures',
		{ ...sign(), 'lulu-hmac-sha256': sign()['Lulu-HMAC-SHA256'] },
		rawBody,
	],
])('refuses %s', async (_, headers, body) => {
	expect(
		await contract.verify({ headers, rawBody: body } as never, secret),
	).toBe(false);
	expect(
		await contract.verify({ headers: sign(rawBody, ''), rawBody } as never, ''),
	).toBe(false);
});

it('runs a before hook only for a genuine update', async () => {
	const before = jest.fn(async (ctx: object, args: object) => ({
		ctx,
		args,
		continue: true as const,
	}));
	const hooked = createCorsair({
		plugins: [
			lulu({
				key: secret,
				clientId: 'client',
				// The hook takes the full context, of which this test uses none.
				webhookHooks: { printJobs: { statusChanged: { before } } } as never,
			}),
		],
	});
	await processWebhook(hooked, sign(rawBody, 'other'), rawBody);
	expect(before).not.toHaveBeenCalled();
	await processWebhook(hooked, sign(), rawBody);
	expect(before).toHaveBeenCalledTimes(1);
});

it('keeps what a before hook changed', async () => {
	const after = jest.fn();
	const hooked = createCorsair({
		plugins: [
			lulu({
				key: secret,
				clientId: 'client',
				webhookHooks: {
					printJobs: {
						statusChanged: {
							before: (ctx: object, args: { payload: { data: object } }) => ({
								ctx,
								args: {
									...args,
									payload: {
										...args.payload,
										data: { ...args.payload.data, external_id: 'changed' },
									},
								},
								continue: true,
							}),
							after,
						},
					},
					// The hook takes the full context, of which this test uses none.
				} as never,
			}),
		],
	});
	await processWebhook(hooked, sign(), rawBody);
	expect(JSON.stringify(after.mock.calls[0]?.[1])).toContain(
		'"external_id":"changed"',
	);
});

describe('subscription', () => {
	const target = 'https://example.org/hooks/lulu';
	const request = { target, resource: 'printJobs', secret: '' };
	const topics = ['PRINT_JOB_STATUS_CHANGED'];
	const ours = { id: 'ours', url: target, topics, is_active: true };
	const other = { ...ours, id: 'other', url: target + '/2' };
	const page = (...results: object[]) => Response.json({ next: null, results });
	const wire = jest.spyOn(globalThis, 'fetch');
	afterAll(() => wire.mockRestore());
	let ctx: { key: string };
	let run = 0;
	beforeEach(() => {
		ctx = { key: JSON.stringify({ clientId: 'c' + run++, key: secret }) };
		wire
			.mockReset()
			.mockRejectedValue(new Error('Offline'))
			.mockResolvedValueOnce(
				Response.json({ access_token: 't', expires_in: 3600 }),
			);
	});
	const last = () => wire.mock.calls.at(-1)!;

	it('creates a webhook and leaves others alone', async () => {
		wire
			.mockResolvedValueOnce(page(other))
			.mockResolvedValueOnce(Response.json(ours, { status: 201 }));
		expect(await subscribe(ctx, request)).toEqual({ vendorId: 'ours', secret });
		expect(last()[1]?.method).toBe('POST');
		expect(JSON.parse(String(last()[1]?.body))).toEqual({
			topics,
			url: target,
		});
		expect(wire).toHaveBeenCalledTimes(3);
	});
	it('reuses its own webhook and switches it back on', async () => {
		wire.mockResolvedValueOnce(page(ours));
		expect(await subscribe(ctx, request)).toEqual({ vendorId: 'ours', secret });
		expect(wire).toHaveBeenCalledTimes(2);
		wire
			.mockResolvedValueOnce(page({ ...ours, is_active: false }))
			.mockResolvedValueOnce(Response.json(ours));
		await subscribe(ctx, request);
		expect(last()[1]?.method).toBe('PATCH');
		expect(JSON.parse(String(last()[1]?.body))).toEqual({
			topics,
			url: target,
			is_active: true,
		});
	});
	it('finds its webhook on a later page', async () => {
		wire
			.mockResolvedValueOnce(
				Response.json({ next: 'https://e.com/?page=2', results: [other] }),
			)
			.mockResolvedValueOnce(page(ours));
		expect(await subscribe(ctx, request)).toEqual({ vendorId: 'ours', secret });
		expect(String(last()[0])).toMatch(/\?page=2&page_size=100$/);
		expect(wire).toHaveBeenCalledTimes(3);
	});
	it('fails when Lulu saved another URL or left the webhook off', async () => {
		for (const saved of [
			{ ...ours, url: other.url },
			{ ...ours, is_active: false },
		]) {
			wire
				.mockResolvedValueOnce(page({ ...ours, is_active: false }))
				.mockResolvedValueOnce(Response.json(saved));
			await expect(subscribe(ctx, request)).rejects.toThrow(/did not switch/);
		}
	});
	it('deletes by ID and accepts one that is already gone', async () => {
		wire.mockResolvedValueOnce(new Response(null, { status: 204 }));
		await unsubscribe(ctx, { vendorId: 'ours' });
		expect(String(last()[0])).toMatch(/\/webhooks\/ours\/$/);
		expect(last()[1]?.method).toBe('DELETE');
		wire.mockResolvedValueOnce(new Response(null, { status: 404 }));
		await unsubscribe(ctx, { vendorId: 'ours' });
	});
	it('reports a missing permission and refuses a plain http target', async () => {
		wire.mockResolvedValueOnce(new Response(null, { status: 403 }));
		await expect(subscribe(ctx, request)).rejects.toMatchObject({
			code: 'missing_scope',
		});
		await expect(
			subscribe(ctx, { ...request, target: 'http://example.org' }),
		).rejects.toThrow(/HTTPS/);
	});
});
