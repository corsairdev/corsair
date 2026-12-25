import { createCorsair } from 'corsair/core';
import { waitwhile } from './index';

const key = process.env.WAITWHILE_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Waitwhile live check. Set WAITWHILE_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [waitwhile({ key })] });
		expect(await app.waitwhile.api.locations.list({ limit: 1 })).toBeDefined();
	},
	65_000,
);
