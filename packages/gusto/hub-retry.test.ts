import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { gusto } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so the retry has to
// route on the body alone.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json',
	'x-gusto-signature': 'a'.repeat(64),
};
const retryHeaders = Object.fromEntries(
	Object.entries(original).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
);

it('drops the signature header like Hub does', () => {
	expect(retryHeaders).toEqual({ 'content-type': 'application/json' });
});

it.each([
	['payrolls.event', 'payroll.paid', 'Payroll'],
	['employees.event', 'employee.terminated', 'Employee'],
	[
		'contractorPayments.event',
		'contractor_payment.created',
		'ContractorPayment',
	],
	['companies.event', 'company.updated', 'Company'],
])(
	'routes a Hub retry of %s (%s) that carries no signature header',
	async (action, eventType, entityType) => {
		const body = JSON.stringify({
			uuid: 'e5540567-a6ee-4ce8-bf3e-a12c563db54c',
			event_type: eventType,
			resource_type: 'Company',
			resource_uuid: '5df911a0-e8e9-412d-8aaf-a46ad193dd96',
			entity_type: entityType,
			entity_uuid: 'c02f2c32-34f7-4128-9145-7d49f0c3f355',
			timestamp: 1671058841,
		});
		const result = await processWebhook(
			createCorsair({ plugins: [gusto()] }),
			retryHeaders,
			body,
			undefined,
			{ plugin: 'gusto', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'gusto',
			action,
			response: { success: true },
		});
	},
);
