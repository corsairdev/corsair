import { createCorsair } from 'corsair/core';
import { fooddatacentral } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [fooddatacentral({ key })] })
	.fooddatacentral.api;

it('foods.search sends the documented GET request', async () => {
	const fixture = {
		totalHits: 1,
		currentPage: 1,
		totalPages: 1,
		foods: [
			{
				fdcId: 123,
				description: 'Cheddar cheese',
				foodNutrients: [{ nutrientName: 'Protein', value: 23, unitName: 'G' }],
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.foods.search({ query: 'cheddar cheese', pageSize: 5 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.nal.usda.gov/fdc/v1/foods/search',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		query: 'cheddar cheese',
		pageSize: '5',
	});
	expect(init?.body).toBeUndefined();
});
it('foods.search rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.foods.search({ query: 'cheddar cheese', pageSize: 5 }),
	).rejects.toThrow(/response/);
});

it('foods.list sends the documented GET request', async () => {
	const fixture = [
		{ fdcId: 534358, description: 'Nut and berry mix', dataType: 'Branded' },
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.foods.list({
			pageSize: 10,
			pageNumber: 2,
			dataType: ['Branded'],
			sortBy: 'fdcId',
			sortOrder: 'asc',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.nal.usda.gov/fdc/v1/foods/list',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		pageSize: '10',
		pageNumber: '2',
		dataType: 'Branded',
		sortBy: 'fdcId',
		sortOrder: 'asc',
	});
	expect(init?.body).toBeUndefined();
});
it('foods.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.foods.list({
			pageSize: 10,
			pageNumber: 2,
			dataType: ['Branded'],
			sortBy: 'fdcId',
			sortOrder: 'asc',
		}),
	).rejects.toThrow(/response/);
});

it('foods.get sends the documented GET request', async () => {
	const fixture = {
		fdcId: 534358,
		description: 'Nut and berry mix',
		dataType: 'Branded',
		servingSize: 28,
		servingSizeUnit: 'g',
		foodNutrients: [
			{
				amount: 6,
				nutrient: { number: '203', name: 'Protein', unitName: 'g' },
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.foods.get({ fdcId: 534358, nutrients: [203, 204] }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.nal.usda.gov/fdc/v1/food/534358',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		nutrients: '203,204',
	});
	expect(init?.body).toBeUndefined();
});
it('foods.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.foods.get({ fdcId: 534358, nutrients: [203, 204] }),
	).rejects.toThrow(/response/);
});

it('foods.getMany sends the documented GET request', async () => {
	const fixture = [
		{
			fdcId: 534358,
			description: 'Nut and berry mix',
			dataType: 'Branded',
			foodNutrients: [
				{ number: 303, name: 'Iron, Fe', amount: 0.53, unitName: 'mg' },
			],
		},
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.foods.getMany({ fdcIds: [534358, 373052], format: 'abridged' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.nal.usda.gov/fdc/v1/foods',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		fdcIds: '534358,373052',
		format: 'abridged',
	});
	expect(init?.body).toBeUndefined();
});
it('foods.getMany rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.foods.getMany({ fdcIds: [534358, 373052], format: 'abridged' }),
	).rejects.toThrow(/response/);
});
