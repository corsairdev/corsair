import { createFreshsalesOperation } from './endpoints';
import type { FreshsalesContext } from './index';

const key = process.env.FRESHSALES_API_KEY;
const companyDomain = process.env.FRESHSALES_COMPANY_DOMAIN;
if (!key || !companyDomain)
	process.stderr.write(
		'Skipping Freshsales live test. Set FRESHSALES_API_KEY and FRESHSALES_COMPANY_DOMAIN.\n',
	);

(key && companyDomain ? it : it.skip)(
	'lists Freshsales contact views',
	async () => {
		const ctx = { key, options: { companyDomain } } as FreshsalesContext;
		expect(
			await createFreshsalesOperation('contacts.listViews')(ctx, {}),
		).toBeDefined();
	},
);
