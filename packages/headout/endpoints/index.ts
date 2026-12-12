import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { HeadoutContext } from '..';
import {
	headoutId,
	headoutRequest,
	projectCities,
	projectNamed,
	projectOne,
	projectSlots,
} from '../client';
import {
	CategoryProductsInput,
	CitiesOutput,
	CityInput,
	EmptyInput,
	InventoryInput,
	NamedListOutput,
	NamedOutput,
	ProductInput,
	ProductsInput,
	SlotsOutput,
} from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	HeadoutContext,
	z.input<I>,
	z.output<O>
>;

function call<T>(
	ctx: HeadoutContext,
	args: Omit<Parameters<typeof headoutRequest<T>>[0], 'key' | 'base'>,
): Promise<T> {
	return headoutRequest<T>({
		...args,
		key: ctx.key,
		base: 'https://www.headout.com',
	});
}

function lang(value: string | undefined): string | undefined {
	if (!value) return undefined;
	if (!/^[A-Za-z]{2,5}$/.test(value)) {
		throw new Error('headout: invalid language');
	}
	return value;
}

function currency(value: string | undefined): string | undefined {
	if (!value) return undefined;
	if (!/^[A-Za-z]{3}$/.test(value)) {
		throw new Error('headout: invalid currency_code');
	}
	return value.toUpperCase();
}

const listCities: Endpoint<typeof EmptyInput, typeof CitiesOutput> = async (
	ctx,
	raw,
) => {
	const parsed = EmptyInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: '/api/public/v2/cities/',
		query: {
			...(parsed.offset === undefined ? {} : { offset: String(parsed.offset) }),
		},
	});
	return CitiesOutput.parse(projectCities(body));
};

const listCategories: Endpoint<
	typeof CityInput,
	typeof NamedListOutput
> = async (ctx, raw) => {
	const parsed = CityInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: '/api/public/v2/categories',
		query: {
			cityCode: headoutId(parsed.city_code, 'city_code'),
			languageCode: lang(parsed.language_code),
		},
	});
	return NamedListOutput.parse(projectNamed(body));
};

const listCollections: Endpoint<
	typeof CityInput,
	typeof NamedListOutput
> = async (ctx, raw) => {
	const parsed = CityInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: '/api/public/v2/collections',
		query: {
			cityCode: headoutId(parsed.city_code, 'city_code'),
			languageCode: lang(parsed.language_code),
		},
	});
	return NamedListOutput.parse(projectNamed(body));
};

const listSubcategories: Endpoint<
	typeof CityInput,
	typeof NamedListOutput
> = async (ctx, raw) => {
	const parsed = CityInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: '/api/public/v2/subcategories',
		query: {
			cityCode: headoutId(parsed.city_code, 'city_code'),
			languageCode: lang(parsed.language_code),
		},
	});
	return NamedListOutput.parse(projectNamed(body));
};

const listProducts: Endpoint<
	typeof ProductsInput,
	typeof NamedListOutput
> = async (ctx, raw) => {
	const parsed = ProductsInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: '/api/public/v2/products',
		query: {
			cityCode: headoutId(parsed.city_code, 'city_code'),
			languageCode: lang(parsed.language_code),
			currencyCode: currency(parsed.currency_code),
			...(parsed.limit === undefined ? {} : { limit: String(parsed.limit) }),
			...(parsed.offset === undefined ? {} : { offset: String(parsed.offset) }),
		},
	});
	return NamedListOutput.parse(projectNamed(body));
};

const getProduct: Endpoint<typeof ProductInput, typeof NamedOutput> = async (
	ctx,
	raw,
) => {
	const parsed = ProductInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: `/api/public/v2/products/${headoutId(parsed.product_id, 'product_id')}`,
		query: {
			languageCode: lang(parsed.language_code),
			currencyCode: currency(parsed.currency_code),
		},
	});
	return NamedOutput.parse(projectOne(body));
};

const productsByCategory: Endpoint<
	typeof CategoryProductsInput,
	typeof NamedListOutput
> = async (ctx, raw) => {
	const parsed = CategoryProductsInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: '/api/v1/product/listing/list-by/category',
		query: {
			categoryId: headoutId(parsed.category_id, 'category_id'),
			language: lang(parsed.language),
			currencyCode: currency(parsed.currency_code),
			...(parsed.limit === undefined ? {} : { limit: String(parsed.limit) }),
			...(parsed.offset === undefined ? {} : { offset: String(parsed.offset) }),
		},
	});
	return NamedListOutput.parse(projectNamed(body));
};

const listInventory: Endpoint<
	typeof InventoryInput,
	typeof SlotsOutput
> = async (ctx, raw) => {
	const parsed = InventoryInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: '/api/public/v1/inventory/list-by/variant',
		query: {
			variantId: headoutId(parsed.variant_id, 'variant_id'),
			currencyCode: currency(parsed.currency_code),
			...(parsed.limit === undefined ? {} : { limit: String(parsed.limit) }),
			...(parsed.offset === undefined ? {} : { offset: String(parsed.offset) }),
		},
	});
	return SlotsOutput.parse(projectSlots(body));
};

export const headoutEndpointsNested = {
	cities: { list: listCities },
	categories: { list: listCategories },
	collections: { list: listCollections },
	subcategories: { list: listSubcategories },
	products: {
		list: listProducts,
		get: getProduct,
		byCategory: productsByCategory,
	},
	inventory: { list: listInventory },
} as const;
