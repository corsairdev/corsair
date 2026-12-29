import { createCorsair } from 'corsair/core';
import { fred } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [fred({ key })] }).fred.api;

it('series.get sends the documented GET request', async () => {
	const fixture = {
		seriess: [{ id: 'GNPCA', title: 'Real Gross National Product' }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.series.get({ series_id: 'GNPCA' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/series',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		series_id: 'GNPCA',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('series.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.series.get({ series_id: 'GNPCA' })).rejects.toThrow(
		/response/,
	);
});

it('series.search sends the documented GET request', async () => {
	const fixture = {
		seriess: [{ id: 'GNPCA', title: 'Real Gross National Product' }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.series.search({
			search_text: 'real gross national product',
			limit: 10,
			offset: 0,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/series/search',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		search_text: 'real gross national product',
		limit: '10',
		offset: '0',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('series.search rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.series.search({
			search_text: 'real gross national product',
			limit: 10,
			offset: 0,
		}),
	).rejects.toThrow(/response/);
});

it('series.observations sends the documented GET request', async () => {
	const fixture = { observations: [{ date: '2020-01-01', value: '.' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.series.observations({ series_id: 'GNPCA', limit: 10, offset: 0 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/series/observations',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		series_id: 'GNPCA',
		limit: '10',
		offset: '0',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('series.observations rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.series.observations({ series_id: 'GNPCA', limit: 10, offset: 0 }),
	).rejects.toThrow(/response/);
});

it('series.vintages sends the documented GET request', async () => {
	const fixture = { vintage_dates: ['2024-04-25'] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.series.vintages({ series_id: 'GNPCA', limit: 10, offset: 0 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/series/vintagedates',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		series_id: 'GNPCA',
		limit: '10',
		offset: '0',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('series.vintages rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.series.vintages({ series_id: 'GNPCA', limit: 10, offset: 0 }),
	).rejects.toThrow(/response/);
});

it('series.updates sends the documented GET request', async () => {
	const fixture = {
		seriess: [{ id: 'GNPCA', title: 'Real Gross National Product' }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.series.updates({ limit: 10, offset: 0 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/series/updates',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '10',
		offset: '0',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('series.updates rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.series.updates({ limit: 10, offset: 0 })).rejects.toThrow(
		/response/,
	);
});

it('series.categories sends the documented GET request', async () => {
	const fixture = {
		categories: [{ id: 125, name: 'Trade Balance', parent_id: 13 }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.series.categories({ series_id: 'GNPCA' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/series/categories',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		series_id: 'GNPCA',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('series.categories rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.series.categories({ series_id: 'GNPCA' })).rejects.toThrow(
		/response/,
	);
});

it('series.release sends the documented GET request', async () => {
	const fixture = { releases: [{ id: 53, name: 'Gross Domestic Product' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.series.release({ series_id: 'GNPCA' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/series/release',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		series_id: 'GNPCA',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('series.release rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.series.release({ series_id: 'GNPCA' })).rejects.toThrow(
		/response/,
	);
});

it('series.tags sends the documented GET request', async () => {
	const fixture = { tags: [{ name: 'annual', group_id: 'freq' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.series.tags({ series_id: 'GNPCA' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/series/tags',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		series_id: 'GNPCA',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('series.tags rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.series.tags({ series_id: 'GNPCA' })).rejects.toThrow(
		/response/,
	);
});

it('series.searchTags sends the documented GET request', async () => {
	const fixture = { tags: [{ name: 'annual', group_id: 'freq' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.series.searchTags({
			series_search_text: 'gross domestic product',
			limit: 10,
			offset: 0,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/series/search/tags',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		series_search_text: 'gross domestic product',
		limit: '10',
		offset: '0',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('series.searchTags rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.series.searchTags({
			series_search_text: 'gross domestic product',
			limit: 10,
			offset: 0,
		}),
	).rejects.toThrow(/response/);
});

it('series.relatedTags sends the documented GET request', async () => {
	const fixture = { tags: [{ name: 'annual', group_id: 'freq' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.series.relatedTags({
			series_search_text: 'gross domestic product',
			tag_names: 'annual',
			limit: 10,
			offset: 0,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/series/search/related_tags',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		series_search_text: 'gross domestic product',
		tag_names: 'annual',
		limit: '10',
		offset: '0',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('series.relatedTags rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.series.relatedTags({
			series_search_text: 'gross domestic product',
			tag_names: 'annual',
			limit: 10,
			offset: 0,
		}),
	).rejects.toThrow(/response/);
});

it('categories.get sends the documented GET request', async () => {
	const fixture = {
		categories: [{ id: 125, name: 'Trade Balance', parent_id: 13 }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.categories.get({ category_id: 125 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/category',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		category_id: '125',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('categories.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.categories.get({ category_id: 125 })).rejects.toThrow(
		/response/,
	);
});

it('categories.children sends the documented GET request', async () => {
	const fixture = {
		categories: [{ id: 125, name: 'Trade Balance', parent_id: 13 }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.categories.children({ category_id: 125 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/category/children',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		category_id: '125',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('categories.children rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.categories.children({ category_id: 125 })).rejects.toThrow(
		/response/,
	);
});

it('categories.related sends the documented GET request', async () => {
	const fixture = {
		categories: [{ id: 125, name: 'Trade Balance', parent_id: 13 }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.categories.related({ category_id: 125 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/category/related',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		category_id: '125',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('categories.related rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.categories.related({ category_id: 125 })).rejects.toThrow(
		/response/,
	);
});

it('categories.series sends the documented GET request', async () => {
	const fixture = {
		seriess: [{ id: 'GNPCA', title: 'Real Gross National Product' }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.categories.series({ category_id: 125, limit: 10, offset: 0 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/category/series',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		category_id: '125',
		limit: '10',
		offset: '0',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('categories.series rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.categories.series({ category_id: 125, limit: 10, offset: 0 }),
	).rejects.toThrow(/response/);
});

it('categories.tags sends the documented GET request', async () => {
	const fixture = { tags: [{ name: 'annual', group_id: 'freq' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.categories.tags({ category_id: 125, limit: 10, offset: 0 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/category/tags',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		category_id: '125',
		limit: '10',
		offset: '0',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('categories.tags rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.categories.tags({ category_id: 125, limit: 10, offset: 0 }),
	).rejects.toThrow(/response/);
});

it('categories.relatedTags sends the documented GET request', async () => {
	const fixture = { tags: [{ name: 'annual', group_id: 'freq' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.categories.relatedTags({
			category_id: 125,
			tag_names: 'annual',
			limit: 10,
			offset: 0,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/category/related_tags',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		category_id: '125',
		tag_names: 'annual',
		limit: '10',
		offset: '0',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('categories.relatedTags rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.categories.relatedTags({
			category_id: 125,
			tag_names: 'annual',
			limit: 10,
			offset: 0,
		}),
	).rejects.toThrow(/response/);
});

it('releases.list sends the documented GET request', async () => {
	const fixture = { releases: [{ id: 53, name: 'Gross Domestic Product' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.releases.list({ limit: 10, offset: 0 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/releases',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '10',
		offset: '0',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('releases.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.releases.list({ limit: 10, offset: 0 })).rejects.toThrow(
		/response/,
	);
});

it('releases.get sends the documented GET request', async () => {
	const fixture = { releases: [{ id: 53, name: 'Gross Domestic Product' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.releases.get({ release_id: 53 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/release',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		release_id: '53',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('releases.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.releases.get({ release_id: 53 })).rejects.toThrow(
		/response/,
	);
});

it('releases.calendar sends the documented GET request', async () => {
	const fixture = { release_dates: [{ release_id: 53, date: '2024-04-25' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.releases.calendar({ limit: 10, offset: 0 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/releases/dates',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '10',
		offset: '0',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('releases.calendar rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.releases.calendar({ limit: 10, offset: 0 })).rejects.toThrow(
		/response/,
	);
});

it('releases.dates sends the documented GET request', async () => {
	const fixture = { release_dates: [{ release_id: 53, date: '2024-04-25' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.releases.dates({ release_id: 53, limit: 10, offset: 0 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/release/dates',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		release_id: '53',
		limit: '10',
		offset: '0',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('releases.dates rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.releases.dates({ release_id: 53, limit: 10, offset: 0 }),
	).rejects.toThrow(/response/);
});

it('releases.sources sends the documented GET request', async () => {
	const fixture = { sources: [{ id: 1, name: 'Board of Governors' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.releases.sources({ release_id: 53 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/release/sources',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		release_id: '53',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('releases.sources rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.releases.sources({ release_id: 53 })).rejects.toThrow(
		/response/,
	);
});

it('releases.series sends the documented GET request', async () => {
	const fixture = {
		seriess: [{ id: 'GNPCA', title: 'Real Gross National Product' }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.releases.series({ release_id: 53, limit: 10, offset: 0 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/release/series',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		release_id: '53',
		limit: '10',
		offset: '0',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('releases.series rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.releases.series({ release_id: 53, limit: 10, offset: 0 }),
	).rejects.toThrow(/response/);
});

it('releases.tags sends the documented GET request', async () => {
	const fixture = { tags: [{ name: 'annual', group_id: 'freq' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.releases.tags({ release_id: 53, limit: 10, offset: 0 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/release/tags',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		release_id: '53',
		limit: '10',
		offset: '0',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('releases.tags rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.releases.tags({ release_id: 53, limit: 10, offset: 0 }),
	).rejects.toThrow(/response/);
});

it('releases.relatedTags sends the documented GET request', async () => {
	const fixture = { tags: [{ name: 'annual', group_id: 'freq' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.releases.relatedTags({
			release_id: 53,
			tag_names: 'annual',
			limit: 10,
			offset: 0,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/release/related_tags',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		release_id: '53',
		tag_names: 'annual',
		limit: '10',
		offset: '0',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('releases.relatedTags rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.releases.relatedTags({
			release_id: 53,
			tag_names: 'annual',
			limit: 10,
			offset: 0,
		}),
	).rejects.toThrow(/response/);
});

it('sources.list sends the documented GET request', async () => {
	const fixture = { sources: [{ id: 1, name: 'Board of Governors' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.sources.list({ limit: 10, offset: 0 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/sources',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '10',
		offset: '0',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('sources.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.sources.list({ limit: 10, offset: 0 })).rejects.toThrow(
		/response/,
	);
});

it('sources.get sends the documented GET request', async () => {
	const fixture = { sources: [{ id: 1, name: 'Board of Governors' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.sources.get({ source_id: 1 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/source',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		source_id: '1',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('sources.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.sources.get({ source_id: 1 })).rejects.toThrow(/response/);
});

it('sources.releases sends the documented GET request', async () => {
	const fixture = { releases: [{ id: 53, name: 'Gross Domestic Product' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.sources.releases({ source_id: 1, limit: 10, offset: 0 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/source/releases',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		source_id: '1',
		limit: '10',
		offset: '0',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('sources.releases rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.sources.releases({ source_id: 1, limit: 10, offset: 0 }),
	).rejects.toThrow(/response/);
});

it('tags.list sends the documented GET request', async () => {
	const fixture = { tags: [{ name: 'annual', group_id: 'freq' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.tags.list({ limit: 10, offset: 0 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/tags',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '10',
		offset: '0',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('tags.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.tags.list({ limit: 10, offset: 0 })).rejects.toThrow(
		/response/,
	);
});

it('tags.related sends the documented GET request', async () => {
	const fixture = { tags: [{ name: 'annual', group_id: 'freq' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.tags.related({ tag_names: 'annual', limit: 10, offset: 0 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/related_tags',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		tag_names: 'annual',
		limit: '10',
		offset: '0',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('tags.related rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.tags.related({ tag_names: 'annual', limit: 10, offset: 0 }),
	).rejects.toThrow(/response/);
});

it('tags.series sends the documented GET request', async () => {
	const fixture = {
		seriess: [{ id: 'GNPCA', title: 'Real Gross National Product' }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.tags.series({ tag_names: 'annual', limit: 10, offset: 0 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.stlouisfed.org/fred/tags/series',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
	url.searchParams.delete('api_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		tag_names: 'annual',
		limit: '10',
		offset: '0',
		file_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('tags.series rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.tags.series({ tag_names: 'annual', limit: 10, offset: 0 }),
	).rejects.toThrow(/response/);
});
