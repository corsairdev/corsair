import { createCorsair } from 'corsair/core';
import { bamboohr } from './index';

it('accepts Hub-verified employees.created without a signing key', async () => {
	const { webhooks } = createCorsair({ plugins: [bamboohr()] }).bamboohr;
	await expect(
		webhooks.employees.created.handler({
			hubVerified: true,
			headers: {},
			payload: {
				type: 'employee.created',
				timestamp: '2026-04-09T10:00:00Z',
				data: { companyId: '1321', employeeId: '123' },
			},
		}),
	).resolves.toMatchObject({ success: true });
});
