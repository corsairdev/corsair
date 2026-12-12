import { createCorsair } from 'corsair/core';
import { matterport } from './index';

const key = process.env.MATTERPORT_API_KEY;
const apiSecret = process.env.MATTERPORT_API_SECRET;
if (!key || !apiSecret)
	process.stderr.write(
		'Skipping Matterport live tests. Set MATTERPORT_API_KEY and MATTERPORT_API_SECRET to enable them.\n',
	);

(key && apiSecret ? describe : describe.skip)(
	'Matterport live Model API',
	() => {
		it('lists models visible to the configured token', async () => {
			const api = createCorsair({ plugins: [matterport({ key, apiSecret })] })
				.matterport.api;
			await expect(api.models.list({ pageSize: 1 })).resolves.toMatchObject({
				totalResults: expect.any(Number),
			});
		}, 35_000);
	},
);
