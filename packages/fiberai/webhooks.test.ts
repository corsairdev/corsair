import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { fiberai } from './index';
import fixtures from './webhook-fixtures.json';

const secret = 'mock-fiber-signing-key';
const other = 'mock-other-fiber-signing-key';
const wrapped = (value: string) =>
	'whsec_' + Buffer.from(value).toString('base64');

function headers(
	raw: string,
	signingKey = secret,
	timestamp = Math.floor(Date.now() / 1000),
) {
	const id = 'msg_mock_fiber_webhook';
	const mac = createHmac('sha256', signingKey)
		.update(`${id}.${timestamp}.${raw}`)
		.digest('base64');
	return {
		'svix-id': id,
		'svix-timestamp': String(timestamp),
		'svix-signature': `v1,${mac}`,
	};
}

it.each(fixtures)(
	'accepts the published $name body and its verified Hub retry',
	async ({ example }) => {
		const corsair = createCorsair({
			plugins: [fiberai({ webhookSecret: wrapped(secret) })],
		});
		const raw = JSON.stringify(example, null, 2);
		await expect(
			processWebhook(corsair, headers(raw), raw),
		).resolves.toMatchObject({
			action: 'events.received',
			response: { success: true },
		});
		await expect(
			processWebhook(corsair, {}, raw, undefined, {
				plugin: 'fiberai',
				hubVerified: true,
			}),
		).resolves.toMatchObject({
			action: 'events.received',
			response: { success: true },
		});
	},
);

it('requires the signing secret that belongs to the callback tenant', async () => {
	const base = fiberai();
	const plugin = {
		...base,
		keyBuilder: async (
			...args: Parameters<NonNullable<typeof base.keyBuilder>>
		) =>
			args[1] === 'webhook'
				? wrapped(
						(args[0] as { tenantId?: string }).tenantId === 'a'
							? secret
							: other,
					)
				: (base.keyBuilder?.(...args) ?? ''),
	};
	const corsair = createCorsair({ plugins: [plugin], multiTenancy: true });
	const raw = JSON.stringify(fixtures[0]?.example);
	await expect(
		processWebhook(corsair, headers(raw), raw, { tenantId: 'a' }),
	).resolves.toMatchObject({ response: { success: true } });
	await expect(
		processWebhook(corsair, headers(raw), raw, { tenantId: 'b' }),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
	await expect(
		processWebhook(corsair, headers(raw, other), raw, { tenantId: 'b' }),
	).resolves.toMatchObject({ response: { success: true } });
});

it('requires verification before invoking configured hooks', async () => {
	const before = jest.fn((ctx, args) => ({
		ctx,
		args,
		continue: true as const,
	}));
	const after = jest.fn();
	const corsair = createCorsair({
		plugins: [
			fiberai({
				webhookSecret: wrapped(secret),
				webhookHooks: { events: { received: { before, after } } },
			}),
		],
	});
	const raw = JSON.stringify(fixtures[0]?.example);
	await expect(
		processWebhook(corsair, headers(raw, other), raw),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
	expect(before).not.toHaveBeenCalled();
	expect(after).not.toHaveBeenCalled();
	await expect(
		processWebhook(corsair, headers(raw), raw),
	).resolves.toMatchObject({ response: { success: true } });
	expect(before).toHaveBeenCalledTimes(1);
	expect(after).toHaveBeenCalledTimes(1);
});
