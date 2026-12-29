import { createCorsair } from 'corsair/core';
import { serpstack } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [serpstack({ key })] }).serpstack.api;

it('locations.search sends the documented GET request', async () => {
	const fixture = [
		{
			id: 'example',
			google_id: 2840,
			name: 'United States',
			canonical_name: 'United States',
			country_code: 'US',
			target_type: 'Country',
		},
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.locations.search({ query: 'United States', limit: 5 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.serpstack.com/locations');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		query: 'United States',
		limit: '5',
	});
	expect(init?.body).toBeUndefined();
});
it('locations.search rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.locations.search({ query: 'United States', limit: 5 }),
	).rejects.toThrow(/response/);
});

it('search.web sends the documented GET request', async () => {
	const fixture = {
		request: { success: true, total_time_taken: 1.23 },
		organic_results: [
			{ position: 1, title: 'Example', url: 'https://example.org' },
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.search.web({ query: 'example', type: 'web', page: 2 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.serpstack.com/search');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		query: 'example',
		type: 'web',
		page: '2',
	});
	expect(init?.body).toBeUndefined();
});
it('search.web rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.search.web({ query: 'example', type: 'web', page: 2 }),
	).rejects.toThrow(/response/);
});

it('search.images sends the documented GET request', async () => {
	const fixture = {
		request: { success: true, total_time_taken: 1.23 },
		image_results: [
			{
				position: 1,
				title: 'Example',
				url: 'https://example.org',
				image_url: 'https://example.org/image.jpg',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.search.images({
			query: 'example',
			type: 'images',
			images_page: 2,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.serpstack.com/search');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		query: 'example',
		type: 'images',
		images_page: '2',
	});
	expect(init?.body).toBeUndefined();
});
it('search.images rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.search.images({ query: 'example', type: 'images', images_page: 2 }),
	).rejects.toThrow(/response/);
});

it('search.videos sends the documented GET request', async () => {
	const fixture = {
		request: { success: true, total_time_taken: 1.23 },
		video_results: [
			{ position: 1, title: 'Example', url: 'https://example.org' },
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.search.videos({ query: 'example', type: 'videos', page: 2 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.serpstack.com/search');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		query: 'example',
		type: 'videos',
		page: '2',
	});
	expect(init?.body).toBeUndefined();
});
it('search.videos rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.search.videos({ query: 'example', type: 'videos', page: 2 }),
	).rejects.toThrow(/response/);
});

it('search.news sends the documented GET request', async () => {
	const fixture = {
		request: { success: true, total_time_taken: 1.23 },
		news_results: [
			{ position: 1, title: 'Example', url: 'https://example.org' },
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.search.news({ query: 'example', type: 'news', page: 2 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.serpstack.com/search');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		query: 'example',
		type: 'news',
		page: '2',
	});
	expect(init?.body).toBeUndefined();
});
it('search.news rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.search.news({ query: 'example', type: 'news', page: 2 }),
	).rejects.toThrow(/response/);
});

it('search.shopping sends the documented GET request', async () => {
	const fixture = {
		request: { success: true, total_time_taken: 1.23 },
		shopping_results: [
			{
				position: 1,
				title: 'Example',
				url: 'https://example.org',
				price: '$10',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.search.shopping({ query: 'example', type: 'shopping', page: 2 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.serpstack.com/search');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		query: 'example',
		type: 'shopping',
		page: '2',
	});
	expect(init?.body).toBeUndefined();
});
it('search.shopping rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.search.shopping({ query: 'example', type: 'shopping', page: 2 }),
	).rejects.toThrow(/response/);
});
