import { createCorsair } from 'corsair';
import type { ZohoCreatorRegion } from './index';
import { zohocreator } from './index';

const key = process.env.ZOHO_CREATOR_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'api.test.ts: Skipping Zoho Creator live tests. Set ZOHO_CREATOR_ACCESS_TOKEN.\n',
	);

(key ? describe : describe.skip)('Zoho Creator live API', () => {
	it('lists applications with the supplied access token', async () => {
		const corsair = createCorsair({
			plugins: [
				zohocreator({
					key,
					region: process.env.ZOHO_CREATOR_REGION as
						| ZohoCreatorRegion
						| undefined,
				}),
			],
		});
		const result = await corsair.zohocreator.api.applications.list({});
		expect(result).toMatchObject({ code: 3000 });
	});
});
