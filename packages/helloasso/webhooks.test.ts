import { createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair, processWebhook } from 'corsair';
import { helloasso } from './index';

// The signing key shown in https://dev.helloasso.com/docs/secure-webhook
const secret =
	'AyCM0yTeQd8In2OzdP3R2HGTrYiCA818UCFLhrD9BCnNhTriWLipxEDpsaTbdfec';
const options = {
	clientId: 'fixture-id',
	clientSecret: 'fixture-secret',
	webhookSecret: secret,
};
const plugin = helloasso(options);
const contract = plugin.webhookContract!;
/** Signed as that page says: HMAC-SHA256 of the raw body, as hex. */
const signed = (body: object, by = secret) => {
	const rawBody = JSON.stringify(body);
	return {
		rawBody,
		query: {},
		url: 'https://hooks.example.org/a',
		headers: {
			'Content-Type': 'application/json',
			'x-ha-signature': createHmac('sha256', by).update(rawBody).digest('hex'),
		} as Record<string, string>,
	};
};
type Notification = { eventType: string; data: Record<string, unknown> };
// The examples under https://dev.helloasso.com/docs/notification-exemple
const examples: Notification[] = JSON.parse(
	readFileSync(join(__dirname, 'helloasso-notifications.json'), 'utf8'),
);
const order = examples.find(({ eventType }) => eventType === 'Order')!;

test('accepts a signed notification and names it', async () => {
	const request = signed(order);
	expect(await contract.verify(request, secret)).toBe(true);
	expect(contract.eventName(request)).toBe('order.created');
	expect(
		await contract.verify(
			{ ...request, rawBody: request.rawBody.replace('Order', 'Form') },
			secret,
		),
	).toBe(false);
	const capitals = request.headers['x-ha-signature']!.toUpperCase();
	expect(
		await contract.verify(
			{ ...request, headers: { 'X-Ha-Signature': capitals } },
			secret,
		),
	).toBe(true);
});

test('refuses another key, a missing, short or doubled signature, and an empty key', async () => {
	const good = signed(order);
	for (const bad of [
		signed(order, 'other'),
		{ ...good, headers: {} },
		{ ...good, headers: { 'x-ha-signature': 'abc' } },
		{ ...good, rawBody: undefined },
		{ ...good, headers: { ...good.headers, 'X-HA-Signature': 'a' } },
	])
		expect(await contract.verify(bad as typeof good, secret)).toBe(false);
	expect(await contract.verify(signed(order, ' '), ' ')).toBe(false);
	expect(
		contract.eventName(signed({ eventType: 'Other', data: {} })),
	).toBeNull();
	expect(
		contract.eventName(signed({ eventType: 'constructor', data: {} })),
	).toBeNull();
});

const NAMES: Record<string, string> = {
	Order: 'order.created',
	Payment: 'payment.updated',
	Form: 'form.created',
	Organization: 'organization.renamed',
	'Organization.IsCashinCompliant': 'organization.complianceChanged',
};
test('hands on every example of the documentation, without what people wrote', async () => {
	expect(examples.length).toBeGreaterThanOrEqual(12);
	const kinds = new Set<string>();
	for (const example of examples) {
		const name = NAMES[example.eventType]!;
		kinds.add(example.eventType);
		const [group, verb] = name.split('.');
		const seen = jest.fn();
		const corsair = createCorsair({
			plugins: [
				helloasso({
					...options,
					webhookHooks: {
						[group!]: {
							[verb!]: {
								before: (ctx: object, args: { payload: object }) => {
									seen(args.payload);
									return { ctx, args };
								},
							},
						},
					},
				}),
			],
		});
		const { headers, rawBody } = signed(example);
		expect(await processWebhook(corsair, headers, rawBody)).toMatchObject({
			plugin: 'helloasso',
			action: name,
			response: { success: true },
		});
		const got = seen.mock.calls[0]![0];
		expect(plugin.webhookSchemas![name]!.payload!.safeParse(got).success).toBe(
			true,
		);
		expect(got.organizationSlug).toEqual(expect.any(String));
		expect(JSON.stringify(got)).not.toMatch(/@|firstName|payer/);
		if (example.eventType === 'Payment')
			expect(got).toEqual({
				event: 'Payment',
				id: String(example.data.id),
				state: example.data.state,
				orderId: String(Object(example.data.order).id),
				organizationSlug: Object(example.data.order).organizationSlug,
				formType: Object(example.data.order).formType,
				formSlug: Object(example.data.order).formSlug,
			});
	}
	expect([...kinds].sort()).toEqual([
		'Order',
		'Organization',
		'Organization.IsCashinCompliant',
		'Payment',
	]);
	const form = {
		eventType: 'Form',
		data: { formSlug: '3', formType: 'Donation', organizationSlug: 'a' },
	};
	expect(contract.eventName(signed(form))).toBe('form.created');
});

describe('setup', () => {
	const target = 'https://hub.example/webhooks/a1';
	const mock = jest.spyOn(globalThis, 'fetch');
	const ctx = { key: JSON.stringify({ token: 'granted' }) } as never;
	let mine: object[];
	let sent: string[];
	beforeEach(() => {
		sent = [];
		mine = [{ organizationSlug: 'bordeauxchess' }];
		mock.mockReset().mockImplementation(async (address, init) => {
			const path = new URL(String(address)).pathname.replace('/v5', '');
			sent.push(`${init?.method} ${path}`);
			if (init?.method === 'GET') return Response.json(mine);
			if (init?.method === 'DELETE') return new Response(null);
			return Response.json({
				...JSON.parse(String(init?.body)),
				signatureKey: 'made',
			});
		});
	});
	afterAll(() => {
		mock.mockRestore();
	});
	const subscribe = (at = ctx) =>
		contract.subscribe!(at, { target, secret: 'hub', resource: '' } as never);
	const path = '/partners/me/api-notifications/organizations/bordeauxchess';

	test('sets the address of the association and keeps its signing key', async () => {
		expect(await subscribe()).toEqual({
			vendorId: 'bordeauxchess',
			secret: 'made',
		});
		expect(sent).toEqual(['GET /users/me/organizations', `PUT ${path}`]);
		expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))).toEqual({
			url: target,
		});
	});
	test('removes only the address of the association it was set for', async () => {
		await expect(
			contract.unsubscribe!(ctx, { vendorId: 'other' } as never),
		).rejects.toThrow('was left in place');
		expect(sent).toEqual(['GET /users/me/organizations']);
		await contract.unsubscribe!(ctx, { vendorId: 'bordeauxchess' } as never);
		expect(sent.at(-1)).toBe(`DELETE ${path}`);
	});
	test('is not for the key of an association, nor for a sign-in without one association', async () => {
		const key = {
			key: JSON.stringify({ clientId: 'a', clientSecret: 'b' }),
		} as never;
		await expect(subscribe(key)).rejects.toMatchObject({
			code: 'not_supported',
		});
		expect(sent).toEqual([]);
		mine = [];
		await expect(subscribe()).rejects.toMatchObject({ code: 'not_supported' });
	});
	test('says when the right is missing', async () => {
		mock
			.mockReset()
			.mockResolvedValueOnce(Response.json(mine))
			.mockResolvedValueOnce(new Response('{}', { status: 403 }));
		await expect(subscribe()).rejects.toMatchObject({ code: 'needs_admin' });
	});
});
