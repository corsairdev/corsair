import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { openproject } from './index';
import { webhookContract as contract, parse } from './webhooks';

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

it('keeps work package IDs from attachment containers', async () => {
	const data = await contractEvent();
	expect(data).toMatchObject({ workPackageId: '42' });
});
async function contractEvent(href: string | null = '/api/v3/work_packages/42') {
	const { webhooks } = await import('./webhooks');
	const result = await webhooks.attachment.created.handler(
		{ key: secret } as never,
		{
			hubVerified: true,
			headers: {},
			query: {},
			payload: {
				action: 'attachment:created',
				attachment: {
					id: 3,
					_links: { container: { href } },
				},
			},
		} as never,
	);
	return result.data;
}
it('accepts an attachment without a container', async () => {
	const data = await contractEvent(null);
	expect(data).toMatchObject({ id: 3, kind: 'attachment:created' });
	expect(data?.workPackageId).toBeUndefined();
});

it('reports the attachment, not the work package that comes with it', () => {
	const rawBody = JSON.stringify({
		action: 'attachment:created',
		work_package: { id: 42 },
		attachment: { id: 3 },
	});
	const event = parse(rawBody);
	expect(event).toMatchObject({ kind: 'attachment:created', id: 3 });
	expect(
		parse(
			JSON.stringify({
				action: 'work_package:updated',
				work_package: { id: 42 },
				project: { id: 7 },
			}),
		),
	).toMatchObject({ id: 42 });
});
