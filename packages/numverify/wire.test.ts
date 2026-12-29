import { createCorsair } from 'corsair/core';
import { numverify } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [numverify({ key })] }).numverify.api;

it('countries.list sends the documented GET request', async () => {
	const fixture = {
		GB: { country_name: 'United Kingdom', dialling_code: '+44' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.countries.list({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://apilayer.net/api/countries');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('countries.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.countries.list({})).rejects.toThrow(/response/);
});

it('numbers.validate sends the documented GET request', async () => {
	const fixture = {
		valid: true,
		number: '442079460000',
		location: null,
		line_type: 'landline',
		carrier: null,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.numbers.validate({ number: '02079460000', country_code: 'GB' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://apilayer.net/api/validate');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		number: '02079460000',
		country_code: 'GB',
	});
	expect(init?.body).toBeUndefined();
});
it('numbers.validate rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.numbers.validate({ number: '02079460000', country_code: 'GB' }),
	).rejects.toThrow(/response/);
});
