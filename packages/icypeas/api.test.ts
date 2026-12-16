import { createCorsair } from 'corsair/core';
import { icypeas } from './index';

const key = process.env.ICYPEAS_API_KEY;
const email = process.env.ICYPEAS_ACCOUNT_EMAIL;

if (!key || !email)
	process.stderr.write(
		'Skipping Icypeas live tests. Set ICYPEAS_API_KEY and ICYPEAS_ACCOUNT_EMAIL to enable them.\n',
	);

(key && email ? describe : describe.skip)('Icypeas live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [icypeas({ key })] });
		const result = await corsair.icypeas.api.account.getSubscription({
			email: email ?? '',
		});
		expect(result).toHaveProperty('credits');
	});
});
