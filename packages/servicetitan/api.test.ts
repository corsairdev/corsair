import { createCorsair } from 'corsair/core';
import { servicetitan } from './index';

const enabled =
	process.env.SERVICETITAN_LIVE === '1' &&
	!!(
		process.env.SERVICETITAN_CLIENT_ID &&
		process.env.SERVICETITAN_CLIENT_SECRET &&
		process.env.SERVICETITAN_APP_KEY &&
		process.env.SERVICETITAN_TENANT_ID
	);
if (!enabled)
	process.stderr.write(
		'Skipping ServiceTitan read. Set SERVICETITAN_LIVE=1 and client ID, client secret, app key and tenant ID.\n',
	);
(enabled ? it : it.skip)(
	'reads one page of customers',
	async () => {
		const app = createCorsair({
			plugins: [
				servicetitan({
					key: process.env.SERVICETITAN_CLIENT_SECRET,
					clientId: process.env.SERVICETITAN_CLIENT_ID,
					tenantId: process.env.SERVICETITAN_TENANT_ID,
					appKey: process.env.SERVICETITAN_APP_KEY,
					environment:
						process.env.SERVICETITAN_ENVIRONMENT === 'integration'
							? 'integration'
							: 'production',
				}),
			],
		});
		const result = await app.servicetitan.api.customers.list({ pageSize: 1 });
		expect(Array.isArray(result.data)).toBe(true);
	},
	65000,
);
