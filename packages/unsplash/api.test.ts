import { createCorsair } from 'corsair/core';
import { unsplash } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.UNSPLASH_ACCESS_KEY
		: undefined;
if (!key)
	process.stderr.write(
		'Skipping Unsplash live tests. Set CORSAIR_PLUGIN_LIVE=1 and UNSPLASH_ACCESS_KEY.\n',
	);

(key ? describe : describe.skip)('Unsplash live API', () => {
	it('searches public Unsplash photos', async () => {
		const { api } = createCorsair({ plugins: [unsplash({ key })] }).unsplash;
		await expect(
			api.photos.search({ query: 'office', per_page: 1 }),
		).resolves.toMatchObject({ data: { results: expect.any(Array) } });
	});
});
