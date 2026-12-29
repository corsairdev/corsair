import { z } from 'zod';

const Item = z.object({ name: z.string() });
const Page = z.object({
	title: z.string(),
	image_url: z.string().optional(),
	expires_in: z.number().int().optional(),
	instructions: z.array(z.string()).max(20).optional(),
});

export const RecipeInput = Page.extend({
	ingredients: z.array(Item).min(1).max(40),
});
export const ListInput = Page.extend({
	line_items: z.array(Item).min(1).max(40),
});
export const RetailersInput = z.object({
	postal_code: z.string(),
	country_code: z.string().regex(/^(US|CA)$/),
});
export const LinkOutput = z.object({
	products_link_url: z.string().optional(),
});
export const RetailersOutput = z.object({
	retailers: z.array(
		z.object({
			retailer_key: z.string().optional(),
			name: z.string().optional(),
		}),
	),
});

export const EndpointInputSchemas = {
	'recipes.create': RecipeInput,
	'lists.create': ListInput,
	'links.create': ListInput,
	'retailers.list': RetailersInput,
};

export const EndpointOutputSchemas = {
	'recipes.create': LinkOutput,
	'lists.create': LinkOutput,
	'links.create': LinkOutput,
	'retailers.list': RetailersOutput,
};
