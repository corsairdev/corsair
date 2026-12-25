import { createCorsair } from 'corsair/core';
import { plunk } from './index';

const baseUrl = process.env.PLUNK_BASE_URL;
const key = process.env.PLUNK_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Plunk live check. Set PLUNK_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [plunk({ baseUrl, key })] });
		expect(
			await app.plunk.api.emails.verify({ email: 'hello@useplunk.com' }),
		).toBeDefined();
	},
	65_000,
);
