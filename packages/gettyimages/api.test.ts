import { createCorsair } from 'corsair/core';
import { gettyimages } from './index';

const enabled = process.env.CORSAIR_PLUGIN_LIVE === '1';
const key = enabled ? process.env.GETTYIMAGES_API_KEY : undefined;
const apiSecret = enabled ? process.env.GETTYIMAGES_API_SECRET : undefined;
if (!key || !apiSecret)
	process.stderr.write(
		'Skipping Getty Images live tests. Set CORSAIR_PLUGIN_LIVE=1, GETTYIMAGES_API_KEY and GETTYIMAGES_API_SECRET.\n',
	);

(key && apiSecret ? describe : describe.skip)('Getty Images live API', () => {
	it('searches the creative media catalog', async () => {
		const { api } = createCorsair({
			plugins: [gettyimages({ key, apiSecret })],
		}).gettyimages;
		await expect(
			api.images.searchCreative({ phrase: 'mountain landscape', page_size: 1 }),
		).resolves.toMatchObject({ images: expect.any(Array) });
	});
});
