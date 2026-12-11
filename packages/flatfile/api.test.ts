import { createCorsair } from 'corsair/core';
import { flatfile } from './index';

const key = process.env.FLATFILE_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Flatfile live tests. Set FLATFILE_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Flatfile live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [flatfile({ key })] });
		const result = await corsair.flatfile.api.environments.list({
			pageSize: 1,
		});
		expect(result).toHaveProperty('data');
	});
});
