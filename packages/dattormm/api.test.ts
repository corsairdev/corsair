import { createCorsair } from 'corsair/core';
import type { DattoRmmPluginOptions } from './index';
import { dattormm } from './index';

const apiAccessKey = process.env.DATTORMM_API_ACCESS_KEY;
const apiSecretKey = process.env.DATTORMM_API_SECRET_KEY;
const platform = process.env
	.DATTORMM_PLATFORM as DattoRmmPluginOptions['platform'];
const configured = Boolean(apiAccessKey && apiSecretKey && platform);

if (!configured)
	process.stderr.write(
		'Skipping Datto RMM live tests. Set DATTORMM_API_ACCESS_KEY, DATTORMM_API_SECRET_KEY and DATTORMM_PLATFORM to enable them.\n',
	);
(configured ? describe : describe.skip)('Datto RMM live API', () => {
	it('lists managed sites', async () => {
		const corsair = createCorsair({
			plugins: [dattormm({ apiAccessKey, apiSecretKey, platform })],
		});
		expect(await corsair.dattormm.api.sites.list({ page: 1, max: 10 })).toEqual(
			expect.objectContaining({ sites: expect.any(Array) }),
		);
	});
});
