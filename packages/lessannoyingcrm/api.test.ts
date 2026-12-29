import { createCorsair } from 'corsair/core';
import { lessannoyingcrm } from './index';

const key = process.env.LESSANNOYINGCRM_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping LessAnnoyingCRM live read. Set LESSANNOYINGCRM_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks a real account with the read-only Connect operation',
	async () => {
		const app = createCorsair({ plugins: [lessannoyingcrm({ key })] });
		expect(await app.lessannoyingcrm.api.users.current({})).toBeDefined();
	},
	65000,
);
