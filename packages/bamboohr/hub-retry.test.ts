import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { bamboohr } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so the retry has to
// route without them.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json',
	'x-bamboohr-signature': 'a'.repeat(64),
	'x-bamboohr-timestamp': '1796660000',
};
const retryHeaders = Object.fromEntries(
	Object.entries(original).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
);

it.each([
	[
		'employees.created',
		{
			type: 'employee.created',
			timestamp: '2026-04-09T10:00:00Z',
			data: { companyId: '1321', employeeId: '123' },
		},
	],
	[
		'employees.fieldsChanged',
		{
			employees: [
				{ action: 'Updated', timestamp: '2026-04-09T10:00:00+00:00' },
			],
		},
	],
])(
	'routes a Hub retry of %s that carries no signature headers',
	async (action, body) => {
		const result = await processWebhook(
			createCorsair({ plugins: [bamboohr()] }),
			retryHeaders,
			JSON.stringify(body),
			undefined,
			{ plugin: 'bamboohr', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'bamboohr',
			action,
			response: { success: true },
		});
	},
);
