import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { deel } from './index';
import {
	matchDeelTenantWebhook,
	matchDeelWebhook,
	verifyDeelSignature,
} from './webhooks';

// Payload shape and signing recipe from developer.deel.com/api/webhooks/introduction
// ("HMAC-SHA256(signing_key, "POST" + raw_payload_body)", hex in x-deel-signature) and the
// contract.created event reference (data.meta: event_type, event_type_id, organization_id,
// organization_name, tracking_id; data.resource: the contract).
const KEY = 'whsec_acme_2f9c14';
const ORGANIZATION = '2b9e6c1a-4d3f-4a8b-9c7e-1f0a2b3c4d5e';
const CONTRACT_CREATED = JSON.stringify({
	data: {
		meta: {
			event_type: 'contract.created',
			event_type_id: '1d3c5b7a-0f2e-4d6c-8b9a-7e5f3d1c0b2a',
			organization_id: ORGANIZATION,
			organization_name: 'Acme Inc.',
			tracking_id: 'a3264b27f13f4ec2a35d22d1a158db34',
		},
		resource: {
			id: '3kx9m2p',
			title: 'Product Designer',
			type: 'pay_as_you_go_time_based',
			status: 'waiting_for_client_sign',
			start_date: '2025-03-01',
			created_at: '2025-02-05T15:39:37.912Z',
			worker: {
				first_name: 'Lena',
				last_name: 'Vogel',
				date_of_birth: '1991-04-12',
				tax_id: 'DE123456789',
				bank_account: { iban: 'DE89370400440532013000', currency: 'EUR' },
			},
			signatures: {
				client_signature_url:
					'https://deel-files.s3.amazonaws.com/c/3kx9m2p.pdf?X-Amz-Signature=abc123&X-Amz-Credential=AKIA',
			},
		},
	},
	timestamp: '2025-02-05T15:39:38.070Z',
});

function sign(body: string, key: string) {
	return {
		'content-type': 'application/json',
		'x-deel-signature': createHmac('sha256', key)
			.update(`POST${body}`)
			.digest('hex'),
		'x-deel-hmac-label': 'default',
		'x-deel-webhook-version': 'v2',
	};
}

describe('x-deel-signature', () => {
	it('accepts the hex HMAC-SHA256 of "POST" + body keyed by the signing key', () => {
		expect(
			verifyDeelSignature(
				{ headers: sign(CONTRACT_CREATED, KEY), rawBody: CONTRACT_CREATED },
				KEY,
			),
		).toBe(true);
	});

	it('refuses a changed body, another key, the body without "POST" and a missing header', () => {
		expect(
			verifyDeelSignature(
				{
					headers: sign(CONTRACT_CREATED, KEY),
					rawBody: CONTRACT_CREATED.replace('Lena', 'Lina'),
				},
				KEY,
			),
		).toBe(false);
		expect(
			verifyDeelSignature(
				{
					headers: sign(CONTRACT_CREATED, 'whsec_other'),
					rawBody: CONTRACT_CREATED,
				},
				KEY,
			),
		).toBe(false);
		const bodyOnly = createHmac('sha256', KEY)
			.update(CONTRACT_CREATED)
			.digest('hex');
		expect(
			verifyDeelSignature(
				{
					headers: { 'x-deel-signature': bodyOnly },
					rawBody: CONTRACT_CREATED,
				},
				KEY,
			),
		).toBe(false);
		expect(
			verifyDeelSignature({ headers: {}, rawBody: CONTRACT_CREATED }, KEY),
		).toBe(false);
		expect(
			verifyDeelSignature(
				{ headers: sign(CONTRACT_CREATED, KEY), rawBody: CONTRACT_CREATED },
				'',
			),
		).toBe(false);
	});

	it('takes the keys of two subscriptions (old and new while rotating)', () => {
		expect(
			verifyDeelSignature(
				{ headers: sign(CONTRACT_CREATED, KEY), rawBody: CONTRACT_CREATED },
				`whsec_old_11aa ${KEY}`,
			),
		).toBe(true);
	});
});

describe('Deel events', () => {
	it('routes a signed contract.created and drops tax, bank and signed-link fields like the API does (Y42, Y44, Y50)', async () => {
		const corsair = createCorsair({ plugins: [deel({ webhookSecret: KEY })] });
		await expect(
			processWebhook(corsair, sign(CONTRACT_CREATED, KEY), CONTRACT_CREATED),
		).resolves.toMatchObject({
			plugin: 'deel',
			action: 'events.event',
			response: { success: true },
		});
		const result = await corsair.deel.webhooks.events.event.handler({
			headers: sign(CONTRACT_CREATED, KEY),
			rawBody: CONTRACT_CREATED,
			payload: JSON.parse(CONTRACT_CREATED),
		});
		expect(result.success).toBe(true);
		const data = result.data as {
			data: {
				meta: Record<string, unknown>;
				resource: { worker: Record<string, unknown>; signatures: object };
			};
		};
		expect(data.data.meta).toMatchObject({
			event_type: 'contract.created',
			organization_id: ORGANIZATION,
		});
		expect(data.data.resource.worker).toEqual({
			first_name: 'Lena',
			last_name: 'Vogel',
			date_of_birth: '1991-04-12',
			bank_account: { currency: 'EUR' },
		});
		expect(data.data.resource.signatures).toEqual({});
		expect(JSON.stringify(result)).not.toMatch(/DE123456789|DE89370400|X-Amz/);
	});

	it('answers 401 to a bad signature and to an unsigned event', async () => {
		const { webhooks } = createCorsair({
			plugins: [deel({ webhookSecret: KEY })],
		}).deel;
		await expect(
			webhooks.events.event.handler({
				headers: sign(CONTRACT_CREATED, 'whsec_other'),
				rawBody: CONTRACT_CREATED,
				payload: JSON.parse(CONTRACT_CREATED),
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
		await expect(
			webhooks.events.event.handler({
				headers: { 'content-type': 'application/json' },
				rawBody: CONTRACT_CREATED,
				payload: JSON.parse(CONTRACT_CREATED),
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	});

	it('skips the signature check when Hub already verified the delivery', async () => {
		const { webhooks } = createCorsair({ plugins: [deel()] }).deel;
		await expect(
			webhooks.events.event.handler({
				headers: { 'content-type': 'application/json' },
				rawBody: CONTRACT_CREATED,
				payload: JSON.parse(CONTRACT_CREATED),
				hubVerified: true,
			}),
		).resolves.toMatchObject({ success: true });
	});

	it('answers 400 to a signed body that is not a Deel event', async () => {
		const { webhooks } = createCorsair({
			plugins: [deel({ webhookSecret: KEY })],
		}).deel;
		const body = JSON.stringify({
			data: { meta: { event_type: 'contract.created', is_simulation: 'yes' } },
		});
		await expect(
			webhooks.events.event.handler({
				headers: sign(body, KEY),
				rawBody: body,
				payload: JSON.parse(body),
			}),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
	});

	it('claims only signed bodies that name an event type', () => {
		const headers = sign(CONTRACT_CREATED, KEY);
		expect(matchDeelWebhook({ headers, body: CONTRACT_CREATED })).toBe(true);
		expect(
			matchDeelWebhook({
				headers: { 'content-type': 'application/json' },
				body: CONTRACT_CREATED,
			}),
		).toBe(false);
		expect(
			matchDeelWebhook({
				headers,
				body: JSON.stringify({ data: { meta: {} } }),
			}),
		).toBe(false);
		expect(matchDeelWebhook({ headers, body: 'not json' })).toBe(false);
	});
});

describe('tenant routing', () => {
	it("routes by the event's organization (data.meta.organization_id)", () => {
		expect(
			matchDeelTenantWebhook({
				headers: sign(CONTRACT_CREATED, KEY),
				body: CONTRACT_CREATED,
			}),
		).toEqual({ linkType: 'organization_id', externalId: ORGANIZATION });
	});

	it('leaves an event with no organization to the default tenant', () => {
		const body = JSON.stringify({
			data: { meta: { event_type: 'contract.created' } },
		});
		expect(
			matchDeelTenantWebhook({ headers: sign(body, KEY), body }),
		).toBeNull();
	});

	it('is the matcher the plugin registers', () => {
		const plugin = deel();
		expect(plugin.pluginTenantWebhookMatcher).toBe(matchDeelTenantWebhook);
		expect(plugin.pluginWebhookMatcher).toBe(matchDeelWebhook);
	});
});
