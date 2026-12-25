import { createCorsair } from 'corsair/core';
import { ownerrez } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const api = createCorsair({
	plugins: [
		ownerrez({
			key: 'pt_fixture',
			email: 'sam@example.org',
			permissions: { mode: 'open' },
		}),
	],
}).ownerrez.api;
const reply = (body: object, status = 200) =>
	mock.mockResolvedValueOnce(Response.json(body, { status }));
const failure = (code: string, status: number, message = '') => ({
	code,
	doc_url: `https://api.ownerrez.com/help/guides/api-errors#${code}`,
	messages: [message],
	status: 'failed',
	status_code: status,
});

test.each([
	[402, failure('messaging_not_enabled', 402), 'press Grant Access To Me'],
	[403, failure('ip_blocked', 403), 'does not allow the address'],
	[
		400,
		failure(
			'validation_failed',
			400,
			'booking_id does not reference a booking of Ann.',
		),
		'Check booking_id.',
	],
	[
		401,
		failure('invalid_token', 401, 'Invalid username or token'),
		'credentials were not accepted',
	],
])('explains a %i refusal', async (status, body, words) => {
	reply(body, status);
	const failed = api.threads.list({});
	await expect(failed).rejects.toMatchObject({ status });
	await expect(failed).rejects.toThrow(words);
	await expect(failed).rejects.toThrow(body.code);
	await expect(failed).rejects.not.toThrow('Ann');
});

test('takes an answer without items for an empty list', async () => {
	// The reference: "A query that matches nothing returns the envelope without items".
	reply({ limit: 20 });
	expect(await api.bookings.list({ property_ids: [1, 2] })).toEqual({
		limit: 20,
	});
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://api.ownerrez.com/v2/bookings?property_ids=1&property_ids=2',
	);
});

test('previews a quote without saving it', async () => {
	const stay = {
		property_id: 1,
		arrival: '2027-03-01',
		departure: '2027-03-05',
	};
	reply({ total_amount: 500 });
	await api.quotes.preview(stay);
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual({
		...stay,
		test: true,
	});
});

test('refuses what belongs to another operation, before anything is sent', async () => {
	const moved = { id: 1, arrival: '2027-03-01' };
	await expect(api.bookings.update(moved)).rejects.toThrow('no field arrival');
	const consent = { id: 1, opt_out_marketing_email: false };
	await expect(api.contacts.update(consent)).rejects.toThrow(
		'no field opt_out_marketing_email',
	);
	const held = {
		property_id: 1,
		guest_id: 2,
		arrival: '2027-03-01',
		departure: '2027-03-02',
		hold_dates: true,
	};
	await expect(api.quotes.create(held)).rejects.toThrow('no field hold_dates');
	await expect(
		api.bookings.create({
			type: 'booking',
			property_id: 1,
			arrival: '2027-03-01',
			departure: '2027-03-02',
		}),
	).rejects.toThrow('guest_id');
	await expect(
		api.spotRates.update({
			rates: [{ property_id: 1, date: '2027-03-01', currency: 'USD' }],
		}),
	).rejects.toThrow('at least one value');
	// Every list refuses an offset from January 5, 2027.
	const paged = { limit: 20, offset: 20 };
	await expect(api.bookings.list(paged)).rejects.toThrow('no field offset');
	await expect(api.bookings.list({ property_ids: [] })).rejects.toThrow(
		'property_ids',
	);
	await expect(
		api.webhookSubscriptions.create({
			type: 'booking',
			action: 'entity_update',
			webhook_url: 'https://example.org/[set]',
		}),
	).rejects.toThrow('stands for a value');
	expect(mock).not.toHaveBeenCalled();
});
