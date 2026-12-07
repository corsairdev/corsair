import { createFreshserviceOperation } from './endpoints';
import type { FreshserviceContext } from './index';

const key = process.env.FRESHSERVICE_API_KEY;
const companyDomain = process.env.FRESHSERVICE_COMPANY_DOMAIN;
if (!key || !companyDomain)
	console.warn(
		'Skipping Freshservice live test. Set FRESHSERVICE_API_KEY and FRESHSERVICE_COMPANY_DOMAIN.',
	);

(key && companyDomain ? it : it.skip)(
	'reads one Freshservice ticket page',
	async () => {
		const ctx = { key, options: { companyDomain } } as FreshserviceContext;
		expect(
			await createFreshserviceOperation('tickets.list')(ctx, { per_page: 1 }),
		).toBeDefined();
	},
);
