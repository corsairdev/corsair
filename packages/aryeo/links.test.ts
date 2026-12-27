import { endpoints } from './endpoints';

// Contexts in these tests hold the key alone, which is all the client reads.
const ctx = { key: 'mock' } as Parameters<typeof endpoints.orders.get>[0];
const order = () => ({
	object: 'ORDER',
	id: 'o1',
	payment_url: 'https://pay.example.org/1',
	status_url: 'https://status.example.org/1',
	invoice_url: 'https://invoice.example.org/1',
});
const reply = (data: object) =>
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ status: 'success', data }));

it('hides the open links of an order, also inside other records', async () => {
	reply(order());
	expect(await endpoints.orders.get(ctx, { order_id: 'o1' })).toEqual({
		status: 'success',
		data: { object: 'ORDER', id: 'o1' },
	});
	reply({
		object: 'LISTING',
		id: 'l1',
		orders: [order()],
		title: 'payment_url',
	});
	const listing = await endpoints.listings.get(ctx, { listing_id: 'l1' });
	expect(JSON.stringify(listing)).not.toContain('example.org');
	expect(listing.data).toMatchObject({
		orders: [{ id: 'o1' }],
		title: 'payment_url',
	});
});
it('shows them when somebody asks for the links', async () => {
	reply(order());
	expect(
		(await endpoints.orders.revealLinks(ctx, { order_id: 'o1' })).data,
	).toMatchObject(order());
});
it('takes fail and error for a refusal, also with status 200', async () => {
	for (const status of ['fail', 'error']) {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ status, message: 'private' }));
		await expect(
			endpoints.tags.create(ctx, {
				body: { type: 'order', name: 'a', color: '#FFFFFF' },
			}),
		).rejects.toThrow('failed with 400');
	}
});
