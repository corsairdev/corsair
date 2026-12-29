import { createHash, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { seventeentrack } from './index';
import { webhookContract as contract, webhooks } from './webhooks';

const key = randomBytes(20).toString('hex');
const req = { query: {}, url: 'https://example.org/notify' };
it('accepts the exact example from the Air Cargo webhook guide', async () => {
	const rawBody =
		'{"event":"AWB_STOPPED","data":{"number":"180-33560461","icao":"KAL","tag":""}}';
	const headers = {
		sign: '7100ccc11f0a91a1aaf527e74edb8b1a332dc14c5566cfd92ec2dcff796ccf67',
	};
	expect(
		await contract.verify({ ...req, rawBody, headers }, '123456ABCDEF'),
	).toBe(true);
});
it.each([
	['TRACKING_UPDATED', 'tracking.updated'],
	['TRACKING_STOPPED', 'tracking.stopped'],
	['AWB_UPDATED', 'airCargo.updated'],
	['AWB_STOPPED', 'airCargo.stopped'],
])(
	'accepts a signed %s event without returning the recipient data',
	async (event, action) => {
		const payload = {
			event,
			data: {
				number: event.startsWith('AWB') ? '172-56846414' : 'RR123456789CN',
				carrier: 3011,
				tag: 'private',
			},
		};
		const rawBody = JSON.stringify(payload);
		const headers = {
			Sign: createHash('sha256')
				.update(rawBody + '/' + key)
				.digest('hex'),
		};
		const delivery = { ...req, headers, rawBody };
		expect(contract.eventName(delivery)).toBe(action);
		expect(
			await contract.verify({ ...delivery, rawBody: rawBody + ' ' }, key),
		).toBe(false);
		expect(
			await contract.verify(
				{ ...delivery, headers: { ...headers, sign: headers.Sign } },
				key,
			),
		).toBe(false);
		const before = jest.fn(async (ctx: object, args: object) => ({
			ctx,
			args,
			continue: true as const,
		}));
		const [group, operation] = action.split('.');
		const client = createCorsair({
			plugins: [
				seventeentrack({
					key,
					webhookHooks: { [group!]: { [operation!]: { before } } } as never,
				}),
			],
		});
		await processWebhook(client, headers, rawBody + ' ');
		expect(before).not.toHaveBeenCalled();
		expect(await processWebhook(client, headers, rawBody)).toMatchObject({
			action,
			response: { success: true },
		});
		expect(before).toHaveBeenCalledTimes(1);
		const result = await Reflect.get(
			Reflect.get(webhooks, group!),
			operation!,
		).handler({ key }, { ...delivery, payload });
		expect(result.data.data.number).toBe(payload.data.number);
		expect(result.data.data).not.toHaveProperty('tag');
	},
);
