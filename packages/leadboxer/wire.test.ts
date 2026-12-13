import { createCorsair } from 'corsair/core';
import { leadboxer } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [leadboxer({ key })] }).leadboxer.api;

it('datasets.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				datasetId: 'a1d90dccc04df83f26553dc753ed41f2',
				name: 'www.example.com',
				createdAt: '2024-03-01T09:30:00Z',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.datasets.list({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.leadboxer.com/v1/datasets',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('datasets.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.datasets.list({})).rejects.toThrow(/response/);
});

it('companies.byDomain sends the documented GET request', async () => {
	const fixture = {
		organizationName: 'Example',
		organizationDomain: 'example.com',
		organizationAddress: { organizationCity: 'Sofia' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.companies.byDomain({
			domain: 'example.com',
			datasetId: 'a1d90dccc04df83f26553dc753ed41f2',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.leadboxer.com/v1/domain-lookup',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		domain: 'example.com',
		datasetId: 'a1d90dccc04df83f26553dc753ed41f2',
	});
	expect(init?.body).toBeUndefined();
});
it('companies.byDomain rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.companies.byDomain({
			domain: 'example.com',
			datasetId: 'a1d90dccc04df83f26553dc753ed41f2',
		}),
	).rejects.toThrow(/response/);
});

it('companies.byIp sends the documented GET request', async () => {
	const fixture = {
		searchIp: '2001:db8::1',
		ipDomain: 'example.com',
		searchResponseTimeMs: 165,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.companies.byIp({
			ip: '2001:db8::1',
			datasetId: 'a1d90dccc04df83f26553dc753ed41f2',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.leadboxer.com/v1/ip-lookup',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		ip: '2001:db8::1',
		datasetId: 'a1d90dccc04df83f26553dc753ed41f2',
	});
	expect(init?.body).toBeUndefined();
});
it('companies.byIp rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.companies.byIp({
			ip: '2001:db8::1',
			datasetId: 'a1d90dccc04df83f26553dc753ed41f2',
		}),
	).rejects.toThrow(/response/);
});

it('contacts.byEmail sends the documented POST request', async () => {
	const fixture = {
		email: 'jane.doe@example.com',
		fullName: 'Jane Doe',
		experience: [
			{ title: 'Head of Marketing', startYear: 2021, current: true },
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.contacts.byEmail({
			email: 'jane.doe@example.com',
			firstName: 'Jane',
			lastName: 'Doe',
			companyDomain: 'example.com',
			companyName: 'Example',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.leadboxer.com/v1/email-lookup',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		email: 'jane.doe@example.com',
		firstName: 'Jane',
		lastName: 'Doe',
		companyDomain: 'example.com',
		companyName: 'Example',
	});
});
it('contacts.byEmail rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.contacts.byEmail({
			email: 'jane.doe@example.com',
			firstName: 'Jane',
			lastName: 'Doe',
			companyDomain: 'example.com',
			companyName: 'Example',
		}),
	).rejects.toThrow(/response/);
});
