// Procore webhook deliveries (developers.procore.com/documentation/webhooks):
// the payload examples there for formats v2.0 and v4.0, sent with the
// Authorization header set on the hook (`destination_headers`). Procore
// doesn't sign deliveries; the header is the documented check.
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { procore } from './index';
import {
	matchProcoreTenantWebhook,
	matchProcoreWebhook,
	verifyProcoreAuthorization,
} from './webhooks';

const SECRET = 'Bearer 6f1c9e2a-hook-secret';

// v2.0 (legacy) payload example, word for word.
const V2 = {
	id: 123456789,
	ulid: '0A1B2C3D4F5G6H7I8J9K0LMN',
	timestamp: '2025-02-06T23:34:12.246562Z',
	metadata: {
		source_user_id: 987654321,
		source_project_id: 2468013579,
		source_operation_id: null,
		source_company_id: 1357908642,
		source_application_id: null,
	},
	user_id: 987654321,
	company_id: 1357908642,
	project_id: 2468013579,
	api_version: 'v2.0',
	event_type: 'update',
	resource_name: 'RFIs',
	resource_id: 54321,
};

// v4.0 payload example, word for word.
const V4 = {
	id: '01JMYXMZRBVKK0PC6XS8SA4QRE',
	timestamp: '2025-02-25T16:04:43.619085Z',
	reason: 'update',
	company_id: '8',
	project_id: '6778',
	user_id: '5447',
	resource_type: 'Direct Cost Line Items',
	resource_id: '379913',
};

function corsair() {
	return createCorsair({ plugins: [procore({ webhookSecret: SECRET })] });
}

describe('Procore webhooks', () => {
	it.each([
		['v2.0', V2],
		['v4.0', V4],
	])(
		'accepts a %s event sent with the hook Authorization header',
		async (_v, payload) => {
			const body = JSON.stringify(payload);
			const result = await processWebhook(
				corsair(),
				{ 'content-type': 'application/json', authorization: SECRET },
				body,
			);
			expect(result).toMatchObject({
				plugin: 'procore',
				action: 'events.change',
				response: { success: true },
			});
		},
	);

	it('refuses a delivery with another or no Authorization header (401)', async () => {
		const body = JSON.stringify(V4);
		for (const headers of [
			{
				'content-type': 'application/json',
				authorization: 'Bearer someone-else',
			},
			{ 'content-type': 'application/json' },
		]) {
			const result = await processWebhook(corsair(), headers, body);
			expect(result).toMatchObject({
				plugin: 'procore',
				response: { success: false, statusCode: 401 },
			});
		}
	});

	it('takes a stored token alone or the whole header, one per line', () => {
		const request = { headers: { authorization: 'Bearer tok-2' } };
		expect(verifyProcoreAuthorization(request, 'tok-1\ntok-2')).toBe(true);
		expect(verifyProcoreAuthorization(request, 'Bearer tok-2')).toBe(true);
		expect(verifyProcoreAuthorization(request, 'tok-1')).toBe(false);
		expect(verifyProcoreAuthorization(request, '')).toBe(false);
	});

	it('skips the header check for a Hub-verified delivery', async () => {
		const result = await processWebhook(
			corsair(),
			{ 'content-type': 'application/json' },
			JSON.stringify(V2),
			undefined,
			{ plugin: 'procore', hubVerified: true },
		);
		expect(result).toMatchObject({ response: { success: true } });
	});

	it('matches by body alone and routes by company_id', () => {
		const request = { headers: {}, body: JSON.stringify(V2) };
		expect(matchProcoreWebhook(request)).toBe(true);
		expect(matchProcoreTenantWebhook(request)).toEqual({
			linkType: 'company_id',
			externalId: '1357908642',
		});
		expect(
			matchProcoreWebhook({
				headers: {},
				body: JSON.stringify({ hello: 'world' }),
			}),
		).toBe(false);
	});
});
