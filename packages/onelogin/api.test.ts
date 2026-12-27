import { createCorsair } from 'corsair/core';
import { onelogin } from './index';

const key = process.env.ONELOGIN_API_KEY;
const clientId = process.env.ONELOGIN_CLIENT_ID;
const subdomain = process.env.ONELOGIN_SUBDOMAIN;
if (!(key && clientId && subdomain))
	process.stderr.write(
		'Skipping live OneLogin check. Set ONELOGIN_API_KEY and ONELOGIN_CLIENT_ID and ONELOGIN_SUBDOMAIN to enable it.\n',
	);
(key && clientId && subdomain ? it : it.skip)(
	'checks a key on one read',
	async () => {
		const app = createCorsair({
			plugins: [onelogin({ key, clientId, subdomain })],
		});
		expect(
			await app.onelogin.api.users.list({ email: '*@example.com', limit: 20 }),
		).toBeDefined();
	},
);
