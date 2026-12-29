import { createCorsair } from 'corsair/core';
import { htmlcsstoimage } from './index';

const key = process.env.HTMLCSSTOIMAGE_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping HTML/CSS to Image live tests. Set HTMLCSSTOIMAGE_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('HTML/CSS to Image live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [htmlcsstoimage({ key })] });
		const result = await corsair.htmlcsstoimage.api.usage.get({});
		expect(result.data).toBeDefined();
	});
});
