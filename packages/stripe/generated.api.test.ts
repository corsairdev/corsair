import 'dotenv/config';
import { Coupons, Customers } from './endpoints';
import { stripeGeneratedEndpointsNested as api } from './endpoints/generated/catalog';
import type { StripeContext } from './index';

/**
 * Live runs of the generated operations. Test-mode keys only: the suite
 * creates and deletes coupons, promotion codes, products, quotes and files.
 */
const key = process.env.STRIPE_API_KEY;
const testMode = Boolean(key && /^(sk|rk)_test_/.test(key));
if (!testMode)
	console.warn(
		'Stripe generated live tests skipped: STRIPE_API_KEY is missing or not a test-mode key.',
	);
const live = testMode ? describe : describe.skip;

live('Stripe generated operations (live, test mode)', () => {
	const ctx = { key, db: {} } as StripeContext;
	const stamp = Date.now().toString(36);

	it('updates a coupon, then creates, lists, switches off and reads a promotion code', async () => {
		// coupons.create is a hand-written operation.
		const coupon = await Coupons.create(ctx, {
			percent_off: 10,
			duration: 'once',
			name: `Live ${stamp}`,
		});
		try {
			const renamed = await api.coupons.update(ctx, {
				coupon: coupon.id ?? '',
				name: `Live ${stamp} renamed`,
				metadata: { suite: 'generated', stamp },
			});
			expect(renamed.name).toBe(`Live ${stamp} renamed`);
			expect(renamed.metadata?.stamp).toBe(stamp);

			const code = `LIVE${stamp.toUpperCase()}`;
			const promo = await api.promotionCodes.create(ctx, {
				promotion: { type: 'coupon', coupon: coupon.id ?? '' },
				code,
				metadata: { stamp },
			});
			expect(promo.code).toBe(code);
			expect(promo.active).toBe(true);

			const listed = await api.promotionCodes.list(ctx, {
				code,
				active: true,
				limit: 5,
			});
			expect((listed.data ?? []).map((entry) => entry?.id)).toContain(promo.id);

			const off = await api.promotionCodes.update(ctx, {
				promotion_code: promo.id ?? '',
				active: false,
				metadata: { switched_off: 'true' },
			});
			expect(off.active).toBe(false);
			const read = await api.promotionCodes.get(ctx, {
				promotion_code: promo.id ?? '',
				expand: ['promotion.coupon'],
			});
			expect(read.active).toBe(false);
			expect(read.metadata?.switched_off).toBe('true');
		} finally {
			await api.coupons.delete(ctx, { coupon: coupon.id });
		}
	});

	it('sends arrays of objects in the bracket form (checkout line items)', async () => {
		const product = await api.products.create(ctx, {
			name: `Live ${stamp}`,
			default_price_data: { currency: 'usd', unit_amount: 500 },
		});
		try {
			const session = await api.checkout.sessions.create(ctx, {
				mode: 'payment',
				line_items: [{ price: String(product.default_price), quantity: 2 }],
				success_url: 'https://example.com/done',
			});
			expect(session.amount_total).toBe(1000);
			const items = await api.checkout.sessions.listLineItems(ctx, {
				session: session.id ?? '',
			});
			expect(items.data?.[0]?.quantity).toBe(2);
			const expired = await api.checkout.sessions.expire(ctx, {
				session: session.id ?? '',
			});
			expect(expired.status).toBe('expired');
		} finally {
			await api.products.update(ctx, { id: product.id ?? '', active: false });
		}
	});

	it('searches, lists with a range filter, and reads a quote PDF as a file', async () => {
		const recent = await api.balanceTransactions.list(ctx, {
			limit: 3,
			created: { gte: 1 },
		});
		expect(recent.object).toBe('list');
		const found = await api.customers.search(ctx, {
			query: "email:'nobody@example.com'",
		});
		expect(Array.isArray(found.data)).toBe(true);

		const product = await api.products.create(ctx, {
			name: `Quote ${stamp}`,
			default_price_data: { currency: 'usd', unit_amount: 1200 },
		});
		// Each object is cleaned up on its own, whatever fails after it exists.
		const cleanup: Array<() => Promise<unknown>> = [
			() => api.products.update(ctx, { id: product.id ?? '', active: false }),
		];
		try {
			const buyer = await Customers.create(ctx, { name: `Quote ${stamp}` });
			cleanup.push(() => Customers.delete(ctx, { id: buyer.id }));
			const quote = await api.quotes.create(ctx, {
				customer: buyer.id,
				line_items: [{ price: String(product.default_price), quantity: 1 }],
			});
			cleanup.push(() => api.quotes.cancel(ctx, { quote: quote.id ?? '' }));
			const final = await api.quotes.finalizeQuote(ctx, {
				quote: quote.id ?? '',
			});
			expect(final.status).toBe('open');
			const pdf = await api.quotes.pdf(ctx, { quote: quote.id ?? '' });
			expect(pdf.contentType).toBe('application/pdf');
			expect(pdf.byteLength).toBeGreaterThan(1000);
		} finally {
			for (const step of cleanup.reverse()) {
				await step().catch((error: unknown) =>
					console.warn('Stripe live test cleanup failed:', error),
				);
			}
		}
	});

	it('uploads a file to files.stripe.com', async () => {
		const png =
			'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
		const file = await api.files.create(ctx, {
			purpose: 'business_logo',
			file: { base64: png, filename: 'dot.png', contentType: 'image/png' },
		});
		expect(file.purpose).toBe('business_logo');
		expect(file.size).toBeGreaterThan(0);
	});

	it('keeps Stripe’s reason, status and code in errors', async () => {
		await expect(
			api.promotionCodes.get(ctx, { promotion_code: 'promo_missing' }),
		).rejects.toMatchObject({
			name: 'StripeAPIError',
			status: 404,
			code: 'resource_missing',
			message: expect.stringContaining('Stripe 404: No such promotion code'),
		});
	});
});
