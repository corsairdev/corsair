import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { openproject } from './index';
import { webhookContract as contract } from './webhooks';

const secret = randomBytes(24).toString('hex');
it('routes signed events by the original bytes', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			openproject({
				webhookSecret: secret,
				webhookHooks: { workPackage: { created: { after } } },
			}),
		],
	});
	const rawBody = JSON.stringify({
		action: 'work_package:created',
		work_package: { id: 42, subject: 'private title' },
	});
	// https://github.com/opf/openproject/blob/dev/modules/webhooks/app/workers/represented_webhook_job.rb
	const headers = {
		'x-op-signature':
			'sha1=' +
			createHmac('sha1', secret).update(Buffer.from(rawBody)).digest('hex'),
	};
	const req = {
		headers,
		rawBody,
		query: {},
		url: 'https://example.org/receiver',
	};
	expect(await contract.verify(req, secret)).toBe(true);
	expect(
		await contract.verify({ ...req, rawBody: rawBody + ' ' }, secret),
	).toBe(false);
	expect(contract.eventName(req)).toBe('workPackage.created');
	await processWebhook(app, headers, rawBody);
	expect(after.mock.calls[0]?.[1].data).toEqual({
		kind: 'work_package:created',
		id: 42,
	});
});
