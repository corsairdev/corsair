import { createHmac, randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { zeffy } from './index';
import { webhookContract as contract, webhookSchemas } from './webhooks';

const secret = randomBytes(24).toString('hex');
it('checks the documented signature before running hooks', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			zeffy({
				webhookSecret: secret,
				webhookHooks: { payments: { completed: { after } } },
			}),
		],
	});

	// https://api.zeffy.com/api/docs, "Webhook signatures"
	const data = JSON.parse(
		readFileSync(join(__dirname, 'wire.json'), 'utf8'),
	).find((w: { id: string }) => w.id === 'payments.get').response;
	const rawBody = JSON.stringify({
		id: 'evt_1',
		type: 'payment.completed',
		version: 1,
		dispatchedAt: '2026-12-01T10:00:00.000Z',
		data: { ...data, buyer: { ...data.buyer, email: 'private@example.org' } },
	});
	const t = Math.floor(Date.now() / 1000);
	const headers = {
		'Zeffy-Signature':
			't=' +
			t +
			',v1=' +
			createHmac('sha256', secret)
				.update(t + '.' + rawBody)
				.digest('hex'),
	};
	const expected = {
		eventId: 'evt_1',
		paymentId: data.id,
		contactId: data.contact,
		campaignId: data.campaign_id,
		status: data.status,
	};

	const req = { headers, rawBody, query: {}, url: 'https://example.org/hook' };
	expect(await contract.verify(req, secret)).toBe(true);
	expect(await contract.verify(req, 'wrong')).toBe(false);
	expect(contract.eventName(req)).toBe('payments.completed');
	const result = await processWebhook(app, headers, rawBody);
	expect(result.response).toMatchObject({ success: true });
	expect(after).toHaveBeenCalledTimes(1);
	expect(after.mock.calls[0]![1]).toMatchObject({ data: expected });
	expect(JSON.stringify(after.mock.calls[0]![1].data)).not.toContain(
		'private@example.org',
	);
});

it('does not time out a delivery while a before hook runs', async () => {
	const after = jest.fn();
	const now = Date.now();
	const t = Math.floor(now / 1000) - 299;
	const clock = jest.spyOn(Date, 'now').mockReturnValue(now);
	const app = createCorsair({
		plugins: [
			zeffy({
				webhookSecret: secret,
				webhookHooks: {
					payments: {
						created: {
							before: async (ctx, args) => {
								clock.mockReturnValue(now + 5000);
								return { ctx, args };
							},
							after,
						},
					},
				},
			}),
		],
	});
	const rawBody = JSON.stringify({
		id: 'evt_2',
		type: 'payment.created',
		data: { id: 'p1' },
	});
	const { response } = await processWebhook(
		app,
		{
			'zeffy-signature':
				't=' +
				t +
				',v1=' +
				createHmac('sha256', secret)
					.update(t + '.' + rawBody)
					.digest('hex'),
		},
		rawBody,
	);
	expect(response).toMatchObject({ success: true });
	expect(after).toHaveBeenCalledTimes(1);
});

it('routes every documented event and refuses an old or altered delivery', async () => {
	const sign = (body: string, at = Math.floor(Date.now() / 1000)) => ({
		'zeffy-signature':
			't=' +
			at +
			',v1=' +
			createHmac('sha256', secret)
				.update(at + '.' + body)
				.digest('hex'),
	});
	for (const type of [
		'payment.completed',
		'payment.created',
		'payment.updated',
		'payment.deleted',
		'contact.created',
		'contact.updated',
		'contact.deleted',
	]) {
		const rawBody = JSON.stringify({
			id: 'evt_1',
			type,
			version: 1,
			dispatchedAt: '2026-12-01T10:00:00.000Z',
			data: { id: 'r1', object: type.split('.')[0] },
		});
		const req = {
			headers: sign(rawBody),
			rawBody,
			query: {},
			url: 'https://example.org',
		};
		expect(await contract.verify(req, secret)).toBe(true);
		expect(contract.eventName(req)).toBe(type.replace('.', 's.'));
		expect(
			await contract.verify(
				{ ...req, rawBody: rawBody.replace('r1', 'r2') },
				secret,
			),
		).toBe(false);
		expect(
			await contract.verify(
				{ ...req, headers: sign(rawBody, Math.floor(Date.now() / 1000) - 301) },
				secret,
			),
		).toBe(false);
	}
});

it('publishes the record a before hook receives, for every event', async () => {
	const bodies: unknown[] = [
		'payment.completed',
		'payment.created',
		'payment.updated',
		'payment.deleted',
		'contact.created',
		'contact.updated',
		'contact.deleted',
	].map((type) => ({
		id: 'evt_1',
		type,
		version: 1,
		dispatchedAt: '2026-12-01T10:00:00.000Z',
		data: { id: 'r1', contact: 'c1', campaign_id: 'k1', status: 'succeeded' },
	}));
	const seen = new Set<string>();
	for (const body of bodies) {
		const rawBody = JSON.stringify(body);
		const path = contract.eventName({
			headers: {},
			rawBody,
			query: {},
			url: 'https://example.org',
		})!;
		const [group, action] = path.split('.');
		const before = jest.fn(async (ctx, args) => ({ ctx, args }));
		const app = createCorsair({
			plugins: [
				zeffy({
					webhookSecret: secret,
					webhookHooks: { [group!]: { [action!]: { before } } },
				}),
			],
		});
		const { response } = await processWebhook(
			app,
			((t: number) => ({
				'zeffy-signature':
					't=' +
					t +
					',v1=' +
					createHmac('sha256', secret)
						.update(t + '.' + rawBody)
						.digest('hex'),
			}))(Math.floor(Date.now() / 1000)),
			rawBody,
		);
		expect(response).toMatchObject({ success: true });
		const { payload } = before.mock.calls[0]![1];
		expect(webhookSchemas[path]!.payload.parse(payload)).toEqual(payload);
		seen.add(path);
	}
	expect([...seen].sort()).toEqual(Object.keys(webhookSchemas).sort());
});
