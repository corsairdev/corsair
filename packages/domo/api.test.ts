import { createCorsair } from 'corsair/core';
import { domo } from './index';

const key = process.env.DOMO_CLIENT_SECRET;
const clientId = process.env.DOMO_CLIENT_ID;

if (!key || !clientId)
	process.stderr.write(
		'Skipping Domo live tests. Set DOMO_CLIENT_ID and DOMO_CLIENT_SECRET to enable them.\n',
	);

(key && clientId ? describe : describe.skip)('Domo live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({
			plugins: [domo({ key, clientId, scopes: 'data' })],
		});
		const result = await corsair.domo.api.datasets.list({ limit: 5 });
		expect(Array.isArray(result) && result.length > 0).toBe(true);
	});
});
