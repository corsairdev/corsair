import { createHash, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { oneflow } from './index';
import { events } from './webhooks';

const secret = randomBytes(32).toString('base64');
const plugin = oneflow({ webhookSecret: secret });
const client = createCorsair({ plugins: [plugin] });
const contract = plugin.webhookContract!;
function delivery(event: string) {
	const stamp = String(Math.floor(Date.now() / 1000));
	const callback_id = event + '-' + stamp;
	const signature = createHash('sha1')
		.update(callback_id + secret)
		.digest('hex');
	const rawBody = JSON.stringify({
		callback_id,
		signature,
		contract: { email: 'private@example.org' },
	});
	return {
		rawBody,
		headers: {},
		query: {},
		url: 'https://example.org/callback',
	};
}
it.each(Object.entries(events))(
	'accepts a signed %s and routes it to %s',
	async (event, action) => {
		const req = delivery(event);
		expect(await contract.verify(req, secret)).toBe(true);
		expect(contract.eventName(req)).toBe(action);
		const result = await processWebhook(client, req.headers, req.rawBody);
		expect(result).toMatchObject({
			plugin: 'oneflow',
			action,
			response: { success: true },
		});
		expect(JSON.stringify(result.response)).not.toContain(
			'private@example.org',
		);
	},
);
it('rejects a wrong or missing secret and an unreadable envelope', async () => {
	const req = delivery(Object.keys(events)[0]!);
	expect(await contract.verify(req, secret + 'x')).toBe(false);
	expect(await contract.verify(req, '')).toBe(false);
	expect(await contract.verify({ ...req, rawBody: '{' }, secret)).toBe(false);
});
