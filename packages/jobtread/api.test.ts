import { createCorsair } from 'corsair/core';
import { jobtread } from './index';

const key = process.env.JOBTREAD_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping JobTread live read. Set JOBTREAD_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks a real account with the read-only Connect operation',
	async () => {
		const app = createCorsair({ plugins: [jobtread({ key })] });
		expect(await app.jobtread.api.account.current({})).toBeDefined();
	},
	65000,
);
