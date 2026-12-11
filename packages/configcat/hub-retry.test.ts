import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { configcat } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so the retry has to
// route without them.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json',
	'x-configcat-webhook-id': '4c1f0d2e9b8a47f6a5e3d2c1b0a99887',
	'x-configcat-webhook-timestamp': '1796741126',
	'x-configcat-webhook-signature-v1':
		'YIzyvMcuP4Jw4SOysrNqZ78rh4s8oWx2DEiznDxt5eI=',
};
const retryHeaders = Object.fromEntries(
	Object.entries(original).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
);

it('keeps the id and timestamp headers ConfigCat deliveries route on', () => {
	expect(Object.keys(retryHeaders)).toEqual([
		'content-type',
		'x-configcat-webhook-id',
		'x-configcat-webhook-timestamp',
	]);
});

it('routes a Hub retry of configs.changed that carries no signature header', async () => {
	const result = await processWebhook(
		createCorsair({ plugins: [configcat()] }),
		retryHeaders,
		JSON.stringify({
			configId: '08df5544-9488-400c-8792-046d83bca110',
			configName: 'Main Config',
			environmentId: '08df5544-9471-4788-8a95-2c9b8fb1b29d',
			environmentName: 'Test Environment',
			changeNotes: '',
			changedBy: 'Corsair Tests (corsair-tests@acme-corp.test)',
			changeDetails: [
				{
					settingKey: 'checkoutRedesign',
					event: 'changed',
					details: 'checkoutRedesign: false ➔ true',
				},
			],
		}),
		undefined,
		{ plugin: 'configcat', hubVerified: true },
	);
	expect(result).toMatchObject({
		plugin: 'configcat',
		action: 'configs.changed',
		response: { success: true },
	});
});
