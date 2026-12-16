import { z } from 'zod';

const when = z
	.string()
	.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}( [0-9]{2}:[0-9]{2}(:[0-9]{2})?)?$/);
const resourceId = z.number().int().min(1).max(2_000_000_000);
const id = z.string().min(1).max(40);
const name = z.string().max(200);

export const EndpointInputSchemas = {
	'reservations.create': z.object({
		resource_id: resourceId,
		start_time: when,
		end_time: when,
		quantity: z.number().int().min(1).max(500),
	}),
	'users.create': z.object({
		email: z
			.string()
			.regex(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)
			.max(200),
		first_name: z.string().min(1).max(80),
	}),
	'addons.list': z.object({}),
	'coupons.list': z.object({}),
	'availability.get': z.object({
		resource_id: resourceId,
		start_time: when,
		end_time: when,
		quantity: z.number().int().min(1).max(500),
	}),
	'blackouts.list': z.object({
		resource_id: resourceId,
		start_time: when,
		end_time: when,
		page: z.number().int().min(0).max(20).optional(),
	}),
	'reviews.list': z.object({
		resource_id: resourceId,
		limit: z.number().int().min(1).max(20).optional(),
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
				resource_id: z.string().max(40),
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
