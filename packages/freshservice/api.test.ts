import { createCorsair } from 'corsair/core';
import { freshservice } from './index';

const key = process.env.FRESHSERVICE_API_KEY;
const companyDomain = process.env.FRESHSERVICE_COMPANY_DOMAIN;
if (!key || !companyDomain)
	process.stderr.write(
		'Skipping Freshservice live test. Set FRESHSERVICE_API_KEY and FRESHSERVICE_COMPANY_DOMAIN.\n',
	);

(key && companyDomain ? it : it.skip)(
	'reads one Freshservice ticket page',
	async () => {
		const corsair = createCorsair({
			plugins: [freshservice({ key, companyDomain })],
		});
		const page = await corsair.freshservice.api.tickets.list({ per_page: 1 });
		expect(Array.isArray(page.tickets)).toBe(true);
	},
);
