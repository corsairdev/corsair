import { z } from 'zod';

const id = z.string().min(1).max(65);
const page = {
	limit: z.number().int().min(1).max(100).optional(),
	offset: z.number().int().min(0).max(100000).optional(),
	language_code: z.string().min(2).max(5).optional(),
	currency_code: z.string().length(3).optional(),
};

export const EmptyInput = z.object({
	offset: z.number().int().min(0).max(100000).optional(),
});
export const CityInput = z.object({
	city_code: id,
	language_code: z.string().min(2).max(5).optional(),
});
export const ProductsInput = z.object({
	city_code: id,
	...page,
});
export const ProductInput = z.object({
	product_id: id,
	language_code: z.string().min(2).max(5).optional(),
	currency_code: z.string().length(3).optional(),
});
export const CategoryProductsInput = z.object({
	category_id: id,
	language: z.string().min(2).max(5).optional(),
	currency_code: z.string().length(3).optional(),
	limit: z.number().int().min(1).max(100).optional(),
	offset: z.number().int().min(0).max(100000).optional(),
});
export const InventoryInput = z.object({
	variant_id: id,
	currency_code: z.string().length(3).optional(),
	limit: z.number().int().min(1).max(150).optional(),
	offset: z.number().int().min(0).max(100000).optional(),
});
export const CitiesOutput = z.object({
	cities: z.array(
		z.object({
			code: z.string().optional(),
			name: z.string().optional(),
		}),
	),
});
export const NamedListOutput = z.object({
	items: z.array(
		z.object({
			id: z.string().optional(),
			name: z.string().optional(),
		}),
	),
});
export const NamedOutput = z.object({
	id: z.string().optional(),
	name: z.string().optional(),
});
export const SlotsOutput = z.object({
	slots: z.array(
		z.object({
			id: z.string().optional(),
			start_date_time: z.string().optional(),
			remaining: z.number().optional(),
		}),
	),
});

export const EndpointInputSchemas = {
	'cities.list': EmptyInput,
	'categories.list': CityInput,
	'collections.list': CityInput,
	'subcategories.list': CityInput,
	'products.list': ProductsInput,
	'products.get': ProductInput,
	'products.byCategory': CategoryProductsInput,
	'inventory.list': InventoryInput,
};

export const EndpointOutputSchemas = {
	'cities.list': CitiesOutput,
	'categories.list': NamedListOutput,
	'collections.list': NamedListOutput,
	'subcategories.list': NamedListOutput,
	'products.list': NamedListOutput,
	'products.get': NamedOutput,
	'products.byCategory': NamedListOutput,
	'inventory.list': SlotsOutput,
};
