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
it('hides them also in a record that comes without its type', async () => {
	reply({ id: 'o1', payment_url: 'private', total_amount: 5 });
	expect(
		JSON.stringify(await endpoints.orders.get(ctx, { order_id: 'o1' })),
	).not.toContain('private');
});
it('says so when a new session comes without its link', async () => {
	for (const data of [{ id: 's1' }, { id: 's1', url: '' }]) {
		reply(data);
		await expect(
			endpoints.orderForms.createSession(ctx, {
				body: { order_form_id: 'f1', customer_id: 'c1', address_id: 'a1' },
			}),
		).rejects.toThrow('has no link');
	}
});
it('says so when an order has no link', async () => {
	for (const data of [
		{ object: 'ORDER', id: 'o1' },
		{ ...order(), payment_url: null, status_url: '', invoice_url: null },
	]) {
		reply(data);
		await expect(
			endpoints.orders.revealLinks(ctx, { order_id: 'o1' }),
		).rejects.toThrow('no payment, status or invoice link');
	}
});
const refund = {
	date: '2027-01-04T17:03:26',
	reason: 'duplicate',
	amount: 1000,
	tip_amount: 0,
} as const;
it('says so when another amount was refunded', async () => {
	const back = (shown: object) =>
		reply({
			id: 'r1',
			amount: 1000,
			tip_amount: 0,
			total_amount: 1000,
			completed_at: '2027-01-04T17:03:26Z',
			...shown,
		});
	const send = () =>
		endpoints.orders.refundPayment(ctx, { payment_id: 'p1', body: refund });
	back({});
	await expect(send()).resolves.toMatchObject({ data: { amount: 1000 } });
	back({ amount: 100000, total_amount: 100000 });
	await expect(send()).rejects.toThrow(
		'data.amount is 100000 and not 1000. The refund was made by now.',
	);
	back({ amount: null });
	await expect(send()).rejects.toThrow('Check the outcome before retrying');
});
it('says so when another payment was recorded', async () => {
	const send = () =>
		endpoints.orders.recordPayment(ctx, {
			order_id: 'o1',
			body: {
				amount: 500,
				tip_amount: 100,
				currency: 'usd',
				collection_source: 'CASH',
				date: '2027-01-04',
			},
		});
	// The amount with the tip and without it are both right.
	for (const [applicable_amount, total_amount] of [
		...[
			[500, 600],
			[600, 600],
			[500, 500],
		],
		...[
			['500', '600'],
			['500.00', '600.00'],
		],
	]) {
		reply({ id: 'p1', tip_amount: 100, applicable_amount, total_amount });
		await expect(send()).resolves.toBeTruthy();
	}
	for (const [applicable_amount, total_amount] of [
		[50000, 50000],
		[500, 50000],
		['500.00', '50000.00'],
	]) {
		reply({ id: 'p1', tip_amount: 100, applicable_amount, total_amount });
		await expect(send()).rejects.toThrow('a total of 50000 for 500');
	}
	reply({ id: 'p1', tip_amount: 100 });
	await expect(send()).rejects.toThrow('does not show the amount');
});
it('shows them when somebody asks for the links', async () => {
	reply(order());
	expect(
		(await endpoints.orders.revealLinks(ctx, { order_id: 'o1' })).data,
	).toMatchObject(order());
});
it('believes the message at the top and not the ID beside it', async () => {
	const { orders, customerTeams } = endpoints;
	const runs = [
		() =>
			orders.redeemPromotionCode(ctx, {
				discounted_type: 'order',
				discounted_id: 'o1',
				body: { code: 'BEAVER' },
			}),
		() =>
			customerTeams.setTags(ctx, {
				customer_team_id: 'o1',
				body: { tag_ids: ['t1'] },
			}),
	];
	for (const run of runs) {
		const answer = (message: string) =>
			jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(
					Response.json({ id: 'o1', status: 'success', message }),
				);
		answer('Promotion code could not be applied');
		await expect(run()).rejects.toThrow('Check the outcome before retrying');
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json({
				id: 'o1',
				status: 'failed',
				message: 'Successfully saved',
			}),
		);
		await expect(run()).rejects.toThrow('Check the outcome before retrying');
		answer('Successfully saved');
		await expect(run()).resolves.toMatchObject({ id: 'o1' });
	}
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
