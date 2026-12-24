import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { outseta } from './index';
import { webhookContract as contract, webhookSchemas } from './webhooks';

const secret = randomBytes(24).toString('hex');
it('checks the documented signature before running hooks', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			outseta({
				webhookSecret: secret,
				webhookHooks: { accounts: { activity: { after } } },
			}),
		],
	});

	// https://go.outseta.com/support/kb/articles/Rm85R5Q4/secure-and-verify-webhooks-with-a-sha256-signature
	const rawBody = JSON.stringify({
		Uid: 'wQXAbcmQ',
		_objectType: 'Account',
		Created: '2026-12-01T10:00:00',
		Updated: '2026-12-02T10:00:00',
		Name: 'Acme',
		AccountStage: 3,
		PrimaryContact: { Uid: 'x', Email: 'private@example.org' },
		ActivityEventData: {
			AddedProductUids: ['p1'],
			PersonUid: 'dQGN1EmE',
			Note: 'private@example.org',
		},
	});
	const headers = {
		'x-hub-signature-256':
			'sha256=' +
			createHmac('sha256', Buffer.from(secret, 'hex'))
				.update(rawBody)
				.digest('hex'),
	};
	const expected = {
		kind: 'account',
		id: 'wQXAbcmQ',
		accountStage: 3,
		related: { AddedProductUids: ['p1'], PersonUid: 'dQGN1EmE' },
	};

	const req = { headers, rawBody, query: {}, url: 'https://example.org/hook' };
	expect(await contract.verify(req, secret)).toBe(true);
	expect(await contract.verify(req, 'wrong')).toBe(false);
	expect(contract.eventName(req)).toBe('accounts.activity');
	const result = await processWebhook(app, headers, rawBody);
	expect(result.response).toMatchObject({ success: true });
	expect(after).toHaveBeenCalledTimes(1);
	expect(after.mock.calls[0]![1]).toMatchObject({ data: expected });
	expect(JSON.stringify(after.mock.calls[0]![1].data)).not.toContain(
		'private@example.org',
	);
});

const deliver = (body: object, key = secret) => {
	const rawBody = JSON.stringify({
		Uid: 'u1',
		Created: '2026-12-01T10:00:00',
		Updated: '2026-12-02T10:00:00',
		...body,
	});
	return {
		headers: {
			'X-Hub-Signature-256':
				'sha256=' +
				createHmac('sha256', Buffer.from(key, 'hex'))
					.update(rawBody)
					.digest('hex'),
		},
		rawBody,
		query: {},
		url: 'https://example.org',
	};
};
it('tells the six record types apart, with or without _objectType', async () => {
	for (const [body, path] of [
		[{ _objectType: 'Person' }, 'people.activity'],
		[{ _objectType: 'AddOn' }, 'addOns.activity'],
		[{ AccountStage: 3, Name: 'Acme' }, 'accounts.activity'],
		[{ Email: 'a@example.org' }, 'people.activity'],
		[{ DealPipelineStage: null, Amount: 1 }, 'deals.activity'],
		[{ InvoiceDate: '2026-12-01' }, 'invoices.activity'],
		[{ AccountRegistrationMode: 1 }, 'plans.activity'],
	] as [object, string][]) {
		const req = deliver(body);
		expect(await contract.verify(req, secret)).toBe(true);
		expect(contract.eventName(req)).toBe(path);
	}
});
it('refuses an altered body, another key and a key that is not hex', async () => {
	const req = deliver({ _objectType: 'Person' });
	expect(
		await contract.verify({ ...req, rawBody: req.rawBody + ' ' }, secret),
	).toBe(false);
	expect(
		await contract.verify(
			deliver({ _objectType: 'Person' }, 'ab'.repeat(32)),
			secret,
		),
	).toBe(false);
	expect(await contract.verify(req, 'not a hex key')).toBe(false);
});
it('leaves the deliveries of other apps that share this header alone', () => {
	expect(
		contract.eventName({
			headers: { 'x-hub-signature-256': 'sha256=' + '0'.repeat(64) },
			rawBody: JSON.stringify({ action: 'opened', repository: { id: 1 } }),
			query: {},
			url: 'https://example.org',
		}),
	).toBeNull();
});

it('publishes the record a before hook receives, for every event', async () => {
	const bodies: unknown[] = [
		'Account',
		'Person',
		'Deal',
		'Invoice',
		'Plan',
		'AddOn',
	].map((_objectType) => ({
		Uid: 'u1',
		_objectType,
		Created: '2026-12-01T10:00:00',
		Updated: '2026-12-02T10:00:00',
		AccountStage: 3,
		ActivityEventData: { PersonUid: 'p1' },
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
				outseta({
					webhookSecret: secret,
					webhookHooks: { [group!]: { [action!]: { before } } },
				}),
			],
		});
		const { response } = await processWebhook(
			app,
			{
				'x-hub-signature-256':
					'sha256=' +
					createHmac('sha256', Buffer.from(secret, 'hex'))
						.update(rawBody)
						.digest('hex'),
			},
			rawBody,
		);
		expect(response).toMatchObject({ success: true });
		const { payload } = before.mock.calls[0]![1];
		expect(webhookSchemas[path]!.payload.parse(payload)).toEqual(payload);
		seen.add(path);
	}
	expect([...seen].sort()).toEqual(Object.keys(webhookSchemas).sort());
});
