import { createCorsair } from 'corsair/core';
import { namsor } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [namsor({ key })] }).namsor.api;
const openApi = createCorsair({
	plugins: [namsor({ permissions: { mode: 'open' }, key })],
}).namsor.api;

it('service.version sends the documented GET request', async () => {
	const fixture = {
		softwareNameAndVersion: 'NamSorAPIv2.0.14B01',
		softwareVersion: [2, 0, 14],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.service.version({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://v2.namsor.com/NamSorAPIv2/api2/json/softwareVersion',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-KEY')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('service.version rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.service.version({})).rejects.toThrow(/response/);
});

it('names.split sends the documented GET request', async () => {
	const fixture = {
		name: 'John Smith',
		script: 'LATIN',
		nameParserType: 'FN1LN1',
		nameParserTypeAlt: null,
		firstLastName: { firstName: 'John', lastName: 'Smith' },
		score: 23.3136,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.names.split({ name: 'John Smith' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://v2.namsor.com/NamSorAPIv2/api2/json/parseName/John%20Smith',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-KEY')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('names.split rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.names.split({ name: 'John Smith' })).rejects.toThrow(
		/response/,
	);
});

it('names.splitBatch sends the documented POST request', async () => {
	const fixture = {
		personalNames: [
			{
				id: ' row-1 ',
				name: 'John Smith',
				script: 'LATIN',
				nameParserType: 'FN1LN1',
				nameParserTypeAlt: null,
				firstLastName: { firstName: 'John', lastName: 'Smith' },
				score: 23.3136,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await openApi.names.splitBatch({
			personalNames: [{ id: ' row-1 ', name: 'John Smith' }],
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://v2.namsor.com/NamSorAPIv2/api2/json/parseNameBatch',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-KEY')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		personalNames: [{ id: ' row-1 ', name: 'John Smith' }],
	});
});
it('names.splitBatch rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		openApi.names.splitBatch({ personalNames: [{ name: 'John Smith' }] }),
	).rejects.toThrow(/response/);
});

it('names.splitGeo sends the documented GET request', async () => {
	const fixture = {
		name: 'Ricardo Dar\u00edn',
		script: 'LATIN',
		nameParserType: 'FN1LN1',
		nameParserTypeAlt: 'FN1LN2',
		firstLastName: { firstName: 'Ricardo', lastName: 'Dar\u00edn' },
		score: 3.4476,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.names.splitGeo({ name: 'Ricardo Dar\u00edn', countryIso2: 'AR' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://v2.namsor.com/NamSorAPIv2/api2/json/parseName/Ricardo%20Dar%C3%ADn/AR',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-KEY')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('names.splitGeo rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.names.splitGeo({ name: 'Ricardo Dar\u00edn', countryIso2: 'AR' }),
	).rejects.toThrow(/response/);
});

it('names.splitGeoBatch sends the documented POST request', async () => {
	const fixture = {
		personalNames: [
			{
				name: 'Ricardo Dar\u00edn',
				script: 'LATIN',
				nameParserType: 'FN1LN1',
				nameParserTypeAlt: 'FN1LN2',
				firstLastName: { firstName: 'Ricardo', lastName: 'Dar\u00edn' },
				score: 3.4476,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await openApi.names.splitGeoBatch({
			personalNames: [{ name: 'Ricardo Dar\u00edn', countryIso2: 'AR' }],
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://v2.namsor.com/NamSorAPIv2/api2/json/parseNameGeoBatch',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-KEY')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		personalNames: [{ name: 'Ricardo Dar\u00edn', countryIso2: 'AR' }],
	});
});
it('names.splitGeoBatch rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		openApi.names.splitGeoBatch({
			personalNames: [{ name: 'Ricardo Dar\u00edn', countryIso2: 'AR' }],
		}),
	).rejects.toThrow(/response/);
});
