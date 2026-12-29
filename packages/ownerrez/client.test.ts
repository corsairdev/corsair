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
		'https://api.ownerrez.com/v2/bookings?property_ids=1%2C2',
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

test('keeps the charges of a quote unless told to replace them', async () => {
	for (let i = 0; i < 3; i++) reply({ id: 5 });
	await api.quotes.setHold({ id: 5, hold_dates: true });
	await api.quotes.update({ id: 5, notes: 'Late arrival' });
	await api.quotes.update({ id: 5, generate_charges: true });
	expect(
		mock.mock.calls.map(([, init]) => JSON.parse(String(init?.body))),
	).toEqual([
		{ hold_dates: true, generate_charges: false },
		{ notes: 'Late arrival', generate_charges: false },
		{ generate_charges: true },
	]);
});

test('leaves the signed addresses of files out of messages', async () => {
	const message = { id: 1, body: 'attachment_urls', attachments: [{ id: 5 }] };
	const signed = {
		...message,
		attachment_urls: ['https://files.example.org/a?signature=private'],
	};
	reply(signed);
	reply({ items: [signed] });
	expect(await api.messages.get({ id: 1 })).toEqual(message);
	expect(await api.messages.list({ thread_id: 1 })).toEqual({
		items: [message],
	});
});

test('says which houses a fee is for, or refuses it', async () => {
	const fee = { type: 'cleaning_fee', amount: 80 } as const;
	for (const mixed of [
		{ property_ids: [1] },
		{ property_ids: [1], property_scope: 'all' },
		{ property_ids: [], property_scope: 'include' },
		{ season_scope: 'exclude' },
	] as const)
		await expect(
			api.surcharges.create({ ...fee, ...mixed } as never),
		).rejects.toThrow('property_scope include or exclude');
	expect(mock).not.toHaveBeenCalled();
	reply({ id: 1 });
	await api.surcharges.create({
		...fee,
		property_ids: [1],
		property_scope: 'include',
	});
	expect(mock).toHaveBeenCalledTimes(1);
});

test('takes only the kinds of booking and addresses that OwnerRez allows', async () => {
	const stay = {
		property_id: 1,
		arrival: '2027-03-01',
		departure: '2027-03-02',
	};
	for (const type of [null, 'quote_hold', 'linked_availability'])
		await expect(
			api.bookings.create({ ...stay, type } as never),
		).rejects.toThrow('type');
	await expect(
		api.webhookSubscriptions.create({
			type: 'booking',
			action: 'entity_update',
			webhook_url: 'http://example.org/hook',
		}),
	).rejects.toThrow('https');
	const phones = { id: 1, phones: [{ number: '1' }] };
	await expect(api.contacts.update(phones as never)).rejects.toThrow(
		'no field phones',
	);
	expect(mock).not.toHaveBeenCalled();
});

test('clears a caption with null', async () => {
	reply({ id: 1 });
	await api.attachments.update({ id: 1, caption: null });
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual({
		caption: null,
	});
});

test('never completes a saved sign-in from the options', async () => {
	const plugin = ownerrez({ key: 'option', email: 'option' });
	const build = (first: string | null, second: string | null) =>
		plugin.keyBuilder!(
			{
				tenantId: 'default',
				authType: 'api_key',
				hasExplicitAccount: false,
				keys: { get_api_key: async () => first, get_email: async () => second },
			} as never,
			'endpoint',
		);
	await expect(build('saved', null)).rejects.toThrow('email');
	await expect(build(null, 'saved')).rejects.toThrow('api_key');
	const read = async (...saved: Parameters<typeof build>) =>
		JSON.parse(String(await build(...saved)));
	expect(await read('saved', 'saved')).toEqual({
		key: 'saved',
		email: 'saved',
	});
	expect(await read(null, null)).toEqual({ key: 'option', email: 'option' });
});

test('leaves a scope that is stored already to OwnerRez, and refuses what contradicts itself', async () => {
	reply({ id: 1 });
	reply({ id: 1 });
	await api.discounts.update({ id: 1, property_ids: [2] });
	await api.surcharges.update({ id: 1, season_scope: 'include' });
	expect(
		mock.mock.calls.map(([, init]) => JSON.parse(String(init?.body))),
	).toEqual([{ property_ids: [2] }, { season_scope: 'include' }]);
	for (const mixed of [
		{ property_ids: [2], property_scope: 'all' },
		{ property_ids: [] },
	] as const)
		await expect(
			api.surcharges.update({ id: 1, ...mixed } as never),
		).rejects.toThrow('the scope include or exclude');
	expect(mock).toHaveBeenCalledTimes(2);
});

test('sends several values the way each filter documents', async () => {
	for (let i = 0; i < 3; i++) reply({ items: [] });
	await api.tasks.list({ status: ['open', 'completed'], property_ids: [1, 2] });
	await api.surcharges.list({ type: ['cleaning_fee', 'pet_fee'] });
	await api.bookings.list({ property_ids: [1, 2] });
	expect(
		mock.mock.calls.map(([url]) =>
			decodeURIComponent(new URL(String(url)).search),
		),
	).toEqual([
		'?status=open,completed&property_ids=1&property_ids=2',
		'?type=cleaning_fee,pet_fee',
		'?property_ids=1,2',
	]);
});
