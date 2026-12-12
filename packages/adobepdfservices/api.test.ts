import { createCorsair } from 'corsair/core';
import { adobepdfservices } from './index';

const key = process.env.ADOBEPDFSERVICES_API_KEY;
const clientId = process.env.ADOBEPDFSERVICES_CLIENT_ID;
const assetId = process.env.ADOBEPDFSERVICES_ASSET_ID;
if (!key || !clientId || !assetId) {
	process.stderr.write(
		'Skipping Adobe PDF Services live tests. Set ADOBEPDFSERVICES_API_KEY, ADOBEPDFSERVICES_CLIENT_ID, and ADOBEPDFSERVICES_ASSET_ID to enable them.\n',
	);
}
(key && clientId && assetId ? describe : describe.skip)(
	'Adobe PDF Services live API',
	() => {
		it('reads the metadata for an existing test asset', async () => {
			const corsair = createCorsair({
				plugins: [adobepdfservices({ key, clientId })],
			});
			const output = await corsair.adobepdfservices.api.assets.getMetadata({
				assetId: assetId ?? '',
			});
			expect(output).toBeDefined();
		});
	},
);
