import { createCorsair } from 'corsair/core';
import { tavus } from './index';

const key = process.env.TAVUS_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Tavus live check. Set TAVUS_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [tavus({ key })] });
		expect(await app.tavus.api.pals.list({ limit: 1 })).toBeDefined();
	},
	65_000,
);
