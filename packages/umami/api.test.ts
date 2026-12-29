import { createCorsair } from 'corsair/core';
import { umami } from './index';

const key = process.env.UMAMI_API_KEY?.trim();
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping Umami live read. Set UMAMI_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks a real account with the read-only Connect operation',
	async () => {
		const client = createCorsair({ plugins: [umami({ key })] });
		const value = await client.umami.api.websites.list({
			page: 1,
			pageSize: 1,
		});
		expect(Array.isArray(value.data)).toBe(true);
	},
	65000,
);
