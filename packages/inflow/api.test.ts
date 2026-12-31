import { createCorsair } from 'corsair/core';
import { inflow } from './index';

const key = process.env.INFLOW_API_KEY;
const companyId = process.env.INFLOW_COMPANY_ID;
if (!(key && companyId))
	process.stderr.write(
		'Skipping live inFlow Inventory check. Set INFLOW_API_KEY and INFLOW_COMPANY_ID to enable it.\n',
	);
(key && companyId ? it : it.skip)('checks a key on one read', async () => {
	const app = createCorsair({ plugins: [inflow({ key, companyId })] });
	expect(
		await app.inflow.api.currencies.list({
			count: 50,
			include: ['currencyConversions'],
		}),
	).toBeDefined();
});
