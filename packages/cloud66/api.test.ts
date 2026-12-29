import { createCorsair } from 'corsair/core';
import { cloud66 } from './index';

const key = process.env.CLOUD66_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Cloud 66 live tests. Set CLOUD66_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Cloud 66 live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [cloud66({ key })] });
		const result = await corsair.cloud66.api.account.verify({});
		expect(result.ok).toBeDefined();
	});
});
