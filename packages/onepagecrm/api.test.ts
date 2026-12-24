import { createCorsair } from 'corsair/core';
import { onepagecrm } from './index';

const key = process.env.ONEPAGECRM_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping OnePageCRM live read. Set ONEPAGECRM_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks a real account with the read-only Connect operation',
	async () => {
		const app = createCorsair({ plugins: [onepagecrm({ key })] });
		expect(await app.onepagecrm.api.users.list({})).toBeDefined();
	},
	65000,
);
