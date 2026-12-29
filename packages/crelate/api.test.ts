import { createCorsair } from 'corsair/core';
import { crelate } from './index';

const key = process.env.CRELATE_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Crelate live check. Set CRELATE_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [crelate({ key })] });
		expect(await app.crelate.api.account.get({})).toBeDefined();
	},
	65_000,
);
