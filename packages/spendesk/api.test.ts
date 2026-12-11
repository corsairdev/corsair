import { createCorsair } from 'corsair/core';
import { spendeskEnvironment } from './client';
import { spendesk } from './index';

const key = process.env.SPENDESK_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Spendesk live tests. Set SPENDESK_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Spendesk live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({
			plugins: [
				spendesk({
					key,
					environment: spendeskEnvironment(process.env.SPENDESK_ENVIRONMENT),
					companyId: process.env.SPENDESK_COMPANY_ID,
				}),
			],
		});
		const result = await corsair.spendesk.api.wallet.getSummary({});
		expect(result).toHaveProperty('id');
	});
});
