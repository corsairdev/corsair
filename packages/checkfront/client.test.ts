import { connect } from './connect-test-helper';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const ready = connect({
	host: 'your-company.checkfront.com',
	permissions: { mode: 'open' },
});
const request = { status: 'OK' };

test('leaves the token of a booking out and the rest as it is', async () => {
	const { api } = (await ready).checkfront;
	const booking = { booking_id: 3149, id: 'PVCA-050314', status_id: 'PAID' };
	mock.mockResolvedValueOnce(
		Response.json({ request, booking: { ...booking, token: 'private' } }),
	);
	expect(await api.bookings.get({ booking_id: 'PVCA-050314' })).toEqual({
		request,
		booking,
	});
});

test('reads an item without dates, as the reference shows it', async () => {
	const { api } = (await ready).checkfront;
	// https://api.checkfront.com/ref/item.html, Unrated Response
	const reply = {
		request,
		query: [],
		item: {
			unit: 'D',
			item_id: 18,
			name: 'Bungee Jumping',
			meta: '{"display_mode":"dropdown","item_package_rate":"","delay":0}',
		},
	};
	mock.mockResolvedValueOnce(Response.json(reply));
	expect(await api.items.get({ item_id: 18 })).toEqual(reply);
});

test('gives an invoice as HTML or as JSON, whichever comes', async () => {
	const { api } = (await ready).checkfront;
	const html = '<h1>Invoice PVCA-050314</h1>';
	const invoice = { request, invoice: html };
	mock
		.mockResolvedValueOnce(new Response(html))
		.mockResolvedValueOnce(Response.json(invoice))
		.mockResolvedValueOnce(
			Response.json({ request: { status: 'ERROR', error: { id: 'x' } } }),
		);
	const get = () => api.bookings.getInvoice({ booking_id: 'PVCA-050314' });
	expect(await get()).toBe(html);
	expect(await get()).toEqual(invoice);
	await expect(get()).rejects.toThrow('reports an error');
});

test('leaves out a date that is undefined, and refuses an empty invoice', async () => {
	const { api } = (await ready).checkfront;
	mock.mockResolvedValueOnce(Response.json({ request, item: {} }));
	await api.items.get({ item_id: 18, start_date: undefined, date: undefined });
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://your-company.checkfront.com/api/3.0/item/18',
	);
	mock.mockResolvedValueOnce(new Response(' '));
	await expect(
		api.bookings.getInvoice({ booking_id: 'PVCA-050314' }),
	).rejects.toThrow('the answer is empty');
});
