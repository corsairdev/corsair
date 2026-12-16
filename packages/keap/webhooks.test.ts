import type { KeapContext } from './index';
import { keap } from './index';
import {
	KEAP_WEBHOOK_EVENTS,
	keapWebhookSchemas,
	keapWebhooksNested,
	matchKeapWebhook,
	verifyKeapHookSecret,
} from './webhooks';

const SECRET = 'whsec-keap-test-81f2';

// A contact.add delivery as docs/resources/rest-hooks shows it.
const DELIVERY = {
	event_key: 'contact.add',
	object_type: 'contact',
	object_keys: [
		{
			id: 42,
			apiUrl: 'https://api.infusionsoft.com/crm/rest/v1/contacts/42',
			timestamp: '2026-12-10T10:00:00.000Z',
		},
	],
};

function ctx(key = SECRET): KeapContext {
	// `unknown` because a webhook handler reads only the key from its context.
	return { key, tenantId: 'acme' } as unknown as KeapContext;
}

function request(
	body: unknown,
	options: {
		headers?: Record<string, string>;
		query?: Record<string, string>;
		hubVerified?: boolean;
	} = {},
) {
	const rawBody = typeof body === 'string' ? body : JSON.stringify(body);
	return {
		payload: body,
		rawBody,
		headers: { 'content-type': 'application/json', ...options.headers },
		query: options.query ?? { tenantId: 'acme', secret: SECRET },
		...(options.hubVerified ? { hubVerified: true } : {}),
	};
}

describe('the X-Hook-Secret check', () => {
	const check = keapWebhooksNested.hookCheck;
	const headers = { 'x-hook-secret': 'keap-temporary-secret-77' };

	it("echoes Keap's X-Hook-Secret on a URL carrying the tenant secret", async () => {
		const raw = { headers, body: '' };
		expect(matchKeapWebhook(raw)).toBe(true);
		expect(check.match(raw)).toBe(true);
		await expect(
			check.handler(ctx(), request('', { headers })),
		).resolves.toEqual({
			success: true,
			responseHeaders: { 'X-Hook-Secret': 'keap-temporary-secret-77' },
			data: { verified: true },
		});
	});

	it('refuses without an echo when the URL lacks the secret or carries another', async () => {
		const queries: Record<string, string>[] = [
			{ tenantId: 'acme' },
			{ tenantId: 'acme', secret: 'whsec-keap-test-81f3' },
			{ tenantId: 'acme', secret: '' },
		];
		for (const query of queries) {
			const result = await check.handler(
				ctx(),
				request('', { headers, query }),
			);
			expect(result).toMatchObject({ success: false, statusCode: 401 });
			expect(result).not.toHaveProperty('responseHeaders');
		}
		// A tenant with no secret stored can never verify a subscription.
		await expect(
			check.handler(ctx(''), request('', { headers })),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	});

	it('is not taken for an event, and an event is not taken for it', () => {
		expect(check.match({ headers: {}, body: DELIVERY })).toBe(false);
		expect(
			keapWebhooksNested.contact.add.match({ headers, body: DELIVERY }),
		).toBe(false);
	});
});

describe('deliveries', () => {
	it('hands over the event and the changed ids for a URL carrying the tenant secret', async () => {
		const handler = keapWebhooksNested.contact.add;
		expect(handler.match({ headers: {}, body: DELIVERY })).toBe(true);
		expect(handler.match({ headers: {}, body: JSON.stringify(DELIVERY) })).toBe(
			true,
		);
		await expect(handler.handler(ctx(), request(DELIVERY))).resolves.toEqual({
			success: true,
			data: DELIVERY,
		});
	});

	it('refuses a delivery without the secret, or with the wrong one', async () => {
		const handler = keapWebhooksNested.contact.add;
		const queries: Record<string, string>[] = [
			{ tenantId: 'acme' },
			{ tenantId: 'acme', secret: `${SECRET}x` },
		];
		for (const query of queries) {
			await expect(
				handler.handler(ctx(), request(DELIVERY, { query })),
			).resolves.toEqual({
				success: false,
				statusCode: 401,
				error: 'Invalid or missing Keap hook secret',
			});
		}
	});

	it('skips the check for a delivery Hub already verified', async () => {
		await expect(
			keapWebhooksNested.contact.add.handler(
				ctx(''),
				request(DELIVERY, { query: {}, hubVerified: true }),
			),
		).resolves.toMatchObject({ success: true });
	});

	it('refuses a body that is not a Keap delivery', async () => {
		await expect(
			keapWebhooksNested.contact.add.handler(
				ctx(),
				request({ event_key: 'contact.add', object_keys: 'none' }),
			),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
	});

	it("matches Keap's own event key spelling", () => {
		const of = (event_key: string) => ({
			headers: {},
			body: { ...DELIVERY, event_key },
		});
		expect(
			keapWebhooksNested.invoicePayment.add.match(of('invoice.payment.add')),
		).toBe(true);
		expect(
			keapWebhooksNested.opportunity.stageMove.match(
				of('opportunity.stage_move'),
			),
		).toBe(true);
		expect(
			keapWebhooksNested.contactGroup.applied.match(of('contactGroup.applied')),
		).toBe(true);
		expect(keapWebhooksNested.contact.add.match(of('contact.edit'))).toBe(
			false,
		);
		expect(matchKeapWebhook(of('contact.merge'))).toBe(false);
		expect(matchKeapWebhook({ headers: {}, body: { id: 1 } })).toBe(false);
		expect(matchKeapWebhook({ headers: {}, body: 'not json' })).toBe(false);
	});

	it('compares the secret in constant time and only as a whole value', () => {
		expect(verifyKeapHookSecret({ query: { secret: SECRET } }, SECRET)).toBe(
			true,
		);
		expect(verifyKeapHookSecret({ query: { secret: [SECRET] } }, SECRET)).toBe(
			true,
		);
		expect(
			verifyKeapHookSecret({ query: { secret: SECRET.slice(0, -1) } }, SECRET),
		).toBe(false);
		expect(verifyKeapHookSecret({ query: { secret: SECRET } }, '')).toBe(false);
		expect(verifyKeapHookSecret({}, SECRET)).toBe(false);
	});
});

describe('registration', () => {
	it('gives every event key Keap lists a handler and a schema', () => {
		// The 46 keys hooks.listEventKeys answers.
		const keys = Object.entries(KEAP_WEBHOOK_EVENTS).flatMap(
			([resource, actions]) => actions.map((action) => `${resource}.${action}`),
		);
		expect(keys).toHaveLength(46);
		expect(Object.keys(keapWebhookSchemas).sort()).toEqual(
			['hookCheck', ...keys].sort(),
		);
		for (const key of keys) {
			const [resource = '', action = ''] = key.split('.');
			const group = keapWebhooksNested[
				resource as keyof typeof KEAP_WEBHOOK_EVENTS
			] as Record<string, unknown>;
			expect(group[action]).toBeDefined();
		}
	});

	it('is the plugin webhook matcher and tree', () => {
		const plugin = keap();
		expect(plugin.webhooks).toBe(keapWebhooksNested);
		expect(plugin.pluginWebhookMatcher).toBe(matchKeapWebhook);
		expect(plugin.webhookSchemas).toBe(keapWebhookSchemas);
	});
});
