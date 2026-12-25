import { createCorsair } from 'corsair/core';
import { fireflyiii } from './index';

const baseUrl = process.env.FIREFLYIII_BASE_URL;
const key = process.env.FIREFLYIII_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Firefly III live check. Set FIREFLYIII_BASE_URL, FIREFLYIII_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [fireflyiii({ baseUrl, key })] });
		expect(await app.fireflyiii.api.server.getUser({})).toBeDefined();
	},
	65_000,
);
