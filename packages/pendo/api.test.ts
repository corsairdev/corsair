import { createCorsair } from 'corsair/core';
import { pendo } from './index';

const key = process.env.PENDO_INTEGRATION_KEY;
if (!key)
	process.stderr.write(
		'Skipping Pendo live tests. Set PENDO_INTEGRATION_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Pendo Engage live API', () => {
	it('checks the integration key without changing subscription data', async () => {
		const client = createCorsair({
			plugins: [pendo({ key, apiOrigin: process.env.PENDO_API_ORIGIN })],
		});
		await expect(
			client.pendo.api.integrationKeys.verify({}),
		).resolves.toMatchObject({ valid: true });
	});
});
