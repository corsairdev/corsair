import { createCorsair } from 'corsair/core';
import { qualtrics } from './index';

const enabled = process.env.CORSAIR_PLUGIN_LIVE === '1';
const key = enabled ? process.env.QUALTRICS_API_TOKEN : undefined;
const datacenter = enabled ? process.env.QUALTRICS_DATACENTER : undefined;
if (!key || !datacenter)
	process.stderr.write(
		'Skipping Qualtrics live tests. Set CORSAIR_PLUGIN_LIVE=1, QUALTRICS_API_TOKEN and QUALTRICS_DATACENTER.\n',
	);

(key && datacenter ? describe : describe.skip)('Qualtrics live API', () => {
	it('lists surveys visible to the account', async () => {
		const { api } = createCorsair({
			plugins: [qualtrics({ key, datacenter })],
		}).qualtrics;
		await expect(api.surveys.list({ offset: 0 })).resolves.toMatchObject({
			result: { elements: expect.any(Array) },
		});
	});
});
