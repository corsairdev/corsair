import { createCorsair } from 'corsair/core';
import { surgeEndpointMeta } from './endpoints';
import { surge } from './index';

const key = 'fixture';
const api = createCorsair({
	plugins: [surge({ key, permissions: { mode: 'open' } })],
}).surge.api;
const readonly = createCorsair({
	plugins: [surge({ key, permissions: { mode: 'readonly' } })],
}).surge.api;
it('accounts.archive sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.accounts.archive>[0] = { id: 'example_1' };
	const expected = {
		brand_name: 'brand_name_1',
		id: 'example_1',
		name: 'Example',
		organization: {
			address: {
				country: 'US',
				line1: 'line1_1',
				line2: 'line2_1',
				locality: 'locality_1',
				name: 'Example',
				postal_code: 'postal_code_1',
				region: 'region_1',
			},
			contact: {
				title: 'ceo',
				email: 'member@example.com',
				first_name: 'Example',
				last_name: 'Example',
				phone_number: '+12025550123',
				title_other: 'title_other_1',
			},
			country: 'US',
			email: 'member@example.com',
			identifier: '+12025550123',
			identifier_type: 'ein',
			industry: 'agriculture',
			mobile_number: 'mobile_number_1',
			regions_of_operation: [],
			registered_name: 'registered_name_1',
			stock_exchange: 'amex',
			stock_symbol: 'stock_symbol_1',
			type: 'co_op',
			website: 'https://example.com/updates',
		},
		time_zone: 'time_zone_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['accounts.archive'].riskLevel).toBe('destructive');
	await expect(readonly.accounts.archive(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.accounts.archive(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/accounts/example_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('accounts.checkStatus sends GET with read permissions', async () => {
	const args: Parameters<typeof api.accounts.checkStatus>[0] = {
		account_id: 'account_1',
		capabilities: ['local_messaging'],
	};
	const expected = { capabilities: {} };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['accounts.checkStatus'].riskLevel).toBe('read');
	expect(await api.accounts.checkStatus(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/accounts/account_1/status',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ capabilities: ['local_messaging'] });
	expect(init?.body).toBeUndefined();
});
it('accounts.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.accounts.create>[0] = {
		body: { name: 'Example' },
	};
	const expected = {
		brand_name: 'brand_name_1',
		id: 'example_1',
		name: 'Example',
		organization: {
			address: {
				country: 'US',
				line1: 'line1_1',
				line2: 'line2_1',
				locality: 'locality_1',
				name: 'Example',
				postal_code: 'postal_code_1',
				region: 'region_1',
			},
			contact: {
				title: 'ceo',
				email: 'member@example.com',
				first_name: 'Example',
				last_name: 'Example',
				phone_number: '+12025550123',
				title_other: 'title_other_1',
			},
			country: 'US',
			email: 'member@example.com',
			identifier: '+12025550123',
			identifier_type: 'ein',
			industry: 'agriculture',
			mobile_number: 'mobile_number_1',
			regions_of_operation: [],
			registered_name: 'registered_name_1',
			stock_exchange: 'amex',
			stock_symbol: 'stock_symbol_1',
			type: 'co_op',
			website: 'https://example.com/updates',
		},
		time_zone: 'time_zone_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['accounts.create'].riskLevel).toBe('destructive');
	await expect(readonly.accounts.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.accounts.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.surge.app/accounts');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('accounts.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.accounts.get>[0] = { id: 'example_1' };
	const expected = {
		brand_name: 'brand_name_1',
		id: 'example_1',
		name: 'Example',
		organization: {
			address: {
				country: 'US',
				line1: 'line1_1',
				line2: 'line2_1',
				locality: 'locality_1',
				name: 'Example',
				postal_code: 'postal_code_1',
				region: 'region_1',
			},
			contact: {
				title: 'ceo',
				email: 'member@example.com',
				first_name: 'Example',
				last_name: 'Example',
				phone_number: '+12025550123',
				title_other: 'title_other_1',
			},
			country: 'US',
			email: 'member@example.com',
			identifier: '+12025550123',
			identifier_type: 'ein',
			industry: 'agriculture',
			mobile_number: 'mobile_number_1',
			regions_of_operation: [],
			registered_name: 'registered_name_1',
			stock_exchange: 'amex',
			stock_symbol: 'stock_symbol_1',
			type: 'co_op',
			website: 'https://example.com/updates',
		},
		time_zone: 'time_zone_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['accounts.get'].riskLevel).toBe('read');
	expect(await api.accounts.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/accounts/example_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('accounts.getUsage sends GET with read permissions', async () => {
	const args: Parameters<typeof api.accounts.getUsage>[0] = {
		account_id: 'account_1',
		start_time: '2026-01-01T00:00:00Z',
		end_time: '2026-01-02T00:00:00Z',
	};
	const expected = {
		end_time: '2026-01-02T00:00:00Z',
		line_items: [],
		start_time: '2026-01-01T00:00:00Z',
		total: 'total_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['accounts.getUsage'].riskLevel).toBe('read');
	expect(await api.accounts.getUsage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/accounts/account_1/usage',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({
		start_time: ['2026-01-01T00:00:00Z'],
		end_time: ['2026-01-02T00:00:00Z'],
	});
	expect(init?.body).toBeUndefined();
});
it('accounts.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.accounts.list>[0] = {};
	const expected = { data: [], pagination: { next_cursor: 'next_cursor_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['accounts.list'].riskLevel).toBe('read');
	expect(await api.accounts.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.surge.app/accounts');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('accounts.update sends PATCH with write permissions', async () => {
	const args: Parameters<typeof api.accounts.update>[0] = {
		id: 'example_1',
		body: { name: 'Example' },
	};
	const expected = {
		brand_name: 'brand_name_1',
		id: 'example_1',
		name: 'Example',
		organization: {
			address: {
				country: 'US',
				line1: 'line1_1',
				line2: 'line2_1',
				locality: 'locality_1',
				name: 'Example',
				postal_code: 'postal_code_1',
				region: 'region_1',
			},
			contact: {
				title: 'ceo',
				email: 'member@example.com',
				first_name: 'Example',
				last_name: 'Example',
				phone_number: '+12025550123',
				title_other: 'title_other_1',
			},
			country: 'US',
			email: 'member@example.com',
			identifier: '+12025550123',
			identifier_type: 'ein',
			industry: 'agriculture',
			mobile_number: 'mobile_number_1',
			regions_of_operation: [],
			registered_name: 'registered_name_1',
			stock_exchange: 'amex',
			stock_symbol: 'stock_symbol_1',
			type: 'co_op',
			website: 'https://example.com/updates',
		},
		time_zone: 'time_zone_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['accounts.update'].riskLevel).toBe('write');
	await expect(readonly.accounts.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.accounts.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/accounts/example_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('audiences.addContact sends POST with write permissions', async () => {
	const args: Parameters<typeof api.audiences.addContact>[0] = {
		audience_id: 'audience_1',
		body: { id: 'example_1' },
	};
	const expected = { id: 'example_1', phone_number: '+12025550123' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['audiences.addContact'].riskLevel).toBe('write');
	await expect(readonly.audiences.addContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.audiences.addContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/audiences/audience_1/contacts',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('audiences.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.audiences.create>[0] = {
		account_id: 'account_1',
		body: { name: 'Example' },
	};
	const expected = { id: 'example_1', name: 'Example' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['audiences.create'].riskLevel).toBe('write');
	await expect(readonly.audiences.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.audiences.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/accounts/account_1/audiences',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('audiences.listContacts sends GET with read permissions', async () => {
	const args: Parameters<typeof api.audiences.listContacts>[0] = {
		audience_id: 'audience_1',
	};
	const expected = { data: [], pagination: { next_cursor: 'next_cursor_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['audiences.listContacts'].riskLevel).toBe('read');
	expect(await api.audiences.listContacts(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/audiences/audience_1/contacts',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('blasts.send sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.blasts.send>[0] = {
		account_id: 'account_1',
		body: { to: ['aud_example'], body: 'Open today.' },
	};
	const expected = { id: 'example_1' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['blasts.send'].riskLevel).toBe('destructive');
	await expect(readonly.blasts.send(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.blasts.send(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/accounts/account_1/blasts',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('blockedContacts.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.blockedContacts.create>[0] = {
		account_id: 'account_1',
		body: { phone_number: '+12025550123' },
	};
	const expected = {
		created_at: '2026-01-02T00:00:00Z',
		id: 'example_1',
		phone_number: '+12025550123',
		reason: 'reason_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['blockedContacts.create'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.blockedContacts.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.blockedContacts.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/accounts/account_1/blocked_contacts',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('blockedContacts.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.blockedContacts.delete>[0] = {
		id: 'example_1',
	};
	const expected = {
		created_at: '2026-01-02T00:00:00Z',
		id: 'example_1',
		phone_number: '+12025550123',
		reason: 'reason_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['blockedContacts.delete'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.blockedContacts.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.blockedContacts.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/blocked_contacts/example_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('blockedContacts.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.blockedContacts.list>[0] = {
		account_id: 'account_1',
	};
	const expected = { data: [], pagination: { next_cursor: 'next_cursor_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['blockedContacts.list'].riskLevel).toBe('read');
	expect(await api.blockedContacts.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/accounts/account_1/blocked_contacts',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('campaigns.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.campaigns.create>[0] = {
		account_id: 'account_1',
		body: { tcr_id: 'CABCDE1' },
	};
	const expected = {
		account_id: 'account_1',
		consent_flow: 'consent_flow_1xxxxxxxxxxxxxxxxxxxxxxxxxx',
		description: 'Subscribers receive delivery updates for their orders.',
		id: 'example_1',
		includes: [],
		message_samples: ['message_samples_1xxx', 'message_samples_1xxx'],
		privacy_policy_url: 'https://example.com/updates',
		status: 'active',
		use_cases: ['account_notification'],
		volume: 'high',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['campaigns.create'].riskLevel).toBe('destructive');
	await expect(readonly.campaigns.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.campaigns.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/accounts/account_1/campaigns',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('campaigns.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.campaigns.get>[0] = { id: 'example_1' };
	const expected = {
		account_id: 'account_1',
		consent_flow: 'consent_flow_1xxxxxxxxxxxxxxxxxxxxxxxxxx',
		description: 'Subscribers receive delivery updates for their orders.',
		id: 'example_1',
		includes: [],
		message_samples: ['message_samples_1xxx', 'message_samples_1xxx'],
		privacy_policy_url: 'https://example.com/updates',
		status: 'active',
		use_cases: ['account_notification'],
		volume: 'high',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['campaigns.get'].riskLevel).toBe('read');
	expect(await api.campaigns.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/campaigns/example_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('campaigns.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.campaigns.list>[0] = {
		account_id: 'account_1',
	};
	const expected = { data: [], pagination: { next_cursor: 'next_cursor_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['campaigns.list'].riskLevel).toBe('read');
	expect(await api.campaigns.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/accounts/account_1/campaigns',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('campaigns.resendVerification sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.campaigns.resendVerification>[0] = {
		account_id: 'account_1',
	};
	const expected = { status: 'enqueued' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['campaigns.resendVerification'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.campaigns.resendVerification(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.campaigns.resendVerification(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/accounts/account_1/brand_verification_messages',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('campaigns.update sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.campaigns.update>[0] = {
		id: 'example_1',
		body: {
			description:
				'Customers receive requested updates about order deliveries and returns.',
		},
	};
	const expected = {
		account_id: 'account_1',
		consent_flow: 'consent_flow_1xxxxxxxxxxxxxxxxxxxxxxxxxx',
		description: 'Subscribers receive delivery updates for their orders.',
		id: 'example_1',
		includes: [],
		message_samples: ['message_samples_1xxx', 'message_samples_1xxx'],
		privacy_policy_url: 'https://example.com/updates',
		status: 'active',
		use_cases: ['account_notification'],
		volume: 'high',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['campaigns.update'].riskLevel).toBe('destructive');
	await expect(readonly.campaigns.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.campaigns.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/campaigns/example_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('contacts.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.contacts.create>[0] = {
		account_id: 'account_1',
		body: { phone_number: '+12025550123', first_name: 'Robin' },
	};
	const expected = { id: 'example_1', phone_number: '+12025550123' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['contacts.create'].riskLevel).toBe('write');
	await expect(readonly.contacts.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/accounts/account_1/contacts',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('contacts.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.contacts.get>[0] = { id: 'example_1' };
	const expected = { id: 'example_1', phone_number: '+12025550123' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['contacts.get'].riskLevel).toBe('read');
	expect(await api.contacts.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/contacts/example_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('contacts.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.contacts.list>[0] = {
		account_id: 'account_1',
	};
	const expected = { data: [], pagination: { next_cursor: 'next_cursor_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['contacts.list'].riskLevel).toBe('read');
	expect(await api.contacts.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/accounts/account_1/contacts',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('contacts.update sends PATCH with write permissions', async () => {
	const args: Parameters<typeof api.contacts.update>[0] = {
		id: 'example_1',
		body: { phone_number: '+12025550123' },
	};
	const expected = { id: 'example_1', phone_number: '+12025550123' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['contacts.update'].riskLevel).toBe('write');
	await expect(readonly.contacts.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/contacts/example_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('messages.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.messages.get>[0] = { id: 'example_1' };
	const expected = { created_at: '2026-01-02T00:00:00Z' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['messages.get'].riskLevel).toBe('read');
	expect(await api.messages.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/messages/example_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('messages.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.messages.list>[0] = {
		account_id: 'account_1',
	};
	const expected = { data: [], pagination: { next_cursor: 'next_cursor_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['messages.list'].riskLevel).toBe('read');
	expect(await api.messages.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/accounts/account_1/messages',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('messages.send sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.messages.send>[0] = {
		account_id: 'account_1',
		body: { to: '+12025550123', body: 'Your order is ready.' },
	};
	const expected = { created_at: '2026-01-02T00:00:00Z' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['messages.send'].riskLevel).toBe('destructive');
	await expect(readonly.messages.send(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.messages.send(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/accounts/account_1/messages',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('phoneNumbers.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.phoneNumbers.get>[0] = { id: 'example_1' };
	const expected = {
		campaign: { attachment_status: 'attached', id: 'example_1' },
		campaign_id: 'campaign_1',
		id: 'example_1',
		metadata: {},
		name: 'Example',
		number: '+12025550123',
		type: 'alphanumeric',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['phoneNumbers.get'].riskLevel).toBe('read');
	expect(await api.phoneNumbers.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/phone_numbers/example_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('phoneNumbers.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.phoneNumbers.list>[0] = {
		account_id: 'account_1',
	};
	const expected = { data: [], pagination: { next_cursor: 'next_cursor_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['phoneNumbers.list'].riskLevel).toBe('read');
	expect(await api.phoneNumbers.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/accounts/account_1/phone_numbers',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('phoneNumbers.listAvailable sends GET with read permissions', async () => {
	const args: Parameters<typeof api.phoneNumbers.listAvailable>[0] = {
		account_id: 'account_1',
	};
	const expected = { data: [], pagination: { next_cursor: 'next_cursor_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['phoneNumbers.listAvailable'].riskLevel).toBe(
		'read',
	);
	expect(await api.phoneNumbers.listAvailable(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/accounts/account_1/available_phone_numbers',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('phoneNumbers.purchase sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.phoneNumbers.purchase>[0] = {
		account_id: 'account_1',
		body: { area_code: '202' },
	};
	const expected = {
		campaign: { attachment_status: 'attached', id: 'example_1' },
		campaign_id: 'campaign_1',
		id: 'example_1',
		metadata: {},
		name: 'Example',
		number: '+12025550123',
		type: 'alphanumeric',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['phoneNumbers.purchase'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.phoneNumbers.purchase(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.phoneNumbers.purchase(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/accounts/account_1/phone_numbers',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('phoneNumbers.release sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.phoneNumbers.release>[0] = {
		id: 'example_1',
	};
	const expected = {
		campaign: { attachment_status: 'attached', id: 'example_1' },
		campaign_id: 'campaign_1',
		id: 'example_1',
		metadata: {},
		name: 'Example',
		number: '+12025550123',
		type: 'alphanumeric',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['phoneNumbers.release'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.phoneNumbers.release(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.phoneNumbers.release(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/phone_numbers/example_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('phoneNumbers.update sends PATCH with write permissions', async () => {
	const args: Parameters<typeof api.phoneNumbers.update>[0] = {
		id: 'example_1',
		body: { name: 'Support' },
	};
	const expected = {
		campaign: { attachment_status: 'attached', id: 'example_1' },
		campaign_id: 'campaign_1',
		id: 'example_1',
		metadata: {},
		name: 'Example',
		number: '+12025550123',
		type: 'alphanumeric',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['phoneNumbers.update'].riskLevel).toBe('write');
	await expect(readonly.phoneNumbers.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.phoneNumbers.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/phone_numbers/example_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('recordings.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.recordings.delete>[0] = { id: 'example_1' };
	const expected = {
		call: {
			contact: { id: 'example_1', phone_number: '+12025550123' },
			duration: 1,
			id: 'example_1',
			initiated_at: '2026-01-02T00:00:00Z',
			status: 'blocked',
		},
		duration: 1,
		id: 'example_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['recordings.delete'].riskLevel).toBe('destructive');
	await expect(readonly.recordings.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.recordings.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/recordings/example_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('recordings.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.recordings.get>[0] = { id: 'example_1' };
	const expected = {
		call: {
			contact: { id: 'example_1', phone_number: '+12025550123' },
			duration: 1,
			id: 'example_1',
			initiated_at: '2026-01-02T00:00:00Z',
			status: 'blocked',
		},
		duration: 1,
		id: 'example_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['recordings.get'].riskLevel).toBe('read');
	expect(await api.recordings.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/recordings/example_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('recordings.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.recordings.list>[0] = {
		account_id: 'account_1',
	};
	const expected = { data: [], pagination: { next_cursor: 'next_cursor_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['recordings.list'].riskLevel).toBe('read');
	expect(await api.recordings.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/accounts/account_1/recordings',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('tollFreeCampaigns.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.tollFreeCampaigns.create>[0] = {
		account_id: 'account_1',
		body: {
			consent_flows: [{ script: 'script_1xxxxxxxxxxxx', type: 'verbal' }],
			description: 'Subscribers receive delivery updates for their orders.',
			message_samples: ['message_samples_1'],
			phone_number_id: 'phone_number_1',
			privacy_policy_url: 'https://example.com/updates',
			terms_and_conditions_url: 'https://example.com/updates',
			use_cases: ['two_factor_authentication'],
		},
	};
	const expected = {
		consent_flows: [],
		description: 'Example',
		id: 'example_1',
		includes: [],
		message_samples: [],
		phone_number_id: 'phone_number_1',
		privacy_policy_url: 'https://example.com/updates',
		status: 'active',
		terms_and_conditions_url: 'https://example.com/updates',
		use_cases: [],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['tollFreeCampaigns.create'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.tollFreeCampaigns.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tollFreeCampaigns.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/accounts/account_1/toll_free_campaigns',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tollFreeCampaigns.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.tollFreeCampaigns.get>[0] = {
		campaign_id: 'campaign_1',
	};
	const expected = {
		consent_flows: [],
		description: 'Example',
		id: 'example_1',
		includes: [],
		message_samples: [],
		phone_number_id: 'phone_number_1',
		privacy_policy_url: 'https://example.com/updates',
		status: 'active',
		terms_and_conditions_url: 'https://example.com/updates',
		use_cases: [],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['tollFreeCampaigns.get'].riskLevel).toBe('read');
	expect(await api.tollFreeCampaigns.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/toll_free_campaigns/campaign_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('tollFreeCampaigns.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.tollFreeCampaigns.list>[0] = {
		account_id: 'account_1',
	};
	const expected = { data: [], pagination: { next_cursor: 'next_cursor_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['tollFreeCampaigns.list'].riskLevel).toBe('read');
	expect(await api.tollFreeCampaigns.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/accounts/account_1/toll_free_campaigns',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('tollFreeCampaigns.update sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.tollFreeCampaigns.update>[0] = {
		campaign_id: 'campaign_1',
		body: {
			consent_flows: [{ script: 'script_1xxxxxxxxxxxx', type: 'verbal' }],
		},
	};
	const expected = {
		consent_flows: [],
		description: 'Example',
		id: 'example_1',
		includes: [],
		message_samples: [],
		phone_number_id: 'phone_number_1',
		privacy_policy_url: 'https://example.com/updates',
		status: 'active',
		terms_and_conditions_url: 'https://example.com/updates',
		use_cases: [],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['tollFreeCampaigns.update'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.tollFreeCampaigns.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tollFreeCampaigns.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/toll_free_campaigns/campaign_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('users.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.users.create>[0] = {
		account_id: 'account_1',
		body: { first_name: 'Example' },
	};
	const expected = { first_name: 'Example' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['users.create'].riskLevel).toBe('write');
	await expect(readonly.users.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/accounts/account_1/users',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('users.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.users.delete>[0] = { id: 'example_1' };
	const expected = { first_name: 'Example' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['users.delete'].riskLevel).toBe('destructive');
	await expect(readonly.users.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/users/example_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('users.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.users.get>[0] = { id: 'example_1' };
	const expected = { first_name: 'Example' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['users.get'].riskLevel).toBe('read');
	expect(await api.users.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/users/example_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('users.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.users.list>[0] = {
		account_id: 'account_1',
	};
	const expected = { data: [], pagination: { next_cursor: 'next_cursor_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['users.list'].riskLevel).toBe('read');
	expect(await api.users.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/accounts/account_1/users',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('users.update sends PATCH with write permissions', async () => {
	const args: Parameters<typeof api.users.update>[0] = {
		id: 'example_1',
		body: { first_name: 'Example' },
	};
	const expected = { first_name: 'Example' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(surgeEndpointMeta['users.update'].riskLevel).toBe('write');
	await expect(readonly.users.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.surge.app/users/example_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
