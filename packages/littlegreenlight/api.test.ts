import { createCorsair } from 'corsair/core';
import { littlegreenlight } from './index';

const key = process.env.LITTLEGREENLIGHT_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Little Green Light live check. Set LITTLEGREENLIGHT_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [littlegreenlight({ key })] });
		expect(
			await app.littlegreenlight.api.giftTypes.list({ limit: 1 }),
		).toBeDefined();
	},
	65_000,
);
