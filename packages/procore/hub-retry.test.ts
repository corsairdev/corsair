import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { procore } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so a retry has no
// Authorization header and has to match on the body alone.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json',
	authorization: 'Bearer 6f1c9e2a-hook-secret',
};
const retryHeaders = Object.fromEntries(
	Object.entries(original).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
);

it('drops the Authorization header like Hub does', () => {
	expect(retryHeaders).toEqual({ 'content-type': 'application/json' });
});

it.each([
	['create', 'Submittals'],
	['update', 'RFIs'],
	['delete', 'Punch Items'],
])(
	'routes a Hub retry of a %s event on %s that carries no Authorization header',
	async (eventType, resource) => {
		const body = JSON.stringify({
			id: 123456789,
			ulid: '0A1B2C3D4F5G6H7I8J9K0LMN',
			timestamp: '2025-02-06T23:34:12.246562Z',
			user_id: 987654321,
			company_id: 1357908642,
			project_id: 2468013579,
			api_version: 'v2.0',
			event_type: eventType,
			resource_name: resource,
			resource_id: 54321,
		});
		const result = await processWebhook(
			createCorsair({ plugins: [procore()] }),
			retryHeaders,
			body,
			undefined,
			{ plugin: 'procore', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'procore',
			action: 'events.change',
			response: { success: true },
		});
	},
);
