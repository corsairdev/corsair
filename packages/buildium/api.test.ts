import { createCorsair } from 'corsair/core';
import { buildium } from './index';

const key = process.env.BUILDIUM_API_KEY;
const clientId = process.env.BUILDIUM_CLIENT_ID;
const enabled = key && clientId;
if (!enabled)
	process.stderr.write(
		'Skipping Buildium live read. Set BUILDIUM_API_KEY, BUILDIUM_CLIENT_ID to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks a real account with the read-only Connect operation',
	async () => {
		const app = createCorsair({ plugins: [buildium({ key, clientId })] });
		expect(await app.buildium.api.account.get({})).toBeDefined();
	},
	65000,
);
