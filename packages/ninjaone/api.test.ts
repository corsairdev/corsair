import { createCorsair } from 'corsair/core';
import type { NinjaOnePluginOptions } from './index';
import { ninjaone } from './index';

const clientId = process.env.NINJAONE_CLIENT_ID;
const clientSecret = process.env.NINJAONE_CLIENT_SECRET;
const region = process.env.NINJAONE_REGION as NinjaOnePluginOptions['region'];
const configured = Boolean(clientId && clientSecret);

if (!configured)
	process.stderr.write(
		'Skipping NinjaOne live tests. Set NINJAONE_CLIENT_ID and NINJAONE_CLIENT_SECRET to enable them.\n',
	);
(configured ? describe : describe.skip)('NinjaOne live API', () => {
	it('lists managed devices', async () => {
		const corsair = createCorsair({
			plugins: [ninjaone({ clientId, clientSecret, region })],
		});
		expect(await corsair.ninjaone.api.devices.list({ pageSize: 20 })).toEqual(
			expect.any(Array),
		);
	});
});
