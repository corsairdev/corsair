import { createCorsair } from 'corsair/core';
import { mediastack } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [mediastack({ key })] }).mediastack.api;

it('news.list sends the documented GET request', async () => {
	const fixture = {
		pagination: { limit: 5, offset: 10, count: 1, total: 42 },
		data: [
			{
				title: 'New solar park',
				url: 'https://example.org/news',
				published_at: '2025-01-01T13:00:00Z',
				author: null,
				image: null,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.news.list({
			keywords: 'solar power',
			countries: 'us,-gb',
			limit: 5,
			offset: 10,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.mediastack.com/v1/news');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		keywords: 'solar power',
		countries: 'us,-gb',
		limit: '5',
		offset: '10',
	});
	expect(init?.body).toBeUndefined();
});
it('news.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.news.list({
			keywords: 'solar power',
			countries: 'us,-gb',
			limit: 5,
			offset: 10,
		}),
	).rejects.toThrow(/response/);
});

it('sources.search sends the documented GET request', async () => {
	const fixture = {
		pagination: { limit: 5, offset: 10, count: 1, total: 42 },
		data: [{ id: 'example', name: 'Example News', url: 'https://example.org' }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.sources.search({
			search: 'example',
			languages: 'en',
			limit: 5,
			offset: 10,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mediastack.com/v1/sources',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		search: 'example',
		languages: 'en',
		limit: '5',
		offset: '10',
	});
	expect(init?.body).toBeUndefined();
});
it('sources.search rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.sources.search({
			search: 'example',
			languages: 'en',
			limit: 5,
			offset: 10,
		}),
	).rejects.toThrow(/response/);
});
