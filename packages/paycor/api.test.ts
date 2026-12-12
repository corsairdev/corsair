import { createCorsair } from 'corsair/core';
import { paycor } from './index';

const {
	PAYCOR_LIVE,
	PAYCOR_ACCESS_TOKEN,
	PAYCOR_SUBSCRIPTION_KEY,
	PAYCOR_EMPLOYEE_ID,
} = process.env;
const enabled =
	PAYCOR_LIVE === '1' &&
	PAYCOR_ACCESS_TOKEN &&
	PAYCOR_SUBSCRIPTION_KEY &&
	PAYCOR_EMPLOYEE_ID;
if (!enabled)
	process.stderr.write(
		'Skipping Paycor live tests. Set PAYCOR_LIVE and sandbox credentials to enable them.\n',
	);

(enabled ? describe : describe.skip)('Paycor live API', () => {
	it('gets an employee from the activated sandbox legal entity', async () => {
		const corsair = createCorsair({
			plugins: [
				paycor({
					key: PAYCOR_ACCESS_TOKEN,
					subscriptionKey: PAYCOR_SUBSCRIPTION_KEY,
					environment: 'sandbox',
				}),
			],
		});
		const result = await corsair.paycor.api.employees.get({
			employeeId: PAYCOR_EMPLOYEE_ID ?? '',
		});
		expect(result).toEqual(expect.objectContaining({ id: PAYCOR_EMPLOYEE_ID }));
	});
});
