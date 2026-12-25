import { createHmac, randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { novu } from './index';
import { webhookContract as contract, webhookSchemas } from './webhooks';

const secret = 'whsec_' + randomBytes(24).toString('base64');
// Signed the way the Novu docs describe, checked against their published signature below.
const sign = (body: string, seconds = Date.now() / 1000) => {
	const time = String(Math.floor(seconds));
	return {
		'webhook-id': 'msg_1',
		'webhook-timestamp': time,
		'webhook-signature':
			'v1,' +
			createHmac('sha256', Buffer.from(secret.slice(6), 'base64'))
				.update('msg_1.' + time + '.' + body)
				.digest('base64'),
	};
};
it('checks the documented signature before running hooks', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			novu({
				webhookSecret: secret,
				webhookHooks: { messages: { sent: { after } } },
			}),
		],
	});

	const rawBody = JSON.stringify({
		id: 'evt_1',
		type: 'message.sent',
		object: 'message',
		timestamp: '2026-06-30T12:00:01.000Z',
		environmentId: 'development',
		data: {
			object: {
				_id: 'm1',
				subscriberId: 's1',
				transactionId: 't1',
				channel: 'email',
				deviceToken: 'private@example.org',
			},
		},
	});
	const headers = sign(rawBody);
	const expected = {
		id: 'evt_1',
		recordId: 'm1',
		subscriberId: 's1',
		transactionId: 't1',
		channel: 'email',
	};

	const req = { headers, rawBody, query: {}, url: 'https://example.org/hook' };
	expect(await contract.verify(req, secret)).toBe(true);
	expect(await contract.verify(req, 'wrong')).toBe(false);
	expect(contract.eventName(req)).toBe('messages.sent');
	const result = await processWebhook(app, headers, rawBody);
	expect(result.response).toMatchObject({ success: true });
	expect(after).toHaveBeenCalledTimes(1);
	expect(after.mock.calls[0]![1]).toMatchObject({ data: expected });
	expect(JSON.stringify(after.mock.calls[0]![1].data)).not.toContain(
		'private@example.org',
	);
});

// One delivery per event, from the schemas Novu publishes under x-webhooks.
const examples: Record<string, Record<string, unknown>> = JSON.parse(
	readFileSync(join(__dirname, 'webhook-examples.json'), 'utf8'),
); // Each event has its own fields.
it('matches the signature published in the Novu docs', () => {
	// https://docs.novu.co/platform/developer/webhooks, with the key of the Svix example it quotes
	expect(
		createHmac(
			'sha256',
			Buffer.from('MfKQ9r8GKYqrTwjUPD8ILPZIo2LaLaSw', 'base64'),
		)
			.update('msg_p5jXN8AQM9LWM0D4loKWxJek.1614265330.{"test": 2432232314}')
			.digest('base64'),
	).toBe('g0hM9SsE+OTPJTGt/tmIKtSyZlE3uFJELVlNIOLJ1OE=');
});
it('refuses old, altered and foreign deliveries', async () => {
	const rawBody = JSON.stringify(examples['message.sent']);
	const good = {
		headers: sign(rawBody),
		rawBody,
		query: {},
		url: 'https://example.org',
	};
	expect(await contract.verify(good, secret)).toBe(true);
	expect(
		await contract.verify({ ...good, rawBody: rawBody + ' ' }, secret),
	).toBe(false);
	expect(
		await contract.verify(
			{ ...good, headers: sign(rawBody, Date.now() / 1000 - 600) },
			secret,
		),
	).toBe(false);
	const old = sign(rawBody);
	expect(
		await contract.verify(
			{
				...good,
				headers: {
					'svix-id': old['webhook-id'],
					'svix-timestamp': old['webhook-timestamp'],
					'svix-signature': 'v1,AAAA ' + old['webhook-signature'],
				},
			},
			secret,
		),
	).toBe(true);
	const foreign = JSON.stringify({
		type: 'message.sent',
		data: { id: 'msg_1' },
	});
	expect(
		contract.eventName({ ...good, headers: sign(foreign), rawBody: foreign }),
	).toBeFalsy();
});
it('passes on an incoming email so it can be answered', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			novu({
				webhookSecret: secret,
				webhookHooks: { emails: { received: { after } } },
			}),
		],
	});
	const rawBody = JSON.stringify(examples['email.received']);
	await processWebhook(app, sign(rawBody), rawBody);
	expect(after.mock.calls[0]![1].data).toMatchObject({
		address: 'support@mail.yourcompany.com',
		mail: {
			from: [{ address: 'user@example.com', name: 'Jane' }],
			subject: 'Re: Your order',
			text: 'Thanks, that helps!',
		},
	});
});

it('publishes the record a before hook receives, for every event', async () => {
	const bodies = Object.values(examples);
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
				novu({
					webhookSecret: secret,
					webhookHooks: { [group!]: { [action!]: { before } } },
				}),
			],
		});
		const { response } = await processWebhook(app, sign(rawBody), rawBody);
		expect(response).toMatchObject({ success: true });
		const { payload } = before.mock.calls[0]![1];
		expect(webhookSchemas[path]!.payload.parse(payload)).toEqual(payload);
		seen.add(path);
	}
	expect([...seen].sort()).toEqual(Object.keys(webhookSchemas).sort());
});
