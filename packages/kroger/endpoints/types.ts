import { z } from 'zod';
import { responses } from './responses';

const id = z
	.string()
	.trim()
	.min(1)
	.max(128)
	.refine(
		(value) => value !== '.' && value !== '..',
		'Invalid resource identifier',
	);
const nonempty = z.string().trim().min(1);
const smallList = z.array(nonempty).min(1);
const limit = z.number().int().min(1);
const locationId = z
	.string()
	.regex(/^[A-Za-z0-9]{8}$/, 'Expected an eight-character location ID');
const latitude = z.number().min(-90).max(90);
const longitude = z.number().min(-180).max(180);
const exists = z.object({ exists: z.boolean() });

export const krogerEndpointSchemas = {
	'products.list': {
		input: z.strictObject({
			term: nonempty.optional(),
			locationId: locationId.optional(),
			productIds: smallList.optional(),
			brands: smallList.optional(),
			fulfillment: z
				.array(z.enum(['ais', 'csp', 'dth', 'sth']))
				.min(1)
				.optional(),
			start: z.number().int().min(0).optional(),
			limit: limit.max(50).optional(),
		}),
		output: responses.productList,
	},
	'products.get': {
		input: z.strictObject({ productId: id, locationId: locationId.optional() }),
		output: responses.product,
	},
	'locations.list': {
		input: z
			.strictObject({
				zipCode: z
					.string()
					.regex(/^\d{5}$/)
					.optional(),
				coordinates: z.tuple([latitude, longitude]).optional(),
				latitude: latitude.optional(),
				longitude: longitude.optional(),
				radiusInMiles: limit.optional(),
				limit: limit.max(200).optional(),
				chain: nonempty.optional(),
				departments: smallList.optional(),
			})
			.superRefine((input, ctx) => {
				if ((input.latitude === undefined) !== (input.longitude === undefined))
					ctx.addIssue({
						code: 'custom',
						path: [input.latitude === undefined ? 'latitude' : 'longitude'],
						message: 'Supply both components of the coordinate pair',
					});
			}),
		output: responses.locationList,
	},
	'locations.get': {
		input: z.strictObject({ locationId }),
		output: responses.location,
	},
	'locations.exists': { input: z.strictObject({ locationId }), output: exists },
	'chains.list': { input: z.strictObject({}), output: responses.chainList },
	'chains.get': {
		input: z.strictObject({ name: id }),
		output: responses.chain,
	},
	'chains.exists': { input: z.strictObject({ name: id }), output: exists },
	'departments.list': {
		input: z.strictObject({}),
		output: responses.departmentList,
	},
	'departments.get': {
		input: z.strictObject({ departmentId: id }),
		output: responses.department,
	},
	'departments.exists': {
		input: z.strictObject({ departmentId: id }),
		output: exists,
	},
	'identity.getProfile': {
		input: z.strictObject({}),
		output: responses.profile,
	},
	'cart.add': {
		input: z.strictObject({
			items: z
				.array(
					z.strictObject({
						upc: z.string().regex(/^\d{13}$/, 'Expected a 13-digit UPC'),
						quantity: z.number().int().positive(),
						modality: nonempty.optional(),
					}),
				)
				.min(1),
		}),
		output: z.object({ success: z.literal(true) }),
	},
} as const;

export type KrogerOperation = keyof typeof krogerEndpointSchemas;
export type KrogerEndpointInputs = {
	[Id in KrogerOperation]: z.input<(typeof krogerEndpointSchemas)[Id]['input']>;
};
export type KrogerEndpointOutputs = {
	[Id in KrogerOperation]: z.output<
		(typeof krogerEndpointSchemas)[Id]['output']
	>;
};

export const KrogerEndpointInputSchemas = Object.fromEntries(
	Object.entries(krogerEndpointSchemas).map(([name, operation]) => [
		name,
		operation.input,
	]),
) as { [Id in KrogerOperation]: (typeof krogerEndpointSchemas)[Id]['input'] };

export const KrogerEndpointOutputSchemas = Object.fromEntries(
	Object.entries(krogerEndpointSchemas).map(([name, operation]) => [
		name,
		operation.output,
	]),
) as { [Id in KrogerOperation]: (typeof krogerEndpointSchemas)[Id]['output'] };
