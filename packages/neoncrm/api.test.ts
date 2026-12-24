import { createCorsair } from 'corsair/core';
import { neoncrm } from './index';

const key = process.env.NEONCRM_API_KEY;
const orgId = process.env.NEONCRM_ORG_ID;
const enabled = key && orgId;
if (!enabled)
	process.stderr.write(
		'Skipping Neon CRM live read. Set NEONCRM_API_KEY, NEONCRM_ORG_ID to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks a real account with the read-only Connect operation',
	async () => {
		const app = createCorsair({ plugins: [neoncrm({ key, orgId })] });
		expect(
			await app.neoncrm.api.properties.currentSystemUser({}),
		).toBeDefined();
	},
	65000,
);
