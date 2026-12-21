import { createCorsair } from 'corsair/core';
import { housecallpro } from './index';

const enabled =
	process.env.HOUSECALLPRO_LIVE === '1' && !!process.env.HOUSECALLPRO_API_KEY;
if (!enabled)
	process.stderr.write(
		'Skipping Housecall Pro read. Set HOUSECALLPRO_LIVE=1 and HOUSECALLPRO_API_KEY.\n',
	);
(enabled ? it : it.skip)(
	'reads the connected company',
	async () => {
		const app = createCorsair({
			plugins: [housecallpro({ key: process.env.HOUSECALLPRO_API_KEY })],
		});
		const result = await app.housecallpro.api.company.get({});
		expect(typeof result.id).toBe('string');
	},
	35000,
);
