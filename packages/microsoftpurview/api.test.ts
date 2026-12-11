import { createCorsair } from 'corsair/core';
import { microsoftpurview } from './index';

const key = process.env.MICROSOFTPURVIEW_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Microsoft Purview live tests. Set MICROSOFTPURVIEW_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Microsoft Purview live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({
			plugins: [microsoftpurview({ key, authType: 'api_key' })],
		});
		const result = await corsair.microsoftpurview.api.retentionLabels.list({
			top: 1,
		});
		expect(result).toHaveProperty('value');
	});
});
