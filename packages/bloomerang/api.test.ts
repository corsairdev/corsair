import { createCorsair } from 'corsair/core';
import { bloomerang } from './index';

const key = process.env.BLOOMERANG_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping Bloomerang live read. Set BLOOMERANG_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks a real account with the read-only Connect operation',
	async () => {
		const app = createCorsair({ plugins: [bloomerang({ key })] });
		expect(await app.bloomerang.api.users.current({})).toBeDefined();
	},
	65000,
);
