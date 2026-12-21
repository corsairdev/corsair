import { createCorsair } from 'corsair/core';
import { streak } from './index';

const key = process.env.STREAK_API_KEY?.trim();
const enabled = Boolean(key);
if (!enabled)
	process.stderr.write(
		'Skipping live streak read. Set STREAK_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'verifies the connected account through an authenticated read',
	async () => {
		const api = createCorsair({
			plugins: [streak({ key, permissions: { mode: 'readonly' } })],
		}).streak.api;
		const result = await api.users.getCurrentUser({});
		expect(result).toBeDefined();
	},
	70000,
);
