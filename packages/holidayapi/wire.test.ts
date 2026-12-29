import { createCorsair } from 'corsair/core';
import { holidayapi } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [holidayapi({ key })] }).holidayapi.api;

it('languages.list sends the documented GET request', async () => {
	const fixture = { status: 200, languages: [{ code: 'en', name: 'English' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.languages.list({ language: 'en' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://holidayapi.com/v1/languages');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('key')).toEqual([key]);
	url.searchParams.delete('key');
	expect(Object.fromEntries(url.searchParams)).toEqual({ language: 'en' });
	expect(init?.body).toBeUndefined();
});
it('languages.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.languages.list({ language: 'en' })).rejects.toThrow(
		/response/,
	);
});

it('countries.list sends the documented GET request', async () => {
	const fixture = {
		status: 200,
		countries: [{ name: 'United Kingdom', code: 'GB' }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.countries.list({ country: 'GB', public: true }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://holidayapi.com/v1/countries');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('key')).toEqual([key]);
	url.searchParams.delete('key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		country: 'GB',
		public: 'true',
	});
	expect(init?.body).toBeUndefined();
});
it('countries.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.countries.list({ country: 'GB', public: true }),
	).rejects.toThrow(/response/);
});

it('holidays.list sends the documented GET request', async () => {
	const fixture = {
		status: 200,
		holidays: [
			{
				name: "New Year's Day",
				date: '2025-01-01',
				country: 'US',
				public: true,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.holidays.list({
			year: 2025,
			country: 'US',
			month: 1,
			day: 1,
			public: true,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://holidayapi.com/v1/holidays');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('key')).toEqual([key]);
	url.searchParams.delete('key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		year: '2025',
		country: 'US',
		month: '1',
		day: '1',
		public: 'true',
	});
	expect(init?.body).toBeUndefined();
});
it('holidays.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.holidays.list({
			year: 2025,
			country: 'US',
			month: 1,
			day: 1,
			public: true,
		}),
	).rejects.toThrow(/response/);
});

it('workdays.offset sends the documented GET request', async () => {
	const fixture = {
		status: 200,
		workday: { date: '2025-01-03', weekday: { name: 'Friday', numeric: '5' } },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.workdays.offset({ country: 'US', start: '2025-01-06', days: -1 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://holidayapi.com/v1/workday');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('key')).toEqual([key]);
	url.searchParams.delete('key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		country: 'US',
		start: '2025-01-06',
		days: '-1',
	});
	expect(init?.body).toBeUndefined();
});
it('workdays.offset rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.workdays.offset({ country: 'US', start: '2025-01-06', days: -1 }),
	).rejects.toThrow(/response/);
});

it('workdays.count sends the documented GET request', async () => {
	const fixture = { status: 200, workdays: 5 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.workdays.count({
			country: 'US',
			start: '2025-01-06',
			end: '2025-01-10',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://holidayapi.com/v1/workdays');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('key')).toEqual([key]);
	url.searchParams.delete('key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		country: 'US',
		start: '2025-01-06',
		end: '2025-01-10',
	});
	expect(init?.body).toBeUndefined();
});
it('workdays.count rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.workdays.count({
			country: 'US',
			start: '2025-01-06',
			end: '2025-01-10',
		}),
	).rejects.toThrow(/response/);
});
