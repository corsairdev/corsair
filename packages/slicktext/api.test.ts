import { createCorsair } from 'corsair/core';
import { slicktext } from './index';

const key = process.env.SLICKTEXT_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the SlickText live check. Set SLICKTEXT_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [slicktext({ key })] });
		expect(await app.slicktext.api.brand.get({})).toBeDefined();
	},
	65_000,
);
