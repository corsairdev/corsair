import { createCorsair } from 'corsair/core';
import { bitrix24 } from './index';

const key = process.env.BITRIX24_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping Bitrix24 live read. Set BITRIX24_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks a real account with the read-only Connect operation',
	async () => {
		const app = createCorsair({ plugins: [bitrix24({ key })] });
		expect(await app.bitrix24.api.users.profile({})).toBeDefined();
	},
	65000,
);
