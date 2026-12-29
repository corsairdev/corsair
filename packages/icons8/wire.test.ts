import { createCorsair } from 'corsair/core';
import { icons8 } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [icons8({ key })] }).icons8.api;

it('catalog.platforms sends the documented GET request', async () => {
	const fixture = {
		success: true,
		docs: [{ apiCode: 'ios7', title: 'iOS', isColor: false }],
		total: 1,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.catalog.platforms({ limit: 5, page: 1 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api-icons.icons8.com/publicApi/platforms',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '5',
		page: '1',
	});
	expect(init?.body).toBeUndefined();
});
it('catalog.platforms rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.catalog.platforms({ limit: 5, page: 1 })).rejects.toThrow(
		/response/,
	);
});

it('catalog.categories sends the documented GET request', async () => {
	const fixture = {
		success: true,
		docs: [{ apiCode: 'shopping', name: 'Shopping' }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.catalog.categories({ limit: 10, offset: 0, language: 'en-US' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api-icons.icons8.com/publicApi/categories',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '10',
		offset: '0',
		language: 'en-US',
	});
	expect(init?.body).toBeUndefined();
});
it('catalog.categories rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.catalog.categories({ limit: 10, offset: 0, language: 'en-US' }),
	).rejects.toThrow(/response/);
});

it('icons.list sends the documented GET request', async () => {
	const fixture = {
		success: true,
		docs: [
			{
				id: '9671',
				name: 'Cart',
				platform: 'ios7',
				category: 'shopping',
				isAnimated: false,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.icons.list({
			category: 'shopping',
			platform: 'ios7',
			isAnimated: false,
			page: 2,
			limit: 10,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api-icons.icons8.com/publicApi/icons',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		category: 'shopping',
		platform: 'ios7',
		isAnimated: 'false',
		page: '2',
		limit: '10',
	});
	expect(init?.body).toBeUndefined();
});
it('icons.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.icons.list({
			category: 'shopping',
			platform: 'ios7',
			isAnimated: false,
			page: 2,
			limit: 10,
		}),
	).rejects.toThrow(/response/);
});

it('icons.metadata sends the documented GET request', async () => {
	const fixture = {
		success: true,
		icon: {
			id: '9671',
			name: 'Cart',
			platform: 'ios7',
			category: 'shopping',
			isAnimated: false,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.icons.metadata({ id: '9671', language: 'en-US' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api-icons.icons8.com/publicApi/icons/iconMeta',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		id: '9671',
		language: 'en-US',
	});
	expect(init?.body).toBeUndefined();
});
it('icons.metadata rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.icons.metadata({ id: '9671', language: 'en-US' }),
	).rejects.toThrow(/response/);
});

it('icons.search sends the documented GET request', async () => {
	const fixture = {
		success: true,
		icons: [
			{
				id: '9671',
				name: 'Cart',
				platform: 'ios7',
				category: 'shopping',
				isAnimated: false,
			},
		],
		parameters: { amount: 10, offset: 0, countAll: 42 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.icons.search({
			term: 'cart',
			platform: 'ios7,color',
			amount: 10,
			offset: 0,
			language: 'en',
			isAnimated: false,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://search.icons8.com/api/iconsets/v5/search',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		term: 'cart',
		platform: 'ios7,color',
		amount: '10',
		offset: '0',
		language: 'en',
		isAnimated: 'false',
	});
	expect(init?.body).toBeUndefined();
});
it('icons.search rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.icons.search({
			term: 'cart',
			platform: 'ios7,color',
			amount: 10,
			offset: 0,
			language: 'en',
			isAnimated: false,
		}),
	).rejects.toThrow(/response/);
});
