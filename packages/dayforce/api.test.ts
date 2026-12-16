import { createCorsair } from 'corsair/core';
import { dayforce } from './index';

const key = process.env.DAYFORCE_API_KEY;
const companyId = process.env.DAYFORCE_COMPANY_ID;
const username = process.env.DAYFORCE_USERNAME;

if (!key || !companyId || !username) {
	process.stderr.write(
		'Skipping Dayforce live tests. Set DAYFORCE_API_KEY, DAYFORCE_COMPANY_ID, and DAYFORCE_USERNAME to enable them.\n',
	);
}

(key && companyId && username ? describe : describe.skip)(
	'Dayforce live API',
	() => {
		it('lists employee reference codes', async () => {
			const environment =
				process.env.DAYFORCE_ENVIRONMENT === 'test' ? 'test' : 'production';
			const corsair = createCorsair({
				plugins: [dayforce({ key, companyId, username, environment })],
			});
			await expect(corsair.dayforce.api.employees.list({})).resolves.toEqual(
				expect.objectContaining({ Data: expect.any(Array) }),
			);
		});
	},
);
