import { createCorsair } from 'corsair/core';
import { payloadcms } from './index';

const baseUrl = process.env.PAYLOADCMS_BASE_URL;
const key = process.env.PAYLOADCMS_API_KEY;
const usersCollection = process.env.PAYLOADCMS_USERS_COLLECTION;
const apiPath = process.env.PAYLOADCMS_API_PATH;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Payload live check. Set PAYLOADCMS_BASE_URL, PAYLOADCMS_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [payloadcms({ baseUrl, key, usersCollection, apiPath })],
		});
		expect(await app.payloadcms.api.account.getMe({})).toBeDefined();
	},
	65_000,
);
