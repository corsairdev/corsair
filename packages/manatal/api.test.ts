import { createCorsair } from 'corsair/core';
import { manatal } from './index';

const key = process.env.MANATAL_API_KEY?.trim();
const enabled = Boolean(key);
if (!enabled)
	process.stderr.write(
		'Skipping live manatal read. Set MANATAL_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'verifies the connected account through an authenticated read',
	async () => {
		const api = createCorsair({
			plugins: [manatal({ key, permissions: { mode: 'readonly' } })],
		}).manatal.api;
		const result = await api.jobs.list({});
		expect(result).toBeDefined();
	},
	70000,
);
