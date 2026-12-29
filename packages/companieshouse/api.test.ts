import { createCorsair } from 'corsair/core';
import { companieshouse } from './index';

const key = process.env.COMPANIES_HOUSE_API_KEY;
if (!key)
	console.warn(
		'Skipping companieshouse live checks. Set COMPANIES_HOUSE_API_KEY to run them.',
	);
(key ? describe : describe.skip)('companieshouse live', () => {
	it('reads from the provider through createCorsair', async () => {
		const api = createCorsair({ plugins: [companieshouse({ key })] })
			.companieshouse.api;
		const company = await api.companies.get({ company_number: '00000006' });
		expect(company.company_number).toBe('00000006');
		const result = await api.filings.list({
			company_number: '00000006',
			items_per_page: 1,
		});
		expect(Array.isArray(result.items)).toBe(true);
	});
});
