// Samsara webhook signatures (developers.samsara.com/docs/webhooks#webhook-signatures):
// the docs' example secret key `rGoy+beNph0qGBLj6Aqoydj6SGA=` and alert body,
// signed with the docs' own Python steps (base64-decode the key, HMAC-SHA256 of
// `v1:<timestamp>:<body>`, `v1=` + hex). The docs' sample header comes from a
// different key, so this value was computed with those steps.
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { samsara } from './index';
import {
	matchSamsaraTenantWebhook,
	matchSamsaraWebhook,
	verifySamsaraSignature,
} from './webhooks';

const SECRET = 'rGoy+beNph0qGBLj6Aqoydj6SGA=';
const TIMESTAMP = '1587597109';
const BODY =
	'{"eventId":"bf72239c-bebd-4c22-b64c-6fc692ef7c46","eventMs":1587597109477,"eventType":"Alert","event":{"alertEventUrl":"https://cloud.samsara.com/o/53729/alerts/incidents/v2/159827/1/212014918732717/1587596963539/link?dl=eyJkZWVwTGlua1R5cGUiOiJBbGVydENvbmRpdGlvblR5cGVfRGV2aWNlTG9jYXRpb25JbnNpZGVHZW9mZW5jZSIsImdyb3VwSWQiOjU0ODY4fQ==","alertConditionDescription":"Vehicle is inside geofence","alertConditionId":"DeviceLocationInsideGeofence","details":"\'Little Red\' is inside Parent\'s House.","device":{"id":212014918732717,"name":"Little Red","serial":"G9MTH7CNKZ","vin":"JTMBK32V895081147"},"orgId":53729,"resolved":false,"startMs":1587596963539,"summary":"\'Little Red\' is inside Parent\'s House."}}';
const SIGNATURE =
	'v1=717fc5af16e2d353136990dbc743d8874e50b82c5c5a80281108ce8771442c75';

function headers(signature = SIGNATURE) {
	return {
		'content-type': 'application/json',
		'x-samsara-timestamp': TIMESTAMP,
		'x-samsara-signature': signature,
		'x-samsara-org-id': '53729',
		'x-samsara-event-type': 'Alert',
	};
}

describe('Samsara webhooks', () => {
	it("accepts the docs' alert signed with the docs' key", async () => {
		const result = await processWebhook(
			createCorsair({ plugins: [samsara({ webhookSecret: SECRET })] }),
			headers(),
			BODY,
		);
		expect(result).toMatchObject({
			plugin: 'samsara',
			action: 'events.received',
			response: { success: true },
		});
	});

	it('refuses a wrong signature, a wrong timestamp and another version prefix (401)', async () => {
		const corsair = createCorsair({
			plugins: [samsara({ webhookSecret: SECRET })],
		});
		for (const h of [
			headers('v1=' + '0'.repeat(64)),
			{ ...headers(), 'x-samsara-timestamp': '1587597110' },
			headers(SIGNATURE.replace('v1=', 'v2=')),
		]) {
			const result = await processWebhook(corsair, h, BODY);
			expect(result).toMatchObject({
				response: { success: false, statusCode: 401 },
			});
		}
	});

	it('takes several secret keys, one per line (one per webhook)', () => {
		const request = { headers: headers(), rawBody: BODY };
		expect(verifySamsaraSignature(request, `b3RoZXIta2V5\n${SECRET}`)).toBe(
			true,
		);
		expect(verifySamsaraSignature(request, 'b3RoZXIta2V5')).toBe(false);
	});

	it('matches by body and routes by the org id header', () => {
		const request = { headers: headers(), body: BODY };
		expect(matchSamsaraWebhook(request)).toBe(true);
		expect(matchSamsaraTenantWebhook(request)).toEqual({
			linkType: 'org_id',
			externalId: '53729',
		});
		expect(
			matchSamsaraTenantWebhook({
				headers: { 'content-type': 'application/json' },
				body: BODY,
			}),
		).toEqual({ linkType: 'org_id', externalId: '53729' });
	});
});
