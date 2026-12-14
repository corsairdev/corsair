import { createCorsair } from 'corsair/core';
import { dropleads } from './index';

const key = process.env.DROPLEADS_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping DropLeads live tests. Set DROPLEADS_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('DropLeads live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [dropleads({ key })] });
		const result = await corsair.dropleads.api.credits.getBalance({});
		expect(result.success).toBeDefined();
	});
});
