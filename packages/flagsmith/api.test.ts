import { createCorsair } from 'corsair/core';
import { flagsmith } from './index';

const key = process.env.FLAGSMITH_API_KEY?.trim();
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping Flagsmith live read. Set FLAGSMITH_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks a real account with the read-only Connect operation',
	async () => {
		const client = createCorsair({ plugins: [flagsmith({ key })] });
		const value = await client.flagsmith.api.organisations.list({ page: 1 });
		expect(Array.isArray(value.results)).toBe(true);
	},
	65000,
);
