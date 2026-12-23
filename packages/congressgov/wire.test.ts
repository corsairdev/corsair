import { createCorsair } from 'corsair/core';
import { congressgov } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [congressgov({ key })] }).congressgov.api;

it('bills.list sends the documented GET request', async () => {
	const fixture = {
		pagination: { count: 1 },
		bills: [
			{
				congress: 117,
				number: '3076',
				type: 'HR',
				title: 'Postal Service Reform Act of 2022',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.bills.list({ limit: 5, offset: 0 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.congress.gov/v3/bill');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '5',
		offset: '0',
		format: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('bills.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.bills.list({ limit: 5, offset: 0 })).rejects.toThrow(
		/response/,
	);
});

it('bills.byCongress sends the documented GET request', async () => {
	const fixture = {
		pagination: { count: 1 },
		bills: [
			{
				congress: 117,
				number: '3076',
				type: 'HR',
				title: 'Postal Service Reform Act of 2022',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.bills.byCongress({ congress: 117, limit: 5, offset: 0 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.congress.gov/v3/bill/117',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '5',
		offset: '0',
		format: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('bills.byCongress rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.bills.byCongress({ congress: 117, limit: 5, offset: 0 }),
	).rejects.toThrow(/response/);
});

it('bills.byType sends the documented GET request', async () => {
	const fixture = {
		pagination: { count: 1 },
		bills: [
			{
				congress: 117,
				number: '3076',
				type: 'HR',
				title: 'Postal Service Reform Act of 2022',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.bills.byType({
			congress: 117,
			billType: 'hr',
			limit: 5,
			offset: 0,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.congress.gov/v3/bill/117/hr',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '5',
		offset: '0',
		format: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('bills.byType rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.bills.byType({ congress: 117, billType: 'hr', limit: 5, offset: 0 }),
	).rejects.toThrow(/response/);
});

it('bills.get sends the documented GET request', async () => {
	const fixture = {
		bill: {
			congress: 117,
			number: '3076',
			type: 'HR',
			title: 'Postal Service Reform Act of 2022',
			latestAction: {
				actionDate: '2022-04-06',
				text: 'Became Public Law No: 117-108.',
			},
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.bills.get({ congress: 117, billType: 'hr', billNumber: 3076 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.congress.gov/v3/bill/117/hr/3076',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ format: 'json' });
	expect(init?.body).toBeUndefined();
});
it('bills.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.bills.get({ congress: 117, billType: 'hr', billNumber: 3076 }),
	).rejects.toThrow(/response/);
});

it('bills.actions sends the documented GET request', async () => {
	const fixture = {
		pagination: { count: 1 },
		actions: [{ actionDate: '2022-04-06', type: 'BecameLaw' }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.bills.actions({
			congress: 117,
			billType: 'hr',
			billNumber: 3076,
			limit: 20,
			offset: 0,
			fromDateTime: '2021-01-01T00:00:00Z',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.congress.gov/v3/bill/117/hr/3076/actions',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '20',
		offset: '0',
		fromDateTime: '2021-01-01T00:00:00Z',
		format: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('bills.actions rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.bills.actions({
			congress: 117,
			billType: 'hr',
			billNumber: 3076,
			limit: 20,
			offset: 0,
			fromDateTime: '2021-01-01T00:00:00Z',
		}),
	).rejects.toThrow(/response/);
});

it('bills.amendments sends the documented GET request', async () => {
	const fixture = {
		pagination: { count: 1 },
		amendments: [{ number: 173, congress: 117, type: 'HAMDT' }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.bills.amendments({
			congress: 117,
			billType: 'hr',
			billNumber: 3076,
			limit: 20,
			offset: 0,
			fromDateTime: '2021-01-01T00:00:00Z',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.congress.gov/v3/bill/117/hr/3076/amendments',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '20',
		offset: '0',
		fromDateTime: '2021-01-01T00:00:00Z',
		format: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('bills.amendments rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.bills.amendments({
			congress: 117,
			billType: 'hr',
			billNumber: 3076,
			limit: 20,
			offset: 0,
			fromDateTime: '2021-01-01T00:00:00Z',
		}),
	).rejects.toThrow(/response/);
});

it('bills.committees sends the documented GET request', async () => {
	const fixture = {
		pagination: { count: 1 },
		committees: [
			{ name: 'Committee on Oversight and Reform', chamber: 'House' },
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.bills.committees({
			congress: 117,
			billType: 'hr',
			billNumber: 3076,
			limit: 20,
			offset: 0,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.congress.gov/v3/bill/117/hr/3076/committees',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '20',
		offset: '0',
		format: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('bills.committees rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.bills.committees({
			congress: 117,
			billType: 'hr',
			billNumber: 3076,
			limit: 20,
			offset: 0,
		}),
	).rejects.toThrow(/response/);
});

it('bills.cosponsors sends the documented GET request', async () => {
	const fixture = {
		pagination: { count: 1 },
		cosponsors: [
			{
				fullName: 'Example Member',
				sponsorshipDate: '2021-05-11',
				isOriginalCosponsor: true,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.bills.cosponsors({
			congress: 117,
			billType: 'hr',
			billNumber: 3076,
			limit: 20,
			offset: 0,
			fromDateTime: '2021-01-01T00:00:00Z',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.congress.gov/v3/bill/117/hr/3076/cosponsors',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '20',
		offset: '0',
		fromDateTime: '2021-01-01T00:00:00Z',
		format: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('bills.cosponsors rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.bills.cosponsors({
			congress: 117,
			billType: 'hr',
			billNumber: 3076,
			limit: 20,
			offset: 0,
			fromDateTime: '2021-01-01T00:00:00Z',
		}),
	).rejects.toThrow(/response/);
});

it('bills.related sends the documented GET request', async () => {
	const fixture = {
		pagination: { count: 1 },
		relatedBills: [{ congress: 117, number: '1720', type: 'S' }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.bills.related({
			congress: 117,
			billType: 'hr',
			billNumber: 3076,
			limit: 20,
			offset: 0,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.congress.gov/v3/bill/117/hr/3076/relatedbills',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '20',
		offset: '0',
		format: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('bills.related rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.bills.related({
			congress: 117,
			billType: 'hr',
			billNumber: 3076,
			limit: 20,
			offset: 0,
		}),
	).rejects.toThrow(/response/);
});

it('bills.subjects sends the documented GET request', async () => {
	const fixture = {
		pagination: { count: 1 },
		subjects: { legislativeSubjects: [{ name: 'Postal service' }] },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.bills.subjects({
			congress: 117,
			billType: 'hr',
			billNumber: 3076,
			limit: 20,
			offset: 0,
			fromDateTime: '2021-01-01T00:00:00Z',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.congress.gov/v3/bill/117/hr/3076/subjects',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '20',
		offset: '0',
		fromDateTime: '2021-01-01T00:00:00Z',
		format: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('bills.subjects rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.bills.subjects({
			congress: 117,
			billType: 'hr',
			billNumber: 3076,
			limit: 20,
			offset: 0,
			fromDateTime: '2021-01-01T00:00:00Z',
		}),
	).rejects.toThrow(/response/);
});

it('bills.summaries sends the documented GET request', async () => {
	const fixture = {
		pagination: { count: 1 },
		summaries: [
			{
				actionDesc: 'Introduced in House',
				text: '<p>Postal operations.</p>',
				versionCode: '00',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.bills.summaries({
			congress: 117,
			billType: 'hr',
			billNumber: 3076,
			limit: 20,
			offset: 0,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.congress.gov/v3/bill/117/hr/3076/summaries',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '20',
		offset: '0',
		format: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('bills.summaries rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.bills.summaries({
			congress: 117,
			billType: 'hr',
			billNumber: 3076,
			limit: 20,
			offset: 0,
		}),
	).rejects.toThrow(/response/);
});

it('bills.textVersions sends the documented GET request', async () => {
	const fixture = {
		pagination: { count: 1 },
		textVersions: [
			{
				type: 'Introduced in House',
				formats: [
					{
						type: 'Formatted XML',
						url: 'https://www.congress.gov/117/bills/hr3076/BILLS-117hr3076ih.xml',
					},
				],
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.bills.textVersions({
			congress: 117,
			billType: 'hr',
			billNumber: 3076,
			limit: 20,
			offset: 0,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.congress.gov/v3/bill/117/hr/3076/text',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '20',
		offset: '0',
		format: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('bills.textVersions rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.bills.textVersions({
			congress: 117,
			billType: 'hr',
			billNumber: 3076,
			limit: 20,
			offset: 0,
		}),
	).rejects.toThrow(/response/);
});

it('bills.titles sends the documented GET request', async () => {
	const fixture = {
		pagination: { count: 1 },
		titles: [
			{ title: 'Postal Service Reform Act of 2022', titleType: 'Short Title' },
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.bills.titles({
			congress: 117,
			billType: 'hr',
			billNumber: 3076,
			limit: 20,
			offset: 0,
			fromDateTime: '2021-01-01T00:00:00Z',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.congress.gov/v3/bill/117/hr/3076/titles',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '20',
		offset: '0',
		fromDateTime: '2021-01-01T00:00:00Z',
		format: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('bills.titles rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.bills.titles({
			congress: 117,
			billType: 'hr',
			billNumber: 3076,
			limit: 20,
			offset: 0,
			fromDateTime: '2021-01-01T00:00:00Z',
		}),
	).rejects.toThrow(/response/);
});
