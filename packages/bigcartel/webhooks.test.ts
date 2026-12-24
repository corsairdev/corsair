import { processWebhook, setupCorsair } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createTestDatabase } from 'corsair/tests';
import { bigcartel } from './index';
import { match, webhookContract, webhookSchemas, webhooks } from './webhooks';

// Fixed vectors from the Python hexdigest example in Big Cartel's Verifying webhooks guide.
const fixtures = [
	{
		name: 'account.deauthorized',
		action: 'account.deauthorized',
		raw: '{"account_id":"12","type":"account.deauthorized","payload":"12"}',
		signature:
			'5477ffce489773adf8abf79000766704dcd20e3f77eae052aa920705828c037e',
	},
	{
		name: 'account.updated',
		action: 'account.updated',
		raw: '{"account_id":"12","type":"account.updated","payload":{"data":{"id":"12","attributes":{"customer_email":"private"}}}}',
		signature:
			'fb67e8c4acfbae648937555fd6424071fb50a2f3b437bbd87d6d6b2bce0f24ee',
	},
	{
		name: 'account.plan.upgraded',
		action: 'account.planUpgraded',
		raw: '{"account_id":"12","type":"account.plan.upgraded","payload":{"data":{"id":"12","attributes":{"customer_email":"private"}}}}',
		signature:
			'19533b36243166fb25c531e883f3d9db24bcbb984436f52c7cfe408031e31f3f',
	},
	{
		name: 'account.plan.downgraded',
		action: 'account.planDowngraded',
		raw: '{"account_id":"12","type":"account.plan.downgraded","payload":{"data":{"id":"12","attributes":{"customer_email":"private"}}}}',
		signature:
			'ee9a7be9710092dd79d2f439a0216a88f791fce1f1079387653baee3d72afee2',
	},
	{
		name: 'cart.abandoned',
		action: 'carts.abandoned',
		raw: '{"account_id":"12","type":"cart.abandoned","payload":{"data":{"id":"456","attributes":{"customer_email":"private"}}}}',
		signature:
			'b587f7700c0fa7b554aa58a0719150c669a2b0a99cbb583ebd6fed93883b5fa2',
	},
	{
		name: 'cart.updated',
		action: 'carts.updated',
		raw: '{"account_id":"12","type":"cart.updated","payload":{"data":{"id":"456","attributes":{"customer_email":"private"}}}}',
		signature:
			'7f06ef7225a2cd3861d6953c8cdb4f403d178d202e2a99808612027507d60d8b',
	},
	{
		name: 'order.created',
		action: 'orders.created',
		raw: '{"account_id":"12","type":"order.created","payload":{"data":{"id":"456","attributes":{"customer_email":"private"}}}}',
		signature:
			'7149cba833a28183c81c84b27d68c4fc4be5724b025bf54fb3d09784e5de3238',
	},
	{
		name: 'order.updated',
		action: 'orders.updated',
		raw: '{"account_id":"12","type":"order.updated","payload":{"data":{"id":"456","attributes":{"customer_email":"private"}}}}',
		signature:
			'20011e3c476d82a37593248c0d866c1bec32776cb57942a7018bf681d3fbdc9c',
	},
	{
		name: 'product.created',
		action: 'products.created',
		raw: '{"account_id":"12","type":"product.created","payload":{"data":{"id":"456","attributes":{"customer_email":"private"}}}}',
		signature:
			'6efd11439a15ba25b87de526bacb0dfdce9b13722011c25ee7b2a10e6c14a8bf',
	},
	{
		name: 'product.updated',
		action: 'products.updated',
		raw: '{"account_id":"12","type":"product.updated","payload":{"data":{"id":"456","attributes":{"customer_email":"private"}}}}',
		signature:
			'0a06dc1b4c620505c856edf2ac852383bae013878243ed1ccb7baed7b3077174',
	},
	{
		name: 'product.deleted',
		action: 'products.deleted',
		raw: '{"account_id":"12","type":"product.deleted","payload":"456"}',
		signature:
			'fe00d1e8106af954bfc98bfd333aa055a9ab303aa7ad8e8f8cfefe236b32047c',
	},
	{
		name: 'shipment.created',
		action: 'shipments.created',
		raw: '{"account_id":"12","type":"shipment.created","payload":{"id":"456","customer_note":"private","order_id":"order-1"}}',
		signature:
			'9f63eebd2654d548d552a2ce3b149d840bc705c8238b3f7c5212f7ed7a618b06',
	},
	{
		name: 'shipment.updated',
		action: 'shipments.updated',
		raw: '{"account_id":"12","type":"shipment.updated","payload":{"id":"456","customer_note":"private","order_id":"order-1"}}',
		signature:
			'a45774b635aafbc25508a5212da6f3fec273c1aeed91855b962918b4ebfc352c',
	},
	{
		name: 'shipment.deleted',
		action: 'shipments.deleted',
		raw: '{"account_id":"12","type":"shipment.deleted","payload":"456"}',
		signature:
			'9e0ab504537e925ad6ad46b1b3ef6a9f03bfb9e3514d72b97458dff21419ed14',
	},
];
const { db, cleanup } = createTestDatabase();
const before = jest.fn();
const ran: string[] = [];
const client = createCorsair({
	database: db,
	multiTenancy: true,
	kek: '0123456789abcdef0123456789abcdef',
	plugins: [
		bigcartel({
			webhookHooks: {
				orders: {
					created: {
						before: (ctx, args) => {
							before();
							return { ctx, args, continue: true };
						},
						after: (ctx) => {
							ran.push(ctx.tenantId ?? '');
						},
					},
				},
			},
		}),
	],
});
beforeAll(async () => {
	await setupCorsair(client, { tenantId: 'default', silent: true });
	await client.keys.bigcartel.set_client_secret('test-client');
	for (const [tenantId, id] of [
		['one', '12'],
		['two', '21'],
	] as const) {
		await setupCorsair(client, { tenantId, silent: true });
		await client.withTenant(tenantId).bigcartel.keys.set_shop_id(id);
	}
});
afterAll(() => cleanup());
it.each(fixtures)(
	'accepts a signed $name notification and returns only references',
	async (f) => {
		const headers = { 'X-Webhook-Signature': f.signature };
		const req = {
			url: 'https://example.org/notify',
			headers,
			rawBody: f.raw,
			body: JSON.parse(f.raw),
			query: {},
		};
		expect(webhookContract.verify(req, 'test-client')).toBe(true);
		expect(webhookContract.eventName(req)).toBe(f.action);
		const result = await processWebhook(client, headers, f.raw);
		expect(result).toMatchObject({
			plugin: 'bigcartel',
			action: f.action,
			response: { success: true },
		});
		const [group, action] = f.action.split('.');
		const hook = Reflect.get(Reflect.get(webhooks, group!), action!);
		const request = { ...req, payload: req.body };
		const direct = await hook.handler(
			{ key: 'test-client', keys: { get_shop_id: async () => '12' } },
			request,
		);
		expect(direct.data).toMatchObject({
			account_id: '12',
			type: f.name,
			resourceId: f.name.startsWith('account.') ? '12' : '456',
		});
		expect(webhookSchemas[f.action]!.response.parse(direct.data)).toEqual(
			direct.data,
		);
		expect(JSON.stringify(direct.data)).not.toContain('private');
		await expect(
			hook.handler(
				{ key: 'test-client', keys: { get_shop_id: async () => '21' } },
				request,
			),
		).resolves.toMatchObject({ success: false });
		if (f.name === 'order.created') expect(ran).toEqual(['one']);
	},
);
it('refuses tampering, other shops and unrelated payloads before running hooks', async () => {
	const f = fixtures.find((x) => x.name === 'order.created')!;
	const headers = { 'X-Webhook-Signature': f.signature };
	before.mockClear();
	await expect(
		processWebhook(client, headers, f.raw + ' '),
	).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	expect(match({ headers, body: { type: 'order.created' }, query: {} })).toBe(
		false,
	);
	expect(before).not.toHaveBeenCalled();
});
