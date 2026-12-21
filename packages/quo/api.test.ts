import { createCorsair } from 'corsair/core';
import { quo } from './index';

const key = process.env.QUO_API_KEY?.trim();
const enabled = Boolean(key);
if (!enabled)
	process.stderr.write('Skipping live quo read. Set QUO_API_KEY to run it.\n');
(enabled ? it : it.skip)(
	'verifies the connected account through an authenticated read',
	async () => {
		const api = createCorsair({
			plugins: [quo({ key, permissions: { mode: 'readonly' } })],
		}).quo.api;
		const result = await api.users.listUsers({ limit: 1 });
		expect(result).toBeDefined();
	},
	70000,
);
