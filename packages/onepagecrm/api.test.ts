import { createCorsair } from 'corsair/core';
import { onepagecrm } from './index';

const key = process.env.ONEPAGECRM_API_KEY;
const userId = process.env.ONEPAGECRM_USER_ID;
const enabled = key && userId;
if (!enabled)
	process.stderr.write(
		'Skipping OnePageCRM live read. Set ONEPAGECRM_API_KEY and ONEPAGECRM_USER_ID to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks a real account with the read-only Connect operation',
	async () => {
		const app = createCorsair({ plugins: [onepagecrm({ key, userId })] });
		expect(await app.onepagecrm.api.users.list({})).toBeDefined();
	},
	65000,
);
