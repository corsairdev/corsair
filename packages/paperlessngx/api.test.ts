import { createCorsair } from 'corsair/core';
import { paperlessngx } from './index';

const baseUrl = process.env.PAPERLESSNGX_BASE_URL;
const key = process.env.PAPERLESSNGX_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Paperless-ngx live check. Set PAPERLESSNGX_BASE_URL, PAPERLESSNGX_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [paperlessngx({ baseUrl, key })] });
		expect(await app.paperlessngx.api.profile.get({})).toBeDefined();
	},
	65_000,
);
