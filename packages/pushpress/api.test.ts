import { createCorsair } from 'corsair/core';
import { pushpress } from './index';

const key = process.env.PUSHPRESS_API_KEY;
const companyId = process.env.PUSHPRESS_COMPANY_ID;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the PushPress live check. Set PUSHPRESS_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [pushpress({ key, companyId })] });
		expect(await app.pushpress.api.company.get({})).toBeDefined();
	},
	65_000,
);
