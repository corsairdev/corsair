import { createCorsair } from 'corsair/core';
import { glean } from './index';

const serverUrl = process.env.GLEAN_SERVER_URL;
const key = serverUrl && process.env.GLEAN_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Glean live tests. Set GLEAN_SERVER_URL and GLEAN_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Glean live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [glean({ key, serverUrl })] });
		const result = await corsair.glean.api.documents.search({
			query: 'quarterly planning',
		});
		expect('results' in result && Array.isArray(result.results)).toBe(true);
	});
});
