import { createCorsair } from 'corsair/core';
import { skyvern } from './index';

const key = process.env.SKYVERN_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Skyvern live tests. Set SKYVERN_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Skyvern live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [skyvern({ key })] });
		const result = await corsair.skyvern.api.folders.list({
			page: 1,
			page_size: 10,
		});
		expect(Array.isArray(result)).toBe(true);
	});
});
