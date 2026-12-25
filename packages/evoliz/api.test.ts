import { createCorsair } from 'corsair/core';
import { evoliz } from './index';

const publicKey = process.env.EVOLIZ_PUBLIC_KEY;
const secretKey = process.env.EVOLIZ_SECRET_KEY;
const companyId = process.env.EVOLIZ_COMPANY_ID;
const enabled = publicKey && secretKey;
if (!enabled)
	process.stderr.write(
		'Skipping the Evoliz live check. Set EVOLIZ_PUBLIC_KEY, EVOLIZ_SECRET_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [evoliz({ publicKey, secretKey, companyId })],
		});
		expect(await app.evoliz.api.settings.listPaymentTypes({})).toBeDefined();
	},
	65_000,
);
