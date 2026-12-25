import { createCorsair } from 'corsair/core';
import { workiz } from './index';

const key = process.env.WORKIZ_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping Workiz live read. Set WORKIZ_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks a real account with the read-only Connect operation',
	async () => {
		const app = createCorsair({ plugins: [workiz({ key })] });
		expect(await app.workiz.api.users.list({})).toBeDefined();
	},
	65000,
);
