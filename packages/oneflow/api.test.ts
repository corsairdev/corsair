import { createCorsair } from 'corsair/core';
import { oneflow } from './index';

const key = process.env.ONEFLOW_API_KEY?.trim();
const userEmail = process.env.ONEFLOW_USER_EMAIL?.trim();
const enabled = Boolean(key && userEmail);
if (!enabled)
	process.stderr.write(
		'Skipping live oneflow read. Set ONEFLOW_API_KEY and ONEFLOW_USER_EMAIL to run it.\n',
	);
(enabled ? it : it.skip)(
	'verifies the connected account through an authenticated read',
	async () => {
		const api = createCorsair({
			plugins: [oneflow({ key, userEmail, permissions: { mode: 'readonly' } })],
		}).oneflow.api;
		const result = await api.contracts.getContracts({ limit: 1 });
		expect(result).toBeDefined();
	},
	70000,
);
