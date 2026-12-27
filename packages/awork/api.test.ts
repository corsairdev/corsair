import { createCorsair } from 'corsair/core';
import { awork } from './index';

const key = process.env.AWORK_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the awork live check. Set AWORK_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [awork({ key })] });
		expect(await app.awork.api.users.me({})).toBeDefined();
	},
	65_000,
);
