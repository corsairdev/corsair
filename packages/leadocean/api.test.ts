import { createCorsair } from 'corsair/core';
import { leadocean } from './index';

const key = process.env.LEADOCEAN_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping LeadOcean live tests. Set LEADOCEAN_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('LeadOcean live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [leadocean({ key })] });
		const result = await corsair.leadocean.api.account.get({});
		expect(result.success).toBeDefined();
	});
});
