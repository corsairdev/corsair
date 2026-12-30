import { createCorsair } from 'corsair/core';
import { buttondown } from './index';

const key = process.env.BUTTONDOWN_API_KEY?.trim();
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping Buttondown live read. Set BUTTONDOWN_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks a real account with the read-only Connect operation',
	async () => {
		const client = createCorsair({ plugins: [buttondown({ key })] });
		const value = await client.buttondown.api.subscribers.list({ page: 1 });
		expect(Array.isArray(value.results)).toBe(true);
	},
	65000,
);
