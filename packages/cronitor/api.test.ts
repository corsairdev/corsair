import { createCorsair } from 'corsair/core';
import { cronitor } from './index';

const key = process.env.CRONITOR_API_KEY?.trim();
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping Cronitor live read. Set CRONITOR_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks a real account with the read-only Connect operation',
	async () => {
		const client = createCorsair({ plugins: [cronitor({ key })] });
		const value = await client.cronitor.api.monitors.list({
			page: 1,
			pageSize: 1,
		});
		expect(Array.isArray(value.monitors)).toBe(true);
	},
	65000,
);
