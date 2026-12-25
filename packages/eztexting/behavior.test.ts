import { createCorsair } from 'corsair/core';
import { eztexting } from './index';

const api = createCorsair({
	plugins: [
		eztexting({ keyId: 'ezk_1', key: 'secret', permissions: { mode: 'open' } }),
	],
}).eztexting.api;
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const sentUrl = (n = 0) => new URL(String(mock.mock.calls[n]![0]));

it('sends filters under the names EZ Texting uses', async () => {
	mock.mockResolvedValueOnce(Response.json({ content: [] }));
	await api.messages.list({
		incoming: true,
		messageId: '128443910003',
		deliveryState: 'DELIVERED,NOT_DELIVERED',
		sentBefore: '2026-11-06T00:00:00Z',
		page: 0,
	});
	expect(Object.fromEntries(sentUrl().searchParams)).toEqual({
		'filters[incoming][eq]': 'true',
		'filters[messageId][eq]': '128443910003',
		'filters[deliveryState][in]': 'DELIVERED,NOT_DELIVERED',
		'filters[sentAt][lte]': '2026-11-06T00:00:00Z',
		page: '0',
	});
});

it('repeats phone numbers in the address when a group changes', async () => {
	mock.mockResolvedValueOnce(Response.json(['15551234567', '15559876543']));
	const phoneNumbers = ['15551234567', '15559876543'];
	expect(await api.groups.addContacts({ id: '7', phoneNumbers })).toEqual(
		phoneNumbers,
	);
	expect(sentUrl().searchParams.getAll('phoneNumbers')).toEqual(phoneNumbers);
});

it('never shows a signing secret', async () => {
	const hook = {
		id: '9127',
		type: 'contact.created',
		callbackUrl: 'https://example.com/hook',
		secret: 'private',
	};
	mock.mockResolvedValueOnce(Response.json({ content: [hook] }));
	expect(JSON.stringify(await api.webhooks.list({}))).not.toContain('private');
	mock.mockResolvedValueOnce(Response.json(hook));
	const one = await api.webhooks.get({ id: '9127' });
	expect(one).toMatchObject({ callbackUrl: hook.callbackUrl });
	expect(JSON.stringify(one)).not.toContain('private');
});

it('says which scope a key lacks and when the credits are gone', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{
				status: 403,
				detail: 'API key is missing required scope contacts:read',
			},
			{ status: 403 },
		),
	);
	await expect(api.contacts.list({})).rejects.toThrow(
		'the key needs the scope contacts:read',
	);
	const broke = { errors: [{ message: 'INSUFFICIENT_BALANCE for 1555' }] };
	mock.mockResolvedValueOnce(Response.json(broke, { status: 400 }));
	const send = api.messages.send({ toNumbers: ['15551234567'], message: 'Hi' });
	await expect(send).rejects.toThrow('(400, INSUFFICIENT_BALANCE)');
	await expect(send).rejects.not.toThrow('1555');
});

it('returns nothing for changes without a result', async () => {
	mock.mockResolvedValueOnce(Response.json({}));
	expect(await api.messages.remove({ ids: ['128443910003'] })).toBeNull();
	mock.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		await api.conversations.markRead({ idList: ['EZ_1_2_15551234567'] }),
	).toBeNull();
});

it('cannot mark messages as read by reading them', async () => {
	const args = { userNumber: '1', contactNumber: '2', read: true };
	await expect(api.conversations.listMessages(args)).rejects.toThrow('read');
	expect(mock).not.toHaveBeenCalled();
});

it('takes a purchase as done when the reply leaves fields out', async () => {
	const bought = { boughtCredits: 500, amount: 20 };
	mock.mockResolvedValueOnce(Response.json(bought));
	expect(
		await api.credits.buy({ credits: 500, creditCardLastFour: '4242' }),
	).toEqual(bought);
	for (const run of [api.keywords.acquire, api.keywords.buy]) {
		mock.mockResolvedValueOnce(Response.json({ keyword: 'PIZZA' }));
		expect(await run({ keyword: 'PIZZA', creditCardLastFour: '4242' })).toEqual(
			{ keyword: 'PIZZA' },
		);
	}
});

it('refuses hidden parts in an address, not stars in a message', async () => {
	const joinMessage = '***See https://example.com***';
	mock.mockResolvedValueOnce(Response.json({ keyword: 'JOIN' }));
	await api.keywords.update({ keyword: 'JOIN', joinMessage });
	expect(mock).toHaveBeenCalledTimes(1);
	// A link in a text for customers is theirs to read, and saves as it is.
	const link = 'https://example.com/menu?lang=en';
	for (const text of [link, 'https://example.com/***']) {
		const keyword = { keyword: 'JOIN', joinMessage: text };
		mock.mockResolvedValueOnce(
			Response.json({ id: 7, ...keyword, forwardUrl: link }),
		);
		expect(await api.keywords.get({ keyword: 'JOIN' })).toEqual({
			id: 7,
			...keyword,
			forwardUrl: 'https://example.com/menu?lang=***',
		});
		mock.mockResolvedValueOnce(Response.json({}));
		await api.keywords.update(keyword);
	}
	expect(mock).toHaveBeenCalledTimes(5);
	mock.mockClear();
	const forwardUrl = 'https://example.com/a?token=***';
	await expect(
		api.keywords.update({ keyword: 'JOIN', forwardUrl }),
	).rejects.toThrow('whole address');
	expect(mock).not.toHaveBeenCalled();
});
