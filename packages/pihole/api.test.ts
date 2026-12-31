import { createCorsair } from 'corsair/core';
import { pihole } from './index';

const baseUrl = process.env.PIHOLE_BASE_URL;
const key = process.env.PIHOLE_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Pi-hole live check. Set PIHOLE_BASE_URL, PIHOLE_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [pihole({ baseUrl, key })] });
		expect(await app.pihole.api.blocking.get({})).toBeDefined();
	},
	65_000,
);
