import { createCorsair } from 'corsair/core';
import { authentik } from './index';

const baseUrl = process.env.AUTHENTIK_BASE_URL;
const key = process.env.AUTHENTIK_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the authentik live check. Set AUTHENTIK_BASE_URL, AUTHENTIK_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [authentik({ baseUrl, key })] });
		expect(await app.authentik.api.account.get({})).toBeDefined();
	},
	65_000,
);
