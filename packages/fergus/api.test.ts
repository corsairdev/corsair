import { createCorsair } from 'corsair/core';
import { fergus } from './index';

const key = process.env.FERGUS_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Fergus live check. Set FERGUS_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [fergus({ key })] });
		expect(await app.fergus.api.account.get({})).toBeDefined();
	},
	65_000,
);
