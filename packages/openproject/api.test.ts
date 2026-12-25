import { createCorsair } from 'corsair/core';
import { openproject } from './index';

const key = process.env.OPENPROJECT_API_KEY;
const baseUrl = process.env.OPENPROJECT_BASE_URL;
const enabled = key && baseUrl;
if (!enabled)
	process.stderr.write(
		'Skipping OpenProject live read. Set OPENPROJECT_API_KEY, OPENPROJECT_BASE_URL to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks a real account with the read-only Connect operation',
	async () => {
		const app = createCorsair({ plugins: [openproject({ key, baseUrl })] });
		expect(await app.openproject.api.users.get({ id: 'me' })).toBeDefined();
	},
	65000,
);
