import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { sumble } from './index';
import fixtures from './webhook-fixtures.json';
import { matchSumbleTenantWebhook, verifySumbleSignature } from './webhooks';

const secret = `whsec_${Buffer.from('mock-sumble-secret').toString('base64')}`;
const otherSecret = `whsec_${Buffer.from('mock-other-secret').toString('base64')}`;

function sign(
	raw: string,
	key = secret,
	timestamp = Math.floor(Date.now() / 1000),
) {
	const { id } = JSON.parse(raw);
	const mac = createHmac('sha256', Buffer.from(key.slice(6), 'base64'))
		.update(`${id}.${timestamp}.${raw}`)
		.digest('base64');
	return {
		'webhook-id': id,
		'webhook-timestamp': String(timestamp),
		'webhook-signature': `v1,${mac}`,
	};
}

it.each(fixtures)(
	'dispatches the published $type event and accepts a verified Hub retry',
	async (event) => {
		const corsair = createCorsair({
			plugins: [sumble({ webhookSecret: secret })],
		});
		const raw = JSON.stringify(event, null, 2);
		const action =
			event.type === 'signal.raw.created'
				? 'signals.rawCreated'
				: 'signals.priorityCreated';
		await expect(
			processWebhook(corsair, sign(raw), raw),
		).resolves.toMatchObject({
			action,
			response: { success: true },
			body: event,
		});
		await expect(
			processWebhook(corsair, {}, raw, undefined, {
				plugin: 'sumble',
				hubVerified: true,
			}),
		).resolves.toMatchObject({ action, response: { success: true } });
	},
);

it('accepts either rotated signature but rejects stale timestamps, body changes, and a false header ID', () => {
	const payload = fixtures[0]!;
	const raw = JSON.stringify(payload, null, 2);
	const now = Math.floor(Date.now() / 1000);
	const headers = sign(raw, secret, now);
	const first = sign(raw, otherSecret, now)['webhook-signature'];
	const rotated = {
		...headers,
		'webhook-signature': `${first} ${headers['webhook-signature']}`,
	};
	expect(
		verifySumbleSignature(
			{ payload, rawBody: raw, headers: rotated },
			secret,
			now * 1000,
		),
	).toBe(true);
	expect(
		verifySumbleSignature(
			{ payload, rawBody: raw, headers: sign(raw, secret, now - 301) },
			secret,
			now * 1000,
		),
	).toBe(false);
	expect(
		verifySumbleSignature(
			{ payload, rawBody: JSON.stringify(payload), headers },
			secret,
			now * 1000,
		),
	).toBe(false);
	expect(
		verifySumbleSignature(
			{ payload, rawBody: raw, headers: { ...headers, 'webhook-id': 'wrong' } },
			secret,
			now * 1000,
		),
	).toBe(false);
});

it('routes by the webhook configuration ID and refuses another tenant’s signing secret', async () => {
	const original = sumble();
	const plugin = {
		...original,
		keyBuilder: async (
			...args: Parameters<NonNullable<typeof original.keyBuilder>>
		) =>
			args[1] === 'webhook'
				? (args[0] as { tenantId?: string }).tenantId === 'eu'
					? secret
					: otherSecret
				: (original.keyBuilder?.(...args) ?? ''),
	};
	const corsair = createCorsair({ plugins: [plugin], multiTenancy: true });
	const raw = JSON.stringify(fixtures[0]);
	expect(matchSumbleTenantWebhook({ headers: {}, body: fixtures[0] })).toEqual({
		linkType: 'webhook_routing_id',
		externalId: '42',
	});
	await expect(
		processWebhook(corsair, sign(raw), raw, { tenantId: 'eu' }),
	).resolves.toMatchObject({ response: { success: true } });
	await expect(
		processWebhook(corsair, sign(raw), raw, { tenantId: 'us' }),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
	await expect(
		processWebhook(corsair, sign(raw, otherSecret), raw, { tenantId: 'us' }),
	).resolves.toMatchObject({ response: { success: true } });
});

it('rejects the signature before running any application webhook hooks', async () => {
	const before = jest.fn((ctx, args) => ({
		ctx,
		args,
		continue: true as const,
	}));
	const after = jest.fn();
	const corsair = createCorsair({
		plugins: [
			sumble({
				webhookSecret: secret,
				webhookHooks: { signals: { rawCreated: { before, after } } },
			}),
		],
	});
	const raw = JSON.stringify(
		fixtures.find((event) => event.type === 'signal.raw.created'),
	);
	await expect(
		processWebhook(corsair, sign(raw, otherSecret), raw),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
	expect(before).not.toHaveBeenCalled();
	expect(after).not.toHaveBeenCalled();
	await expect(processWebhook(corsair, sign(raw), raw)).resolves.toMatchObject({
		response: { success: true },
	});
	expect(before).toHaveBeenCalledTimes(1);
	expect(after).toHaveBeenCalledTimes(1);
});
