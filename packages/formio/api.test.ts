import { createCorsair } from 'corsair/core';
import { formio } from './index';

const baseUrl = process.env.FORMIO_BASE_URL;
const key = process.env.FORMIO_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Form.io live check. Set FORMIO_BASE_URL, FORMIO_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [formio({ baseUrl, key })] });
		expect(await app.formio.api.roles.list({ limit: 1 })).toBeDefined();
	},
	65_000,
);
