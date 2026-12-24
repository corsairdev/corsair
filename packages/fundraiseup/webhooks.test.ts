import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { fundraiseup } from './index';
import { webhookContract as contract, webhookSchemas } from './webhooks';

const secret = randomBytes(24).toString('hex');
it('checks the documented signature before running hooks', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			fundraiseup({
				webhookSecret: secret,
				webhookHooks: { donations: { created: { after } } },
			}),
		],
	});

	// https://fundraiseup.com/docs/webhooks/, "Event payload" and "Verify the signature"
	const rawBody = JSON.stringify({
		id: 'evt_5f8b2a1c4d6e8f0000000123',
		type: 'donation.created',
		created_at: '2026-05-06T12:34:56.789Z',
		data: {
			object: {
				id: 'DABCDEFG',
				livemode: true,
				account: { id: 'AABCDEFG', name: 'North', code: null },
				supporter: { id: 'SABCDEFG', email: 'private@example.org' },
				recurring_plan: null,
				campaign: { id: 'FUNABCDE' },
			},
			previous: null,
		},
	});
	const t = Math.floor(Date.now() / 1000);
	const headers = {
		'Fundraise-Signature':
			't=' +
			t +
			',v1=' +
			createHmac('sha256', secret)
				.update(t + '.' + rawBody)
				.digest('hex'),
	};
	const expected = {
		eventId: 'evt_5f8b2a1c4d6e8f0000000123',
		donationId: 'DABCDEFG',
		supporterId: 'SABCDEFG',
		accountId: 'AABCDEFG',
		campaignId: 'FUNABCDE',
		livemode: true,
	};

	const req = { headers, rawBody, query: {}, url: 'https://example.org/hook' };
	expect(await contract.verify(req, secret)).toBe(true);
	expect(await contract.verify(req, 'wrong')).toBe(false);
	expect(contract.eventName(req)).toBe('donations.created');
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
			fundraiseup({
				webhookSecret: secret,
				webhookHooks: {
					donations: {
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
		type: 'donation.created',
		data: { object: { id: 'D1' } },
	});
	const { response } = await processWebhook(
		app,
		{
			'fundraise-signature':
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

const at = () => Math.floor(Date.now() / 1000);
const mac = (body: string, t: number, key: string) =>
	createHmac('sha256', key)
		.update(t + '.' + body)
		.digest('hex');
const request = (rawBody: string, signature: string) => ({
	headers: { 'fundraise-signature': signature },
	rawBody,
	query: {},
	url: 'https://example.org',
});
it('accepts either signature while a secret is being rotated, and nothing old or altered', async () => {
	const body = JSON.stringify({
		id: 'evt_1',
		type: 'donation.updated',
		created_at: '2026-05-06T12:34:56.789Z',
		data: { object: { id: 'DABCDEFG' }, previous: { comment: null } },
	});
	const t = at();
	const both =
		't=' +
		t +
		',v1=' +
		mac(body, t, 'whsec_new') +
		',v1=' +
		mac(body, t, secret);
	expect(await contract.verify(request(body, both), secret)).toBe(true);
	expect(await contract.verify(request(body, both), 'whsec_new')).toBe(true);
	expect(await contract.verify(request(body, both), 'whsec_other')).toBe(false);
	expect(
		await contract.verify(request(body.replace('DAB', 'DXX'), both), secret),
	).toBe(false);
	expect(
		await contract.verify(
			request(body, 't=' + (t - 301) + ',v1=' + mac(body, t - 301, secret)),
			secret,
		),
	).toBe(false);
});
it('answers a dashboard ping, which has no data', async () => {
	const body = JSON.stringify({
		id: 'evt_ping_1',
		type: 'ping',
		created_at: '2026-05-06T12:34:56.789Z',
	});
	const t = at();
	const req = request(body, 't=' + t + ',v1=' + mac(body, t, secret));
	expect(await contract.verify(req, secret)).toBe(true);
	expect(contract.eventName(req)).toBe('connection.pinged');
	const { response } = await processWebhook(
		createCorsair({ plugins: [fundraiseup({ webhookSecret: secret })] }),
		req.headers,
		body,
	);
	expect(response).toMatchObject({ success: true });
});
it('routes all fourteen events, by the Audit Log name or the dashboard label', () => {
	const names = {
		'donation.created': 'donations.created',
		'donation.success': 'donations.succeeded',
		'donation.successful': 'donations.succeeded',
		'donation.pending_scheduled': 'donations.scheduled',
		'donation.scheduled': 'donations.scheduled',
		'donation.updated': 'donations.updated',
		'donation.refunded': 'donations.refunded',
		'recurring_plan.activated': 'recurringPlans.activated',
		'recurring_plan.scheduled': 'recurringPlans.scheduled',
		'recurring_plan.canceled': 'recurringPlans.canceled',
		'recurring_plan.terms_updated': 'recurringPlans.termsUpdated',
		'recurring_plan.payment_terms_updated': 'recurringPlans.termsUpdated',
		'recurring_plan.details_updated': 'recurringPlans.preferencesUpdated',
		'recurring_plan.supporter_preferences_updated':
			'recurringPlans.preferencesUpdated',
		'tribute.created': 'tributes.created',
		'tribute.updated': 'tributes.updated',
		'supporter.created': 'supporters.created',
		'supporter.updated': 'supporters.updated',
	};
	for (const [type, path] of Object.entries(names))
		expect(
			contract.eventName(
				request(
					JSON.stringify({
						id: 'evt_1',
						type,
						created_at: '2026-05-06T12:34:56.789Z',
						data: { object: { id: 'X1' } },
					}),
					'',
				),
			),
		).toBe(path);
	expect(new Set(Object.values(names)).size).toBe(14);
});

it('publishes the record a before hook receives, for every event', async () => {
	const bodies: unknown[] = [
		'donation.created',
		'donation.success',
		'donation.pending_scheduled',
		'donation.updated',
		'donation.refunded',
		'recurring_plan.activated',
		'recurring_plan.scheduled',
		'recurring_plan.canceled',
		'recurring_plan.terms_updated',
		'recurring_plan.details_updated',
		'tribute.created',
		'tribute.updated',
		'supporter.created',
		'supporter.updated',
		'ping',
	].map((type) =>
		type === 'ping'
			? { id: 'evt_ping_1', type, created_at: '2026-05-06T12:34:56.789Z' }
			: {
					id: 'evt_1',
					type,
					created_at: '2026-05-06T12:34:56.789Z',
					data: {
						object: {
							id: 'X1',
							livemode: true,
							account: { id: 'A1' },
							supporter: { id: 'S1' },
							campaign: { id: 'F1' },
							designation: { id: 'E1' },
						},
						previous: type.endsWith('updated') ? { comment: null } : null,
					},
				},
	);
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
				fundraiseup({
					webhookSecret: secret,
					webhookHooks: { [group!]: { [action!]: { before } } },
				}),
			],
		});
		const { response } = await processWebhook(
			app,
			((t: number) => ({
				'fundraise-signature':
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
