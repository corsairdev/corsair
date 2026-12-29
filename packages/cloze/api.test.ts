import { createCorsair } from 'corsair/core';
import { cloze } from './index';

const key = process.env.CLOZE_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping Cloze live read. Set CLOZE_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks a real account with the read-only Connect operation',
	async () => {
		const app = createCorsair({ plugins: [cloze({ key })] });
		expect(await app.cloze.api.account.getProfile({})).toBeDefined();
	},
	65000,
);
