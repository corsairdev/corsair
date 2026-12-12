import { createCorsair } from 'corsair/core';
import { reversecontact } from './index';

const key = process.env.REVERSECONTACT_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Reverse Contact live tests. Set REVERSECONTACT_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Reverse Contact live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [reversecontact({ key })] });
		const result = await corsair.reversecontact.api.credits.getUsage({});
		expect(result.quotas).toBeDefined();
	});
});
