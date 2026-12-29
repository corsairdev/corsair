import { createCorsair } from 'corsair/core';
import { mandrill } from './index';

const key = process.env.MANDRILL_API_KEY?.trim();
const enabled = Boolean(key);
if (!enabled)
	process.stderr.write(
		'Skipping live mandrill read. Set MANDRILL_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'verifies the connected account through an authenticated read',
	async () => {
		const api = createCorsair({
			plugins: [mandrill({ key, permissions: { mode: 'readonly' } })],
		}).mandrill.api;
		const result = await api.users.ping({});
		expect(result).toBeDefined();
	},
	70000,
);
