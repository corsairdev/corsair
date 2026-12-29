import { createCorsair } from 'corsair/core';
import { paylocity } from './index';

const {
	PAYLOCITY_LIVE,
	PAYLOCITY_CLIENT_ID,
	PAYLOCITY_CLIENT_SECRET,
	PAYLOCITY_COMPANY_ID,
} = process.env;
const enabled =
	PAYLOCITY_LIVE === '1' &&
	PAYLOCITY_CLIENT_ID &&
	PAYLOCITY_CLIENT_SECRET &&
	PAYLOCITY_COMPANY_ID;
if (!enabled)
	process.stderr.write(
		'Skipping Paylocity live tests. Set PAYLOCITY_LIVE and WebLink credentials to enable them.\n',
	);

(enabled ? describe : describe.skip)('Paylocity live API', () => {
	it('lists a page of employees in the sandbox', async () => {
		const corsair = createCorsair({
			plugins: [
				paylocity({
					clientId: PAYLOCITY_CLIENT_ID,
					clientSecret: PAYLOCITY_CLIENT_SECRET,
					environment: 'sandbox',
				}),
			],
		});
		const result = await corsair.paylocity.api.employees.list({
			companyId: PAYLOCITY_COMPANY_ID ?? '',
			pagesize: 1,
		});
		expect(result).toEqual(
			expect.objectContaining({ items: expect.any(Array) }),
		);
	});
});
