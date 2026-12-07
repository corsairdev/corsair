import { ApiError } from 'corsair/http';
import type { MailblusterContext } from './context';
import {
	fieldsCreate,
	fieldsDelete,
	fieldsList,
	fieldsUpdate,
	leadsCreate,
	leadsDelete,
	leadsGet,
	leadsUpdate,
	ordersCreate,
	ordersDelete,
	ordersGet,
	ordersList,
	ordersUpdate,
	productsCreate,
	productsDelete,
	productsGet,
	productsList,
	productsUpdate,
} from './endpoints';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));

// Live round trip against a real MailBluster brand. Everything it creates is
// named corsair-plugin-test and deleted at the end. The only lead is our own
// test address, created unsubscribed and without double opt-in, so nothing
// is emailed.
const key = process.env.MAILBLUSTER_API_KEY;
const live = key ? it : it.skip;
if (!key) {
	console.warn(
		'MAILBLUSTER_API_KEY is not set; skipping the live MailBluster run',
	);
}

const ctx = { key } as MailblusterContext;
const stamp = Date.now().toString(36);
// A new address per run, so two runs never share (or delete) one lead.
const email = `pranay+mailbluster-test-${stamp}@corsair.dev`;
const productId = `corsair-plugin-test-${stamp}`;
const orderId = `corsair-plugin-test-order-${stamp}`;
const mergeTag = `corsair_plugin_test_${stamp}`;

function line(op: string, detail: string) {
	console.log(`PASS ${op.padEnd(16)} ${detail}`);
}

live(
	'runs every operation against MailBluster',
	async () => {
		const fieldsBefore = await fieldsList(ctx, {});
		line('fields.list', `${fieldsBefore.fields.length} fields`);

		// Custom fields are a paid feature: on the free Starter plan every
		// field write answers 403 FeatureLocked.
		let fieldId: number | undefined;
		// What still exists in MailBluster; the finally block removes it if a
		// step fails, trying every deletion even when one of them fails.
		const left = { field: false, lead: false, product: false, order: false };
		try {
			const field = await fieldsCreate(ctx, {
				fieldLabel: 'Corsair plugin test',
				fieldMergeTag: mergeTag,
			}).catch((e: unknown) => e);
			if (field instanceof ApiError) {
				expect(field.status).toBe(403);
				line('fields.create', `403 on this plan: "${field.message}"`);
			} else {
				const made = field as Awaited<ReturnType<typeof fieldsCreate>>;
				fieldId = made.field.id as number;
				left.field = true;
				expect(made.field.fieldMergeTag).toBe(mergeTag);
				line('fields.create', `id=${fieldId} "${made.message}"`);
				const renamed = await fieldsUpdate(ctx, {
					fieldId,
					fieldLabel: 'Corsair plugin test (renamed)',
					fieldMergeTag: mergeTag,
				});
				expect(renamed.field.fieldLabel).toBe('Corsair plugin test (renamed)');
				line('fields.update', `"${renamed.message}"`);
			}

			const created = await leadsCreate(ctx, {
				email,
				subscribed: false,
				firstName: 'Corsair',
				lastName: 'Plugin Test',
				...(fieldId ? { fields: { [mergeTag]: 'hello' } } : {}),
				tags: ['corsair-plugin-test'],
			});
			left.lead = true;
			expect(created.lead.subscribed).toBe(false);
			expect(created.lead.tags).toContain('corsair-plugin-test');
			line(
				'leads.create',
				`id=${created.lead.id} subscribed=${created.lead.subscribed} optInStatus=${created.lead.optInStatus} "${created.message}"`,
			);

			const byEmail = await leadsGet(ctx, { email: email.toUpperCase() });
			expect(byEmail.id).toBe(created.lead.id);
			if (fieldId) expect(byEmail.fields?.[mergeTag]).toBe('hello');
			line('leads.get', `by email (any case) -> id=${byEmail.id}`);

			const updated = await leadsUpdate(ctx, {
				email,
				firstName: 'Corsair2',
				addTags: ['corsair-plugin-test-2'],
				removeTags: ['corsair-plugin-test'],
			});
			expect(updated.lead.firstName).toBe('Corsair2');
			expect(updated.lead.tags).toEqual(['corsair-plugin-test-2']);
			line('leads.update', `tags=${JSON.stringify(updated.lead.tags)}`);

			const product = await productsCreate(ctx, {
				id: productId,
				name: 'Corsair plugin test product',
			});
			left.product = true;
			expect(product.product.id).toBe(productId);
			line('products.create', `"${product.message}"`);

			const products = await productsList(ctx, { pageNo: 1, perPage: 5 });
			expect(products.products.some((p) => p.id === productId)).toBe(true);
			line(
				'products.list',
				`${products.products.length} on page ${products.meta?.pageNo}/${products.meta?.totalPage}`,
			);

			const got = await productsGet(ctx, { productId });
			expect(got.name).toBe('Corsair plugin test product');
			line('products.get', `name="${got.name}"`);

			const renamedProduct = await productsUpdate(ctx, {
				productId,
				name: 'Corsair plugin test product 2',
			});
			expect(renamedProduct.product.name).toBe('Corsair plugin test product 2');
			line('products.update', `"${renamedProduct.message}"`);

			const order = await ordersCreate(ctx, {
				id: orderId,
				customer: { email, subscribed: false },
				currency: 'USD',
				totalPrice: 6.3,
				items: [
					{
						id: productId,
						name: 'Corsair plugin test product 2',
						price: 3.15,
						quantity: 2,
					},
				],
			});
			left.order = true;
			expect(order.order.id).toBe(orderId);
			expect(order.order.lead?.id).toBe(created.lead.id);
			line(
				'orders.create',
				`total=${order.order.totalPrice} ${order.order.currency} items=${order.order.orderItems?.length}`,
			);

			const orders = await ordersList(ctx, { perPage: 5 });
			expect(orders.orders.some((o) => o.id === orderId)).toBe(true);
			line(
				'orders.list',
				`${orders.orders.length} order(s), meta.total=${orders.meta?.total}`,
			);

			const gotOrder = await ordersGet(ctx, { orderId });
			expect(gotOrder.orderItems?.[0]?.product?.id).toBe(productId);
			line('orders.get', `item quantity=${gotOrder.orderItems?.[0]?.quantity}`);

			const updatedOrder = await ordersUpdate(ctx, {
				orderId,
				totalPrice: 9.45,
				items: [
					{
						id: productId,
						name: 'Corsair plugin test product 2',
						price: 3.15,
						quantity: 3,
					},
				],
			});
			expect(Number(updatedOrder.order.totalPrice)).toBeCloseTo(9.45);
			line('orders.update', `total=${updatedOrder.order.totalPrice}`);

			const orderGone = await ordersDelete(ctx, { orderId });
			left.order = false;
			line('orders.delete', `"${orderGone.message}"`);

			const productGone = await productsDelete(ctx, { productId });
			left.product = false;
			line('products.delete', `"${productGone.message}"`);

			const leadGone = await leadsDelete(ctx, { email });
			left.lead = false;
			line('leads.delete', `"${leadGone.message}"`);

			if (fieldId) {
				const fieldGone = await fieldsDelete(ctx, { fieldId });
				left.field = false;
				line('fields.delete', `"${fieldGone.message}"`);
			}
		} finally {
			const cleanup: Array<Promise<unknown>> = [];
			if (left.order) cleanup.push(ordersDelete(ctx, { orderId }));
			if (left.product) cleanup.push(productsDelete(ctx, { productId }));
			if (left.lead) cleanup.push(leadsDelete(ctx, { email }));
			if (left.field && fieldId) cleanup.push(fieldsDelete(ctx, { fieldId }));
			const results = await Promise.allSettled(cleanup);
			const failedCleanup = results.filter((r) => r.status === 'rejected');
			if (failedCleanup.length)
				console.warn(`${failedCleanup.length} cleanup deletion(s) failed`);
		}

		// The lead is gone: a 404 whose message names the reason, not the email.
		const missing = await leadsGet(ctx, { email }).catch((e: unknown) => e);
		expect(missing).toBeInstanceOf(ApiError);
		expect((missing as ApiError).status).toBe(404);
		expect((missing as ApiError).message).not.toContain('@');
		line(
			'leads.get',
			`after delete -> ${(missing as ApiError).status} "${(missing as ApiError).message}"`,
		);

		const badKey = await fieldsList(
			{ key: 'not-a-key' } as MailblusterContext,
			{},
		).catch((e: unknown) => e);
		expect((badKey as ApiError).status).toBe(401);
		line('auth', `bad key -> 401 "${(badKey as ApiError).message}"`);
	},
	60_000,
);
