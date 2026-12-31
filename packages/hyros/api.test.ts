import { createCorsair } from 'corsair/core';
import { hyros } from './index';

const key = process.env.HYROS_API_KEY;
const accountId = process.env.HYROS_ACCOUNT_ID;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the HYROS live check. Set HYROS_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [hyros({ key, accountId })] });
		expect(await app.hyros.api.account.get({})).toBeDefined();
	},
	65_000,
);
