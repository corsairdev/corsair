import { createCorsair } from 'corsair/core';
import { trengo } from './index';

const key = process.env.TRENGO_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Trengo live check. Set TRENGO_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [trengo({ key })] });
		expect(await app.trengo.api.users.list({ take: 1 })).toBeDefined();
	},
	65_000,
);
