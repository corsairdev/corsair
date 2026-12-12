import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { InstacartContext } from '..';
import {
	httpsUrl,
	instacartRequest,
	postal,
	projectLink,
	projectRetailers,
	text,
} from '../client';
import {
	LinkOutput,
	ListInput,
	RecipeInput,
	RetailersInput,
	RetailersOutput,
} from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	InstacartContext,
	z.input<I>,
	z.output<O>
>;

function item(name: string) {
	return { name: text(name, 'name', 200) };
}

function page(input: {
	title: string;
	image_url?: string;
	expires_in?: number;
	instructions?: string[];
}) {
	if (
		input.expires_in !== undefined &&
		(input.expires_in < 1 || input.expires_in > 365)
	) {
		throw new Error('expires_in is invalid');
	}
	return {
		title: text(input.title, 'title', 200),
		...(input.image_url ? { image_url: httpsUrl(input.image_url) } : {}),
		...(input.expires_in !== undefined ? { expires_in: input.expires_in } : {}),
		...(input.instructions
			? {
					instructions: input.instructions.map((line) =>
						text(line, 'instructions', 500),
					),
				}
			: {}),
	};
}

async function create(
	ctx: InstacartContext,
	path: string,
	body: Record<string, unknown>,
) {
	const response = await instacartRequest<unknown>({
		method: 'POST',
		path,
		key: ctx.key,
		body,
	});
	return LinkOutput.parse(projectLink(response));
}

const createRecipe: Endpoint<typeof RecipeInput, typeof LinkOutput> = async (
	ctx,
	raw,
) => {
	const input = RecipeInput.parse(raw);
	return create(ctx, '/idp/v1/products/recipe', {
		...page(input),
		ingredients: input.ingredients.map((row) => item(row.name)),
	});
};

const createList: Endpoint<typeof ListInput, typeof LinkOutput> = async (
	ctx,
	raw,
) => {
	const input = ListInput.parse(raw);
	return create(ctx, '/idp/v1/products/products_link', {
		...page(input),
		link_type: 'shopping_list',
		line_items: input.line_items.map((row) => item(row.name)),
	});
};

const createRecipeLink: Endpoint<typeof ListInput, typeof LinkOutput> = async (
	ctx,
	raw,
) => {
	const input = ListInput.parse(raw);
	return create(ctx, '/idp/v1/products/products_link', {
		...page(input),
		link_type: 'recipe',
		line_items: input.line_items.map((row) => item(row.name)),
	});
};

const listRetailers: Endpoint<
	typeof RetailersInput,
	typeof RetailersOutput
> = async (ctx, raw) => {
	const input = RetailersInput.parse(raw);
	const body = await instacartRequest<unknown>({
		method: 'GET',
		path: '/idp/v1/retailers',
		key: ctx.key,
		query: {
			postal_code: postal(input.postal_code, input.country_code),
			country_code: input.country_code,
		},
	});
	return RetailersOutput.parse(projectRetailers(body));
};

export const instacartEndpointsNested = {
	recipes: { create: createRecipe },
	lists: { create: createList },
	links: { create: createRecipeLink },
	retailers: { list: listRetailers },
} as const;
