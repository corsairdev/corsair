import { createCorsair } from 'corsair/core';
import { zyte } from './index';

const key = process.env.ZYTE_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Zyte live tests. Set ZYTE_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Zyte live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [zyte({ key })] });
		const result = await corsair.zyte.api.pages.getHttpResponse({
			url: 'https://toscrape.com/',
		});
		expect(result.statusCode).toBeDefined();
	});
});
