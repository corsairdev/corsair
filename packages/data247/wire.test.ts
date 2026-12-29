import { createCorsair } from 'corsair/core';
import { data247 } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [data247({ key })] }).data247.api;

it('account.balance sends the documented GET request', async () => {
	const fixture = {
		response: { status: 'OK', results: [{ balance: '12.75' }] },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.account.balance({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.data247.com/v3.0');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('key')).toEqual([key]);
	url.searchParams.delete('key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		api: 'B',
		out: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('account.balance rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.account.balance({})).rejects.toThrow(/response/);
});

it('verification.email sends the documented GET request', async () => {
	const fixture = {
		response: {
			status: 'OK',
			results: [
				{
					email: 'test+account@example.com',
					valid: 'NO',
					reason: 'Domain does not exist',
					free_account: 'NO',
				},
			],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.verification.email({ email: 'test+account@example.com' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.data247.com/v3.0');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('key')).toEqual([key]);
	url.searchParams.delete('key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		email: 'test+account@example.com',
		api: 'VE',
		out: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('verification.email rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.verification.email({ email: 'test+account@example.com' }),
	).rejects.toThrow(/response/);
});

it('verification.phone sends the documented GET request', async () => {
	const fixture = {
		response: {
			status: 'OK',
			results: [{ phone: '12025550123', active: 'YES', confidence: 'high' }],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.verification.phone({ phone: '12025550123' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.data247.com/v3.0');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('key')).toEqual([key]);
	url.searchParams.delete('key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		phone: '12025550123',
		api: 'VP',
		out: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('verification.phone rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.verification.phone({ phone: '12025550123' }),
	).rejects.toThrow(/response/);
});

it('verification.carrier sends the documented GET request', async () => {
	const fixture = {
		response: {
			status: 'OK',
			results: [
				{
					phone: '15085551212',
					wless: 'n',
					carrier_name: 'Neutral Tandem-Illinois, LLC - IL',
					carrier_id: 50724,
					sms_address: '',
					mms_address: '',
				},
			],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.verification.carrier({ phone: '15085551212' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.data247.com/v3.0');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('key')).toEqual([key]);
	url.searchParams.delete('key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		phone: '15085551212',
		api: 'CU',
		out: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('verification.carrier rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.verification.carrier({ phone: '15085551212' }),
	).rejects.toThrow(/response/);
});

it('verification.postal sends the documented GET request', async () => {
	const fixture = {
		response: {
			status: 'OK',
			results: [
				{
					valid: 'YES',
					addr1: '24 MAIN ST',
					city: 'BOSTON',
					state: 'MA',
					zip: '02134',
					addr2: '',
				},
			],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.verification.postal({
			address: '24 Main Street',
			city: 'Boston',
			state: 'MA',
			zip: '02134',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.data247.com/v3.0');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('key')).toEqual([key]);
	url.searchParams.delete('key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		address: '24 Main Street',
		city: 'Boston',
		state: 'MA',
		zip: '02134',
		api: 'VA',
		out: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('verification.postal rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.verification.postal({
			address: '24 Main Street',
			city: 'Boston',
			state: 'MA',
			zip: '02134',
		}),
	).rejects.toThrow(/response/);
});
