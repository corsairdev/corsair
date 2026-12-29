import { createCorsair } from 'corsair/core';
import { invoiceninja } from './index';

const baseUrl = process.env.INVOICENINJA_BASE_URL;
const key = process.env.INVOICENINJA_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Invoice Ninja live check. Set INVOICENINJA_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [invoiceninja({ baseUrl, key })] });
		expect(await app.invoiceninja.api.account.get({})).toBeDefined();
	},
	65_000,
);
