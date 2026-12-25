import { createCorsair } from 'corsair/core';
import { zammad } from './index';

const baseUrl = process.env.ZAMMAD_BASE_URL;
const key = process.env.ZAMMAD_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Zammad live check. Set ZAMMAD_BASE_URL, ZAMMAD_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [zammad({ baseUrl, key })] });
		expect(await app.zammad.api.users.getMe({})).toBeDefined();
	},
	65_000,
);
