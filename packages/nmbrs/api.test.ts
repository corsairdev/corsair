import { createCorsair } from 'corsair/core';
import { nmbrs } from './index';

const { NMBRS_LIVE, NMBRS_ACCESS_TOKEN, NMBRS_SUBSCRIPTION_KEY } = process.env;
const live = NMBRS_LIVE === '1' && NMBRS_ACCESS_TOKEN && NMBRS_SUBSCRIPTION_KEY;
if (!live)
	process.stderr.write(
		'Nmbrs live test skipped. Set NMBRS_LIVE=1, NMBRS_ACCESS_TOKEN and NMBRS_SUBSCRIPTION_KEY to run it.\n',
	);

(live ? describe : describe.skip)('Nmbrs live API', () => {
	it('lists companies accessible to the account', async () => {
		const corsair = createCorsair({
			plugins: [
				nmbrs({
					accessToken: NMBRS_ACCESS_TOKEN,
					subscriptionKey: NMBRS_SUBSCRIPTION_KEY,
				}),
			],
		});
		expect(
			await corsair.nmbrs.api.companies.list({ pageNumber: 1 }),
		).toMatchObject({ data: expect.any(Array) });
	});
});
