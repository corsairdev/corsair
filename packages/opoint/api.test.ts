import { createCorsair } from 'corsair/core';
import { opoint } from './index';

const key = process.env.OPOINT_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Opoint live tests. Set OPOINT_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Opoint live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [opoint({ key })] });
		const result = await corsair.opoint.api.safeFeeds.list({});
		expect(Array.isArray(result) && result.length > 0).toBe(true);
	});
});
