import { saleorEndpointInputSchemas as inputs } from './endpoints/types';

const takes = (id: keyof typeof inputs, value: object) =>
	inputs[id].safeParse(value).success;
const id = 'T3JkZXI6MTIz';

it('never lets nothing, or an unknown filter, stand for everything', () => {
	expect(takes('products.bulkDelete', { ids: [] })).toBe(false);
	expect(takes('products.bulkDelete', { ids: [''] })).toBe(false);
	expect(takes('products.bulkDelete', { ids: [id] })).toBe(true);
	expect(takes('variants.bulkDelete', {})).toBe(false);
	expect(takes('variants.bulkDelete', { ids: [id], skus: ['A'] })).toBe(false);
	expect(takes('variants.bulkDelete', { skus: ['A'] })).toBe(true);
	expect(takes('stocks.delete', { variantId: id, warehouseIds: [] })).toBe(
		false,
	);
	expect(takes('orders.list', { where: { statusx: { eq: 'x' } } })).toBe(false);
	expect(takes('apps.dismissProblems', { input: { byApp: {} } })).toBe(false);
	expect(takes('fulfillments.returnProducts', { order: id, input: {} })).toBe(
		false,
	);
});

it('asks for the one record a change is about', () => {
	const input = { name: 'Shirt' };
	expect(takes('products.update', { input })).toBe(false);
	expect(takes('products.update', { id, input })).toBe(true);
	expect(takes('products.update', { externalReference: 'A', input })).toBe(
		true,
	);
	expect(takes('products.update', { id, externalReference: 'A', input })).toBe(
		false,
	);
	expect(takes('products.delete', {})).toBe(false);
});

it('asks for what Saleor would clear, email or pay in silence', () => {
	expect(takes('shop.setAddress', { input: {} })).toBe(false);
	expect(takes('shop.setAddress', { input: { city: 'Utrecht' } })).toBe(false);
	expect(takes('shippingZones.update', { id, input: { name: 'EU' } })).toBe(
		false,
	);
	expect(
		takes('shippingZones.update', { id, input: { name: 'EU', default: true } }),
	).toBe(true);
	expect(takes('menuItems.update', { id, input: { name: 'A' } })).toBe(false);
	expect(
		takes('menuItems.update', { id, input: { name: 'A', url: null } }),
	).toBe(true);
	expect(takes('menus.assign', { navigationType: 'MAIN' })).toBe(false);
	expect(takes('menus.assign', { navigationType: 'MAIN', menu: null })).toBe(
		true,
	);
	expect(
		takes('fulfillments.setTracking', { id, input: { trackingNumber: 'A' } }),
	).toBe(false);
	expect(
		takes('fulfillments.setTracking', { id, input: { notifyCustomer: false } }),
	).toBe(false);
	const pay = { id, actionType: 'REFUND' };
	expect(takes('transactions.requestAction', pay)).toBe(false);
	expect(takes('transactions.requestAction', { ...pay, amount: 0 })).toBe(
		false,
	);
	expect(takes('transactions.requestAction', { ...pay, amount: 5 })).toBe(true);
	expect(takes('refunds.create', { id, input: { reason: 'Late' } })).toBe(
		false,
	);
	const line = (quantity: number) => ({
		lines: [{ id, quantity }],
		transactionId: id,
	});
	expect(takes('refunds.create', { id, input: line(1) })).toBe(true);
	expect(takes('refunds.create', { id, input: line(0) })).toBe(false);
	for (const amount of [0, -5]) {
		const input = { amount, transactionId: id };
		expect(takes('refunds.create', { id, input })).toBe(false);
		expect(takes('refunds.update', { id, input })).toBe(false);
	}
	expect(
		takes('refunds.update', { id, input: { addLines: [{ id, quantity: 0 }] } }),
	).toBe(false);
	expect(takes('refunds.send', { id, grantedRefundId: id })).toBe(false);
	expect(takes('checkouts.setDeliveryMethod', { id })).toBe(false);
	const events = (asyncEvents: string[], syncEvents: string[]) =>
		takes('webhooks.update', { id, input: { asyncEvents, syncEvents } });
	expect(events([], [])).toBe(false);
	expect(events(['ORDER_CREATED'], [])).toBe(true);
	expect(takes('webhooks.update', { id, input: { isActive: false } })).toBe(
		true,
	);
	const off = { isActive: false, asyncEvents: [], syncEvents: [] };
	expect(takes('webhooks.update', { id, input: off })).toBe(true);
});

it('asks for a whole address, as Saleor empties what is left out', () => {
	const street = {
		country: 'NL',
		city: 'Utrecht',
		streetAddress1: 'Oudegracht 1',
	};
	const person = { ...street, lastName: 'Jansen' };
	for (const change of ['orders.update', 'draftOrders.update'] as const)
		for (const which of ['shippingAddress', 'billingAddress']) {
			const input = (address: object) => ({ id, input: { [which]: address } });
			expect(takes(change, input({ postalCode: '3511 AB' }))).toBe(false);
			expect(takes(change, input(street))).toBe(false);
			expect(takes(change, input(person))).toBe(true);
			expect(takes(change, input({ ...street, companyName: 'Acme' }))).toBe(
				true,
			);
		}
	expect(takes('addresses.update', { id, input: { city: 'Utrecht' } })).toBe(
		false,
	);
	expect(takes('addresses.update', { id, input: person })).toBe(true);
});

it('keeps what can be bought out of the general operations', () => {
	const pickup = { clickAndCollectOption: 'DISABLED' };
	expect(takes('warehouses.update', { id, input: pickup })).toBe(false);
	expect(takes('warehouses.update', { id, input: { isPrivate: true } })).toBe(
		false,
	);
	expect(takes('warehouses.setPickup', { id, input: pickup })).toBe(true);
	expect(takes('warehouses.setPickup', { id, input: {} })).toBe(false);
	const input = { trackInventory: false };
	expect(takes('variants.update', { id, input })).toBe(false);
	expect(takes('variants.setTrackInventory', { id, input })).toBe(true);
});

it('keeps access, email and publishing out of the general operations', () => {
	for (const input of [
		{ email: 'sam@example.org' },
		{ isActive: false },
		{ isConfirmed: true },
	]) {
		expect(takes('customers.update', { id, input })).toBe(false);
		expect(takes('customers.updateAccess', { id, input })).toBe(true);
	}
	expect(takes('customers.updateAccess', { id, input: {} })).toBe(false);
	const person = { email: 'sam@example.org' };
	expect(takes('customers.create', { input: person })).toBe(true);
	for (const more of [{ redirectUrl: 'https://a.example' }, { channel: 'nl' }])
		expect(takes('customers.create', { input: { ...person, ...more } })).toBe(
			false,
		);
	expect(takes('customers.createAndInvite', { input: person })).toBe(false);
	expect(takes('pages.update', { id, input: { isPublished: true } })).toBe(
		false,
	);
	expect(
		takes('collections.update', { id, input: { isPublished: true } }),
	).toBe(false);
});

it('leaves out switches that reach further than they say', () => {
	expect(
		takes('taxes.updateClass', { id, input: { removeCountryRates: ['NL'] } }),
	).toBe(false);
	expect(
		takes('taxes.updateConfiguration', {
			id,
			input: { removeCountriesConfiguration: ['NL'] },
		}),
	).toBe(false);
	expect(
		takes('fulfillments.returnProducts', {
			order: id,
			input: { refund: true, amountToRefund: 5 },
		}),
	).toBe(false);
});

it('checks dates against the calendar, and JSON text', () => {
	const from = (startDate: string) =>
		takes('promotions.update', { id, input: { startDate } });
	expect(from('2026-02-28T09:00:00Z')).toBe(true);
	expect(from('2026-02-31T09:00:00Z')).toBe(false);
	expect(from('tomorrow')).toBe(false);
	const text = (description: string) =>
		takes('products.update', { id, input: { description } });
	expect(text('{"blocks":[]}')).toBe(true);
	expect(text('Soft linen')).toBe(false);
});
