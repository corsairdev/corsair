import { createCorsair } from 'corsair/core';
import { ipstack } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [ipstack({ key })] }).ipstack.api;

it('addresses.lookup sends the documented GET request', async () => {
	const fixture = {
		ip: '192.0.2.1',
		type: 'ipv4',
		city: null,
		latitude: null,
		longitude: null,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.addresses.lookup({ ip: '192.0.2.1', language: 'en' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.ipstack.com/192.0.2.1');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({ language: 'en' });
	expect(init?.body).toBeUndefined();
});
it('addresses.lookup rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.addresses.lookup({ ip: '192.0.2.1', language: 'en' }),
	).rejects.toThrow(/response/);
});

it('addresses.requester sends the documented GET request', async () => {
	const fixture = {
		ip: '192.0.2.1',
		type: 'ipv4',
		city: null,
		latitude: null,
		longitude: null,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.addresses.requester({ hostname: 1 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.ipstack.com/check');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({ hostname: '1' });
	expect(init?.body).toBeUndefined();
});
it('addresses.requester rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.addresses.requester({ hostname: 1 })).rejects.toThrow(
		/response/,
	);
});

it('addresses.bulk sends the documented GET request', async () => {
	const fixture = [
		{
			ip: '192.0.2.1',
			type: 'ipv4',
			city: null,
			latitude: null,
			longitude: null,
		},
		{ ip: '2001:db8::1', type: 'ipv6', currency: null },
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.addresses.bulk({
			ips: ['192.0.2.1', '2001:db8::1'],
			hostname: 0,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.ipstack.com/192.0.2.1,2001:db8::1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({ hostname: '0' });
	expect(init?.body).toBeUndefined();
});
it('addresses.bulk rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.addresses.bulk({ ips: ['192.0.2.1', '2001:db8::1'], hostname: 0 }),
	).rejects.toThrow(/response/);
});
