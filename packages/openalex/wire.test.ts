import { createCorsair } from 'corsair/core';
import { z } from 'zod';
import { openalex, openalexEndpointInputSchemas } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [openalex({ key })] }).openalex.api;

it('works.get sends the documented GET request', async () => {
	const fixture = {
		id: 'https://openalex.org/W2741809807',
		display_name: 'climate change',
		cited_by_count: 123,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.works.get({ id: 'W2741809807' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.openalex.org/works/W2741809807',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('works.list sends the documented GET request', async () => {
	const fixture = {
		meta: { count: 1 },
		results: [
			{
				id: 'https://openalex.org/W2741809807',
				display_name: 'climate change',
				cited_by_count: 123,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.works.list({
			filter: 'publication_year:2020',
			cursor: '*',
			per_page: 100,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.openalex.org/works');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		filter: 'publication_year:2020',
		cursor: '*',
		per_page: '100',
	});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('authors.get sends the documented GET request', async () => {
	const fixture = {
		id: 'https://openalex.org/A5023888391',
		display_name: 'John Smith',
		cited_by_count: 123,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.authors.get({ id: 'A5023888391' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.openalex.org/authors/A5023888391',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('authors.list sends the documented GET request', async () => {
	const fixture = {
		meta: { count: 1 },
		results: [
			{
				id: 'https://openalex.org/A5023888391',
				display_name: 'John Smith',
				cited_by_count: 123,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.authors.list({ search: 'John Smith', per_page: 2 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.openalex.org/authors');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		search: 'John Smith',
		per_page: '2',
	});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('institutions.get sends the documented GET request', async () => {
	const fixture = {
		id: 'https://openalex.org/I27837315',
		display_name: 'Harvard',
		cited_by_count: 123,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.institutions.get({ id: 'I27837315' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.openalex.org/institutions/I27837315',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('institutions.list sends the documented GET request', async () => {
	const fixture = {
		meta: { count: 1 },
		results: [
			{
				id: 'https://openalex.org/I27837315',
				display_name: 'Harvard',
				cited_by_count: 123,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.institutions.list({ search: 'Harvard', per_page: 2 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.openalex.org/institutions',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		search: 'Harvard',
		per_page: '2',
	});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('sources.get sends the documented GET request', async () => {
	const fixture = {
		id: 'https://openalex.org/S137773608',
		display_name: 'Nature',
		cited_by_count: 123,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.sources.get({ id: 'S137773608' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.openalex.org/sources/S137773608',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('sources.list sends the documented GET request', async () => {
	const fixture = {
		meta: { count: 1 },
		results: [
			{
				id: 'https://openalex.org/S137773608',
				display_name: 'Nature',
				cited_by_count: 123,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.sources.list({ search: 'Nature', per_page: 2 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.openalex.org/sources');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		search: 'Nature',
		per_page: '2',
	});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('topics.get sends the documented GET request', async () => {
	const fixture = {
		id: 'https://openalex.org/T10001',
		display_name: 'ocean',
		cited_by_count: 123,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.topics.get({ id: 'T10001' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.openalex.org/topics/T10001',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('topics.list sends the documented GET request', async () => {
	const fixture = {
		meta: { count: 1 },
		results: [
			{
				id: 'https://openalex.org/T10001',
				display_name: 'ocean',
				cited_by_count: 123,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.topics.list({ search: 'ocean', per_page: 2 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.openalex.org/topics');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		search: 'ocean',
		per_page: '2',
	});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('funders.get sends the documented GET request', async () => {
	const fixture = {
		id: 'https://openalex.org/F4320332161',
		display_name: 'National Science Foundation',
		cited_by_count: 123,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.funders.get({ id: 'F4320332161' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.openalex.org/funders/F4320332161',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('funders.list sends the documented GET request', async () => {
	const fixture = {
		meta: { count: 1 },
		results: [
			{
				id: 'https://openalex.org/F4320332161',
				display_name: 'National Science Foundation',
				cited_by_count: 123,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.funders.list({
			search: 'National Science Foundation',
			per_page: 2,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.openalex.org/funders');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		search: 'National Science Foundation',
		per_page: '2',
	});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('publishers.get sends the documented GET request', async () => {
	const fixture = {
		id: 'https://openalex.org/P4310319965',
		display_name: 'Elsevier',
		cited_by_count: 123,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.publishers.get({ id: 'P4310319965' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.openalex.org/publishers/P4310319965',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('publishers.list sends the documented GET request', async () => {
	const fixture = {
		meta: { count: 1 },
		results: [
			{
				id: 'https://openalex.org/P4310319965',
				display_name: 'Elsevier',
				cited_by_count: 123,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.publishers.list({ search: 'Elsevier', per_page: 2 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.openalex.org/publishers');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		search: 'Elsevier',
		per_page: '2',
	});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('awards.get sends the documented GET request', async () => {
	const fixture = {
		id: 'https://openalex.org/G5066037109',
		display_name: 'genomics',
		cited_by_count: 123,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.awards.get({ id: 'G5066037109' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.openalex.org/awards/G5066037109',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('awards.list sends the documented GET request', async () => {
	const fixture = {
		meta: { count: 1 },
		results: [
			{
				id: 'https://openalex.org/G5066037109',
				display_name: 'genomics',
				cited_by_count: 123,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.awards.list({ search: 'genomics', per_page: 2 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.openalex.org/awards');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		search: 'genomics',
		per_page: '2',
	});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('asks only for the selected fields, always with the id', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
		Response.json({
			id: 'https://openalex.org/W2741809807',
			meta: { count: 0 },
			results: [],
		}),
	);
	await api.works.list({ search: 'sleep', select: 'title, doi' });
	await api.works.get({ id: 'W2741809807', select: 'id,title' });
	const selected = wire.mock.calls.map(([target]) =>
		new URL(String(target)).searchParams.get('select'),
	);
	expect(selected).toEqual(['id,title,doi', 'id,title']);
	await expect(api.works.list({ select: 'title&filter=x' })).rejects.toThrow(
		/use field names with commas/,
	);
	expect(wire).toHaveBeenCalledTimes(2);
});

it('takes select as plain text, so a form can offer it as a field', () => {
	const input = z.toJSONSchema(openalexEndpointInputSchemas['works.list'], {
		io: 'output',
	});
	expect(input.properties?.select).toMatchObject({ type: 'string' });
});
