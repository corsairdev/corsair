import { createCorsair } from 'corsair/core';
import { payfit } from './index';

const { PAYFIT_LIVE, PAYFIT_ACCESS_TOKEN, PAYFIT_COMPANY_ID } = process.env;
const enabled = PAYFIT_LIVE === '1' && PAYFIT_ACCESS_TOKEN && PAYFIT_COMPANY_ID;
if (!enabled)
	process.stderr.write(
		'Skipping PayFit live tests. Set PAYFIT_LIVE, PAYFIT_ACCESS_TOKEN and PAYFIT_COMPANY_ID to enable them.\n',
	);

(enabled ? describe : describe.skip)('PayFit live API', () => {
	it('gets the authorized company', async () => {
		const corsair = createCorsair({
			plugins: [payfit({ key: PAYFIT_ACCESS_TOKEN })],
		});
		await expect(
			corsair.payfit.api.companies.get({ companyId: PAYFIT_COMPANY_ID ?? '' }),
		).resolves.toBeDefined();
	});
});
