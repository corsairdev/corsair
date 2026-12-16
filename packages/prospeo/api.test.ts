import { createCorsair } from 'corsair/core';
import { prospeo } from './index';

const key = process.env.PROSPEO_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Prospeo live tests. Set PROSPEO_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Prospeo live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [prospeo({ key })] });
		const result = await corsair.prospeo.api.account.get({});
		expect(result.response).toBeDefined();
	});
});
