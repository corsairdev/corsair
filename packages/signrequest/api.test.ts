import { createCorsair } from 'corsair/core';
import { signrequest } from './index';

const key = process.env.SIGNREQUEST_API_KEY?.trim();
const enabled = Boolean(key);
if (!enabled)
	process.stderr.write(
		'Skipping live signrequest read. Set SIGNREQUEST_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'verifies the connected account through an authenticated read',
	async () => {
		const api = createCorsair({
			plugins: [signrequest({ key, permissions: { mode: 'readonly' } })],
		}).signrequest.api;
		const result = await api.teams.list({});
		expect(result).toBeDefined();
	},
	70000,
);
