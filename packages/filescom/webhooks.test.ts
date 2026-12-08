import { createHmac } from 'node:crypto';
import type { FilesComContext } from './index';
import {
	filescomWebhooks,
	matchFilesComTenant,
	verifyFilesComSignature,
} from './webhooks';

const secret = 'filescom-fixture';
const ctx = { key: secret } as FilesComContext;
const ev2 = {
	attemptId: '1dfj1pgm-1',
	accountName: 'testsite',
	eventTimestamp: '2023-04-17T15:41:52-04:00',
	event: 'resources.upload',
	protocol: 'web',
	eventData: { resources: { name: 'Pics_2.png' }, extension: true },
};
const ev1 = {
	accountname: 'testsite',
	operation: 'Download',
	protocol: 'web',
	path: '/Aboodabha/Pics_2.png',
	sourcepath: null,
	attempt: 1,
	attemptId: '1df19v0v-1',
};

it.each([ev1, ev2])(
	'routes Files.com folder deliveries and returns the complete JSON payload',
	async (payload) => {
		const rawBody = JSON.stringify(payload, null, 2);
		const signature = createHmac('sha256', secret)
			.update(rawBody)
			.digest('hex');
		const headers = { 'x-files-signature-v2': signature };
		expect(matchFilesComTenant({ headers, body: payload })).toEqual({
			linkType: 'site_subdomain',
			externalId: 'testsite',
		});
		await expect(
			filescomWebhooks.folderActivity.handler(ctx, {
				headers,
				payload,
				rawBody,
			}),
		).resolves.toEqual({ success: true, data: payload });
		await expect(
			filescomWebhooks.folderActivity.handler(ctx, {
				headers,
				payload,
				rawBody: JSON.stringify(payload),
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
		await expect(
			filescomWebhooks.folderActivity.handler(ctx, {
				headers: { 'x-files-signature': signature },
				payload,
				rawBody,
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
		expect(
			verifyFilesComSignature(secret, rawBody, signature.toUpperCase()),
		).toBe(false);
	},
);

it('accepts a Hub-verified folder event without a local signing secret', async () => {
	await expect(
		filescomWebhooks.folderActivity.handler({} as FilesComContext, {
			headers: {},
			payload: ev2,
			hubVerified: true,
		}),
	).resolves.toMatchObject({ success: true, data: ev2 });
});
