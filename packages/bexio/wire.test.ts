import { createCorsair } from 'corsair/core';
import { bexio } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [bexio({ key })] }).bexio.api;

it('contacts.list sends the documented GET request', async () => {
	const fixture = [
		{ id: 41, contact_type_id: 1, name_1: 'Example', owner_id: 3, user_id: 3 },
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.contacts.list({ limit: 10, offset: 0, order_by: 'name_1' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.bexio.com/2.0/contact');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '10',
		offset: '0',
		order_by: 'name_1',
	});
	expect(init?.body).toBeUndefined();
});
it('contacts.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.contacts.list({ limit: 10, offset: 0, order_by: 'name_1' }),
	).rejects.toThrow(/response/);
});

it('contacts.get sends the documented GET request', async () => {
	const fixture = {
		id: 41,
		contact_type_id: 1,
		name_1: 'Example',
		owner_id: 3,
		user_id: 3,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.contacts.get({ contact_id: 41 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.bexio.com/2.0/contact/41',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('contacts.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.contacts.get({ contact_id: 41 })).rejects.toThrow(
		/response/,
	);
});

it('addresses.list sends the documented GET request', async () => {
	const fixture = [{ id: 6, name: 'Branch', city: 'Bern' }];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.addresses.list({ contact_id: 41, limit: 20, offset: 0 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.bexio.com/2.0/contact/41/additional_address',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '20',
		offset: '0',
	});
	expect(init?.body).toBeUndefined();
});
it('addresses.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.addresses.list({ contact_id: 41, limit: 20, offset: 0 }),
	).rejects.toThrow(/response/);
});

it('addresses.get sends the documented GET request', async () => {
	const fixture = { id: 6, name: 'Branch', city: 'Bern' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.addresses.get({ contact_id: 41, additional_address_id: 6 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.bexio.com/2.0/contact/41/additional_address/6',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('addresses.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.addresses.get({ contact_id: 41, additional_address_id: 6 }),
	).rejects.toThrow(/response/);
});

it('relations.list sends the documented GET request', async () => {
	const fixture = [{ id: 8, contact_id: 41, contact_sub_id: 62 }];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.relations.list({ limit: 10, offset: 20 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.bexio.com/2.0/contact_relation',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '10',
		offset: '20',
	});
	expect(init?.body).toBeUndefined();
});
it('relations.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.relations.list({ limit: 10, offset: 20 })).rejects.toThrow(
		/response/,
	);
});

it('relations.get sends the documented GET request', async () => {
	const fixture = { id: 8, contact_id: 41, contact_sub_id: 62 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.relations.get({ contact_relation_id: 8 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.bexio.com/2.0/contact_relation/8',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('relations.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.relations.get({ contact_relation_id: 8 })).rejects.toThrow(
		/response/,
	);
});
