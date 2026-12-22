import { createCorsair } from 'corsair/core';
import { configcat } from './index';

it('accepts a Hub-verified configs.changed without a signing key', async () => {
	const { webhooks } = createCorsair({ plugins: [configcat()] }).configcat;
	await expect(
		webhooks.configs.changed.handler({
			hubVerified: true,
			headers: {
				'x-configcat-webhook-id': '4c1f0d2e9b8a47f6a5e3d2c1b0a99887',
				'x-configcat-webhook-timestamp': '1796741126',
			},
			payload: {
				configName: 'Main Config',
				environmentName: 'Test Environment',
				changeDetails: [
					{
						settingKey: 'checkoutRedesign',
						event: 'changed',
						details: 'checkoutRedesign: false ➔ true',
					},
				],
			},
		}),
	).resolves.toMatchObject({
		success: true,
		data: { configName: 'Main Config' },
	});
});

it('keeps a plain-text body template as body', async () => {
	const { webhooks } = createCorsair({ plugins: [configcat()] }).configcat;
	await expect(
		webhooks.configs.changed.handler({
			hubVerified: true,
			headers: {
				'x-configcat-webhook-id': '4c1f0d2e9b8a47f6a5e3d2c1b0a99887',
				'x-configcat-webhook-timestamp': '1796741126',
			},
			payload: 'Main Config changed in Test Environment',
			rawBody: 'Main Config changed in Test Environment',
		}),
	).resolves.toMatchObject({
		success: true,
		data: { body: 'Main Config changed in Test Environment' },
	});
});
