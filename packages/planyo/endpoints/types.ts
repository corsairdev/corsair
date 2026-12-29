import { z } from 'zod';

const when = z
	.string()
	.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}( [0-9]{2}:[0-9]{2}(:[0-9]{2})?)?$/);
const resourceId = z.number().int().min(1).max(2_000_000_000);
const id = z.string().min(1).max(40);
const name = z.string().max(200);

const period = {
	resource_id: resourceId,
	start_time: when,
	end_time: when,
};
const booking = { ...period, quantity: z.number().int().min(1).max(500) };
const identity = {
	email: z.email().max(200),
	first_name: z.string().trim().min(1).max(80),
};
const pagination = {
	page: z.number().int().nonnegative().optional(),
	page_size: z.number().int().min(1).max(5000).optional(),
};

export const EndpointInputSchemas = {
	'reservations.create': z
		.strictObject({
			...booking,
			user_id: resourceId.optional(),
			email: identity.email.optional(),
			first_name: identity.first_name.optional(),
		})
		.refine(
			({ user_id, email, first_name }) =>
				user_id !== undefined
					? email === undefined && first_name === undefined
					: !!email && !!first_name,
			'Supply user_id or both email and first_name',
		),
	'users.create': z.strictObject(identity),
	'addons.list': z.strictObject({}),
	'coupons.list': z.strictObject(pagination),
	'availability.get': z.strictObject(booking),
	'blackouts.list': z.strictObject({ ...period, ...pagination }),
	'reviews.list': z.strictObject({
		resource_id: resourceId,
		limit: z.number().int().min(1).max(500).optional(),
	}),
};

export const EndpointOutputSchemas = {
	'reservations.create': z.object({ id, status: z.string().max(40) }),
	'users.create': z.object({ id, is_new: z.boolean() }),
	'addons.list': z.object({
		addons: z.array(z.object({ id, name })),
	}),
	'coupons.list': z.object({
		coupons: z.array(z.object({ id, type: z.string().max(8) })),
	}),
	'availability.get': z.object({
		is_available: z.boolean(),
		quantity_available: z.number(),
	}),
	'blackouts.list': z.object({
		blackouts: z.array(
			z.object({
				id,
				start_time: z.string().max(40),
				end_time: z.string().max(40),
				resource_id: id.nullable(),
			}),
		),
	}),
	'reviews.list': z.object({
		reviews: z.array(
			z.object({
				rating: z.number(),
				date: z.string().max(40),
				resource_id: z.string().max(40),
			}),
		),
	}),
};
