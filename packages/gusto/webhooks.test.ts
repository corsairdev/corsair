import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { gusto } from './index';
import {
	GUSTO_WEBHOOK_EVENTS,
	matchGustoTenantWebhook,
	matchGustoWebhook,
	verifyGustoSignature,
} from './webhooks';

// The example payloads on Gusto's event pages (docs.gusto.com/app-integrations/docs/payroll-events
// and employee-events); the token is the one in Gusto's webhooks guide.
const TOKEN = 'asefasedfe23e234easd';
const PAYROLL_UPDATED = JSON.stringify({
	uuid: 'e5540567-a6ee-4ce8-bf3e-a12c563db54c',
	event_type: 'payroll.updated',
	resource_type: 'Company',
	resource_uuid: '5df911a0-e8e9-412d-8aaf-a46ad193dd96',
	entity_type: 'Payroll',
	entity_uuid: 'c02f2c32-34f7-4128-9145-7d49f0c3f355',
	timestamp: 1671058841,
});
const EMPLOYEE_CREATED = JSON.stringify({
	uuid: 'f4d0e3f6-9a5c-4b0e-8b51-3e1c3d2a7b10',
	event_type: 'employee.created',
	resource_type: 'Company',
	resource_uuid: '5df911a0-e8e9-412d-8aaf-a46ad193dd96',
	entity_type: 'Employee',
	entity_uuid: 'bcfc9744-0ab3-4ef3-ab0d-e728255d659c',
	timestamp: 1671058841,
});

function sign(body: string, key: string, encoding: 'hex' | 'base64' = 'hex') {
	return {
		'content-type': 'application/json',
		'x-gusto-signature': createHmac('sha256', key)
			.update(body)
			.digest(encoding),
	};
}

describe('X-Gusto-Signature', () => {
	it('accepts the HMAC-SHA256 of the body keyed by the verification token, hex or base64', () => {
		for (const encoding of ['hex', 'base64'] as const) {
			expect(
				verifyGustoSignature(
					{
						headers: sign(PAYROLL_UPDATED, TOKEN, encoding),
						rawBody: PAYROLL_UPDATED,
					},
					TOKEN,
				),
			).toBe(true);
		}
	});

	it('refuses a changed body, another key and a missing header', () => {
		const headers = sign(PAYROLL_UPDATED, TOKEN);
		expect(
			verifyGustoSignature(
				{ headers, rawBody: PAYROLL_UPDATED.replace('updated', 'deleted') },
				TOKEN,
			),
		).toBe(false);
		expect(
			verifyGustoSignature(
				{ headers, rawBody: PAYROLL_UPDATED },
				'other-token',
			),
		).toBe(false);
		expect(
			verifyGustoSignature(
				{
					headers: { 'content-type': 'application/json' },
					rawBody: PAYROLL_UPDATED,
				},
				TOKEN,
			),
		).toBe(false);
		expect(
			verifyGustoSignature(
				{
					headers: { 'x-gusto-signature': 'not-a-digest' },
					rawBody: PAYROLL_UPDATED,
				},
				TOKEN,
			),
		).toBe(false);
	});

	it('takes the tokens of two subscriptions (old and new while rotating)', () => {
		const headers = sign(PAYROLL_UPDATED, 'new-token');
		expect(
			verifyGustoSignature(
				{ headers, rawBody: PAYROLL_UPDATED },
				`old-token new-token`,
			),
		).toBe(true);
	});
});

describe('Gusto events', () => {
	it('routes a signed payroll.updated by its body and returns the ids', async () => {
		const corsair = createCorsair({
			plugins: [gusto({ webhookSecret: TOKEN })],
		});
		const result = await processWebhook(
			corsair,
			sign(PAYROLL_UPDATED, TOKEN),
			PAYROLL_UPDATED,
		);
		expect(result).toMatchObject({
			plugin: 'gusto',
			action: 'payrolls.event',
			response: { success: true },
		});
		await expect(
			corsair.gusto.webhooks.payrolls.event.handler({
				headers: sign(PAYROLL_UPDATED, TOKEN),
				rawBody: PAYROLL_UPDATED,
				payload: JSON.parse(PAYROLL_UPDATED),
			}),
		).resolves.toEqual({
			success: true,
			data: JSON.parse(PAYROLL_UPDATED),
		});
	});

	it('answers 401 to a bad signature and to an unsigned event', async () => {
		const { webhooks } = createCorsair({
			plugins: [gusto({ webhookSecret: TOKEN })],
		}).gusto;
		await expect(
			webhooks.employees.event.handler({
				headers: sign(EMPLOYEE_CREATED, 'someone-elses-token'),
				rawBody: EMPLOYEE_CREATED,
				payload: JSON.parse(EMPLOYEE_CREATED),
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
		await expect(
			webhooks.employees.event.handler({
				headers: { 'content-type': 'application/json' },
				rawBody: EMPLOYEE_CREATED,
				payload: JSON.parse(EMPLOYEE_CREATED),
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	});

	it('skips the signature check when Hub already verified the delivery', async () => {
		const { webhooks } = createCorsair({ plugins: [gusto()] }).gusto;
		await expect(
			webhooks.employees.event.handler({
				headers: { 'content-type': 'application/json' },
				rawBody: EMPLOYEE_CREATED,
				payload: JSON.parse(EMPLOYEE_CREATED),
				hubVerified: true,
			}),
		).resolves.toMatchObject({
			success: true,
			data: { event_type: 'employee.created', entity_type: 'Employee' },
		});
	});

	it("answers 400 to a signed body that is not one of the group's events", async () => {
		const body = JSON.stringify({ event_type: 'payroll.updated', uuid: 1 });
		const { webhooks } = createCorsair({
			plugins: [gusto({ webhookSecret: TOKEN })],
		}).gusto;
		await expect(
			webhooks.payrolls.event.handler({
				headers: sign(body, TOKEN),
				rawBody: body,
				payload: JSON.parse(body),
			}),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
	});

	it('claims only signed bodies of documented event types, or a verification request', () => {
		expect(
			matchGustoWebhook({
				headers: sign(PAYROLL_UPDATED, TOKEN),
				body: PAYROLL_UPDATED,
			}),
		).toBe(true);
		expect(
			matchGustoWebhook({
				headers: { 'content-type': 'application/json' },
				body: PAYROLL_UPDATED,
			}),
		).toBe(false);
		const unknown = JSON.stringify({ event_type: 'payroll.exploded' });
		expect(
			matchGustoWebhook({ headers: sign(unknown, TOKEN), body: unknown }),
		).toBe(false);
		expect(GUSTO_WEBHOOK_EVENTS).toContain('payroll.paid');
		expect(GUSTO_WEBHOOK_EVENTS).toContain('employee.terminated');
	});
});

describe('subscription verification', () => {
	const VERIFY = JSON.stringify({
		verification_token: TOKEN,
		webhook_subscription_uuid: '0c3b0e4e-14a4-4b38-a8c4-6d5c6e2e8e00',
	});

	it('answers 200 without putting the token in the event data', async () => {
		const received: unknown[] = [];
		const result = await processWebhook(
			createCorsair({
				plugins: [
					gusto({
						onVerificationToken: (value) => {
							received.push(value);
						},
					}),
				],
			}),
			{ 'content-type': 'application/json' },
			VERIFY,
		);
		expect(result).toMatchObject({
			plugin: 'gusto',
			action: 'subscriptions.verification',
			response: { success: true },
		});
		expect(JSON.stringify(result.response)).not.toContain(TOKEN);
		expect(received).toEqual([
			{
				webhookSubscriptionUuid: '0c3b0e4e-14a4-4b38-a8c4-6d5c6e2e8e00',
				verificationToken: TOKEN,
			},
		]);
	});

	it('keeps only the subscription id in the event data', async () => {
		const { webhooks } = createCorsair({ plugins: [gusto()] }).gusto;
		await expect(
			webhooks.subscriptions.verification.handler({
				headers: { 'content-type': 'application/json' },
				rawBody: VERIFY,
				payload: JSON.parse(VERIFY),
			}),
		).resolves.toEqual({
			success: true,
			data: { webhookSubscriptionUuid: '0c3b0e4e-14a4-4b38-a8c4-6d5c6e2e8e00' },
		});
	});

	it('refuses an empty token', async () => {
		const { webhooks } = createCorsair({ plugins: [gusto()] }).gusto;
		const body = JSON.stringify({
			verification_token: '',
			webhook_subscription_uuid: 'x',
		});
		await expect(
			webhooks.subscriptions.verification.handler({
				headers: {},
				rawBody: body,
				payload: JSON.parse(body),
			}),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
	});
});

describe('tenant routing', () => {
	it("routes by the event's company (resource_uuid) to the account linked at sign-in", () => {
		expect(
			matchGustoTenantWebhook({ headers: {}, body: PAYROLL_UPDATED }),
		).toEqual({
			linkType: 'company_uuid',
			externalId: '5df911a0-e8e9-412d-8aaf-a46ad193dd96',
		});
		const other = PAYROLL_UPDATED.replace(
			'5df911a0-e8e9-412d-8aaf-a46ad193dd96',
			'7b1d0df1-6403-4a06-8768-c1dd7d24d27a',
		);
		expect(matchGustoTenantWebhook({ headers: {}, body: other })).toEqual({
			linkType: 'company_uuid',
			externalId: '7b1d0df1-6403-4a06-8768-c1dd7d24d27a',
		});
	});

	it('leaves a verification request and a non-company resource to the default tenant', () => {
		expect(
			matchGustoTenantWebhook({
				headers: {},
				body: JSON.stringify({
					verification_token: TOKEN,
					webhook_subscription_uuid: 'x',
				}),
			}),
		).toBeNull();
		expect(
			matchGustoTenantWebhook({
				headers: {},
				body: JSON.stringify({
					event_type: 'employee.created',
					resource_type: 'Employee',
					resource_uuid: 'x',
				}),
			}),
		).toBeNull();
	});

	it('is the matcher the plugin registers', () => {
		const plugin = gusto();
		expect(plugin.pluginTenantWebhookMatcher).toBe(matchGustoTenantWebhook);
		expect(plugin.pluginWebhookMatcher).toBe(matchGustoWebhook);
	});
});
